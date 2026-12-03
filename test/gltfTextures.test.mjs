import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './vmEngine.mjs';

// glTF textures on a stand-in for WebGL: every one a load makes is freed by dispose, or by a load that fails, and a
// sampler's wrap modes reach the texture as they are

// a triangle in each of two scenes, only the second textured; scene 0 is the one loaded
const triangle = {
    asset: {version: '2.0'},
    buffers: [{byteLength: 36, uri: 'data:application/octet-stream;base64,' +
        Buffer.from(new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]).buffer).toString('base64')}],
    bufferViews: [{buffer: 0, byteLength: 36}],
    accessors: [{bufferView: 0, componentType: 5126, count: 3, type: 'VEC3'}],
    meshes: [{primitives: [{attributes: {POSITION: 0}}]}, {primitives: [{attributes: {POSITION: 0}, material: 0}]}],
    nodes: [{mesh: 0}, {mesh: 1}],
    scenes: [{nodes: [0]}, {nodes: [1]}],
    scene: 0,
    images: [{uri: 'data:image/jpeg;base64,AA=='}],
    textures: [{source: 0}],
    materials: [{pbrMetallicRoughness: {baseColorTexture: {index: 0}}}],
};

// an engine whose textures are counted as they are made and deleted, with any other globals a test needs
function textureEngine(json, globals={})
{
    const counts = {created: 0, deleted: 0};
    const engine = loadEngine({atob, Response, Blob, gltfJSON: json, counts,
        createImageBitmap: async ()=> ({width: 8, height: 8}), ...globals});
    engine.run(`glContext = {}; glCreateTexture = ()=> ({id: ++counts.created}); glDeleteTexture = ()=> ++counts.deleted;`);
    return {...engine, counts};
}

test('a texture only another scene uses is freed with the model, not kept by the engine', async () =>
{
    const {run, counts} = textureEngine(triangle);
    const before = run('glTextureInfos.size');
    for (let i = 0; i < 3; ++i)
        await run('parseGLTF(gltfJSON).then(model=> model.dispose())');
    assert.equal(counts.deleted, counts.created, 'each texture made is deleted');
    assert.equal(run('glTextureInfos.size'), before);
});

test('a load that fails after its textures are made frees them', async () =>
{
    const broken = structuredClone(triangle);
    broken.scene = 1; // the textured scene, its triangle reading an accessor that is not there
    broken.meshes[1].primitives[0].attributes.POSITION = 5;
    const {run, counts} = textureEngine(broken);
    const before = run('glTextureInfos.size');
    await assert.rejects(run('parseGLTF(gltfJSON)'));
    assert.ok(counts.created > 0, 'the texture was made before the failure');
    assert.equal(counts.deleted, counts.created);
    assert.equal(run('glTextureInfos.size'), before);
});

// a stand-in for WebGL with the constants texture setup reads, keeping each wrap mode it is given
const REPEAT = 10497, CLAMP = 33071, MIRRORED = 33648, WRAP_S = 10242, WRAP_T = 10243;
function wrapGL()
{
    const gl = {TEXTURE_2D: 3553, TEXTURE_WRAP_S: WRAP_S, TEXTURE_WRAP_T: WRAP_T, TEXTURE_MAG_FILTER: 10240,
        TEXTURE_MIN_FILTER: 10241, NEAREST: 9728, LINEAR: 9729, LINEAR_MIPMAP_LINEAR: 9987,
        NEAREST_MIPMAP_LINEAR: 9986, REPEAT, CLAMP_TO_EDGE: CLAMP, MIRRORED_REPEAT: MIRRORED, wraps: [],
        createTexture: ()=> ({}), deleteTexture() {}, bindTexture() {}, generateMipmap() {},
        texParameteri: (target, parameter, value)=> (parameter === WRAP_S || parameter === WRAP_T) &&
            gl.wraps.push([parameter, value]),
        createSampler: ()=> ({parameters: []}), deleteSampler() {}, getExtension: ()=> null,
        samplerParameteri: (sampler, parameter, value)=> sampler.parameters.push([parameter, value])};
    return gl;
}

test('a glTF sampler wraps each axis its own way, mirrored repeat included', async () =>
{
    for (const sampler of [{wrapS: CLAMP, wrapT: REPEAT}, {wrapS: MIRRORED, wrapT: MIRRORED}, {}])
    {
        const json = structuredClone(triangle);
        json.scene = 1; // the textured one
        json.textures[0].sampler = 0;
        json.samplers = [sampler];
        const gl = wrapGL();
        const {run} = loadEngine({atob, Response, Blob, gltfJSON: json, gl,
            createImageBitmap: async ()=> ({width: 8, height: 8})});
        run('glContext = gl; glSetTextureData = ()=> {};');
        await run('parseGLTF(gltfJSON).then(model=> model.dispose())');
        const s = sampler.wrapS ?? REPEAT, t = sampler.wrapT ?? REPEAT; // repeat when the file says nothing
        assert.deepEqual(gl.wraps, [[WRAP_S, s], [WRAP_T, t]]);
    }
});

test('a nearest sampler with mipmaps far away makes a pixelated texture, without them a pixelated part', async () =>
{
    // [magFilter, minFilter] to [the part's pixelated, its texture's]; mipmaps far away are the texture's own, as
    // exportGLB writes a pixelated sheet, and only none at all makes the object pixelated, which turns them off
    for (const [mag, min, part, texture] of [[9728, 9986, false, true], [9728, 9984, false, true],
        [9728, 9728, true, true], [9728, undefined, true, true], [9729, 9987, false, false]])
    {
        const json = structuredClone(triangle);
        json.scene = 1;
        json.textures[0].sampler = 0;
        json.samplers = [{magFilter: mag, minFilter: min}];
        const {run} = loadEngine({atob, Response, Blob, gltfJSON: json, wrapGL,
            createImageBitmap: async ()=> ({width: 8, height: 8})});
        run('glContext = wrapGL(); glSetTextureData = ()=> {};');
        const got = await run(`parseGLTF(gltfJSON).then(model=> { const p = model.parts[0];
            const got = [p.pixelated, p.textureInfo.pixelated]; model.dispose(); return got.join(); })`);
        assert.equal(got, [part, texture].join(), [mag, min].join());
    }
});

test('the 3D pass samples a texture with its own wrap modes, and a true or false wrap does both axes', () =>
{
    const gl = wrapGL();
    const {run} = loadEngine({gl});
    run('setHeadlessMode(true); new Render3DPlugin; glContext = gl; render3DUpdateSamplers();');
    const wraps = (wrap)=> run(`render3DSampler(${JSON.stringify(wrap)}, false).parameters`)
        .filter(([p])=> p === WRAP_S || p === WRAP_T).map(([p, v])=> [p, v]);
    assert.deepEqual(wraps([CLAMP, MIRRORED]), [[WRAP_S, CLAMP], [WRAP_T, MIRRORED]]);
    assert.deepEqual(wraps(true), [[WRAP_S, REPEAT], [WRAP_T, REPEAT]]);
    assert.deepEqual(wraps(false), [[WRAP_S, CLAMP], [WRAP_T, CLAMP]]);
    assert.equal(run('render3DSampler(true, false) === render3DSampler(true, false)'), true, 'made once');
    assert.equal(run('render3DSampler(true, false) === render3DSampler(true, true)'), false, 'hard edged apart');
});

test('a TextureInfo made with true or false wrap still repeats or clamps both axes', () =>
{
    const gl = wrapGL();
    const {run} = loadEngine({gl});
    run('glContext = gl; glSetTextureData = ()=> {};');
    run('new TextureInfo({width: 8, height: 8}, true, true); new TextureInfo({width: 8, height: 8}, true, false)');
    assert.deepEqual(gl.wraps, [[WRAP_S, REPEAT], [WRAP_T, REPEAT], [WRAP_S, CLAMP], [WRAP_T, CLAMP]]);
});

// a textured triangle whose material has a normal map and an emissive map, three images so each is its own texture
function materialJSON(material)
{
    const json = structuredClone(triangle);
    json.scene = 1;
    // jpeg, so the base color texture skips the opaque decode, which needs a real gl to read back
    json.images = [0, 1, 2].map(()=> ({uri: 'data:image/jpeg;base64,AA=='}));
    json.textures = [{source: 0}, {source: 1}, {source: 2}];
    json.materials = [material];
    return json;
}

test('a material\'s normal and emissive textures reach its part and the object createObject makes', async () =>
{
    const {run} = textureEngine(materialJSON({pbrMetallicRoughness: {baseColorTexture: {index: 0}},
        normalTexture: {index: 1, scale: .5}, emissiveTexture: {index: 2}, emissiveFactor: [1, .5, 0]}));
    const seen = JSON.parse(await run(`parseGLTF(gltfJSON).then(model=>
    {
        const p = model.parts[0], o = model.createObject(vec3()).parts[0];
        const id = (t)=> t && t.glTexture && t.glTexture.id;
        return JSON.stringify({color: id(p.textureInfo), normal: id(p.normalMap), scale: p.normalScale,
            emissive: id(p.emissiveMap), factor: [p.emissiveMapColor.r, p.emissiveMapColor.g, p.emissiveMapColor.b],
            object: [o.normalMap === p.normalMap, o.normalScale, o.emissiveMap === p.emissiveMap,
                o.emissiveMapColor !== p.emissiveMapColor && o.emissiveMapColor.g === p.emissiveMapColor.g]});
    })`));
    assert.ok(seen.color && seen.normal && seen.emissive, 'three textures');
    assert.notEqual(seen.normal, seen.color);
    assert.equal(seen.scale, .5);
    assert.equal(seen.factor[0], 1);
    assert.ok(Math.abs(seen.factor[1] - 0.735) < .01, 'the factor is linear, brought to sRGB like the base color');
    assert.deepEqual(seen.object, [true, .5, true, true]);
});

test('an emissiveFactor with no texture glows all over; a black one is no emissive map', async () =>
{
    // the white texture it glows with is drawn on a canvas, a stand-in here
    const OffscreenCanvas = class { constructor(w, h) { this.width = w; this.height = h; }
        getContext() { return {fillRect() {}}; } };
    const {run} = textureEngine(materialJSON({emissiveFactor: [0, 1, 0]}), {OffscreenCanvas});
    const glows = await run(`parseGLTF(gltfJSON).then(model=> !!model.parts[0].emissiveMap &&
        model.parts[0].emissiveMapColor.g === 1)`);
    assert.equal(glows, true);
    const {run: run2} = textureEngine(materialJSON({emissiveFactor: [0, 0, 0]}));
    assert.equal(await run2('parseGLTF(gltfJSON).then(model=> model.parts[0].emissiveMap)'), undefined);
});

test('an emissiveTexture with no emissiveFactor does not glow, the factor defaults to black as glTF says', async () =>
{
    const {run} = textureEngine(materialJSON({emissiveTexture: {index: 2}}));
    assert.equal(await run('parseGLTF(gltfJSON).then(model=> model.parts[0].emissiveMap)'), undefined);
});

test('the normal and emissive textures are freed by dispose', async () =>
{
    const {run, counts} = textureEngine(materialJSON({pbrMetallicRoughness: {baseColorTexture: {index: 0}},
        normalTexture: {index: 1}, emissiveTexture: {index: 2}, emissiveFactor: [1, 1, 1]}));
    await run('parseGLTF(gltfJSON).then(model=> model.dispose())');
    assert.equal(counts.created, 3);
    assert.equal(counts.deleted, counts.created);
});

test('KHR_materials_emissive_strength makes the glow that many times brighter, as Blender exports emission above 1', async () =>
{
    const OffscreenCanvas = class { constructor(w, h) { this.width = w; this.height = h; }
        getContext() { return {fillRect() {}}; } };
    const {run} = textureEngine(materialJSON({emissiveFactor: [0, 1, 0],
        extensions: {KHR_materials_emissive_strength: {emissiveStrength: 5}}}), {OffscreenCanvas});
    assert.equal(await run('parseGLTF(gltfJSON).then(model=> model.parts[0].emissiveMapColor.g)'), 5);
});

test('a model that needs basis textures says so, and one that only may use them says its textures are left out', async () =>
{
    const needs = materialJSON({});
    needs.extensionsRequired = ['KHR_texture_basisu'];
    const {run} = textureEngine(needs);
    await assert.rejects(run('parseGLTF(gltfJSON)'), /KHR_texture_basisu/);
    const may = materialJSON({});
    may.extensionsUsed = ['KHR_texture_basisu'];
    const {run: run2} = textureEngine(may);
    const said = await run2(`(async ()=> { const warn = console.warn, said = []; console.warn = (...t)=> said.push(t.join(' '));
        try { await parseGLTF(gltfJSON); } finally { console.warn = warn; } return said.join('|'); })()`);
    assert.ok(said.includes('KHR_texture_basisu'), said);
});

test('a signed normalized value at its lowest reads as -1, not a hair past it', async () =>
{
    const {run} = textureEngine({});
    const read = run(`[...gltfAccessor({accessors: [{bufferView: 0, componentType: 5120, count: 2, type: 'SCALAR',
        normalized: true}], bufferViews: [{buffer: 0}]}, [new Int8Array([-128, 127]).buffer], 0).data]`);
    assert.deepEqual([...read], [-1, 1]);
});

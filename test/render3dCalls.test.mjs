import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './vmEngine.mjs';

// The WebGL calls a 3D draw takes, capped so they do not creep back, and what a mesh or an instanced set makes on the
// GPU given back when it is changed or let go of

// a WebGL context that counts its calls and keeps what is made until it is deleted
function load()
{
    const live = new Set, count = {calls: 0, draws: 0};
    const constants = {TEXTURE0: 33984, FRAMEBUFFER_COMPLETE: 36053, MAX_TEXTURE_SIZE: 3379};
    const calls = {getParameter: ()=> 4096, checkFramebufferStatus: ()=> 36053, getShaderParameter: ()=> true,
        getProgramParameter: ()=> true, isContextLost: ()=> false, getExtension: ()=> null,
        getUniformLocation: (program, name)=> ({program, name})};
    const gl = new Proxy(constants, {get: (target, key)=>
    {
        if (key in target) return target[key];
        if (typeof key === 'symbol') return undefined;
        if (key === key.toUpperCase()) return key; // the other constants stand for themselves
        return (...args)=>
        {
            ++count.calls;
            if (key.startsWith('draw') && key !== 'drawBuffers') ++count.draws;
            if (key.startsWith('delete')) live.delete(args[0]);
            if (!key.startsWith('create')) return calls[key]?.(...args);
            const made = {kind: key.slice(6)};
            live.add(made);
            return made;
        };
    }});
    const { run } = loadEngine({gl}, '', 'littlejs.release.js');
    run(`setHeadlessMode(false); engineInitialized = true; glEnable = true; glContext = gl; glArrayBuffer = {};
        glCanvas = {width: 800, height: 600}; mainCanvasSize = vec2(800, 600); glMaxTextureSize = 4096;
        new Render3DPlugin; render3D.camera.pos = vec3(0, 0, 20);
        var frame3D = ()=> { render3D.updateMatrices(); render3DRenderPass(false); };
        var box = (x)=> new EngineObject3D(vec3(x, 0, 0), buildBox());`);
    const frame = ()=> { count.calls = count.draws = 0; run('frame3D()'); return {...count}; };
    const kinds = ()=> ['Buffer', 'VertexArray'].map((kind)=> [...live].filter((o)=> o.kind === kind).length);
    return {run, frame, kinds};
}

test('a mesh more is at most 13 WebGL calls more', ()=>
{
    const {run, frame} = load();
    run('box(0); box(1)');
    frame();
    const few = frame();
    run('for (let i = 0; i < 10; ++i) box(i / 5 - 1)');
    frame();
    const many = frame();
    assert.equal(many.draws - few.draws, 10);
    assert.ok((many.calls - few.calls) / 10 <= 13, (many.calls - few.calls) / 10 + ' calls');
});

test('a batch and an instanced set take no more calls than a mesh and its upload', ()=>
{
    const {run, frame} = load();
    run('box(0)');
    frame();
    const one = frame();
    run('{ const mesh = buildBox(); for (let i = 0; i < 5; ++i) new EngineObject3D(vec3(i, 0, 0), mesh); }');
    frame();
    const batch = frame();
    run('new InstancedMesh3D(buildBox(), 5)');
    frame();
    const set = frame();
    assert.deepEqual([batch.draws - one.draws, set.draws - batch.draws], [1, 1]);
    assert.ok(batch.calls - one.calls <= 15, batch.calls - one.calls + ' calls for the batch');
    assert.ok(set.calls - batch.calls <= 13, set.calls - batch.calls + ' calls for the set');
});

test('meshes changed every frame, their batches and an instanced set leave nothing behind on the GPU', ()=>
{
    const {run, frame, kinds} = load();
    frame();
    const empty = kinds();
    run(`var mesh = buildBox(), objects = [0, 1, 2].map((x)=> new EngineObject3D(vec3(x, 0, 0), mesh));
        var set = new InstancedMesh3D(buildBox(), 3);
        set.setDataAt(0, 1, 2, 3, 4);`);
    frame();
    const drawn = kinds();
    // the mesh's vertices, triangles and batch, the set's mesh's two and its own three
    assert.deepEqual(drawn.map((n, i)=> n - empty[i]), [8, 4]);
    for (let i = 0; i < 20; ++i)
        run('mesh.dirty = set.mesh.dirty = true'), frame();
    assert.deepEqual(kinds(), drawn, 'the same after 20 uploads');
    run('mesh.dispose(); set.mesh.dispose(); set.destroy(true)');
    assert.deepEqual(kinds(), empty, 'all of it given back');
});

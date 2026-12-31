import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './vmEngine.mjs';

// A discard in a shader costs a phone's chip its early test for hidden pixels even when it never runs, so a Shader with
// cutout = false is built without one, and with render3D.solidShader on the 3D plugin draws what has nothing to cut out
// with a second program without one. That they look the same is checked in test/browser/draw3d.html.

// the 3D pass on a WebGL context that knows each program's fragment source, and gives for each draw of a frame whether
// its program may discard, and how many programs were linked; fails refuses to link a program by its fragment source
function load(fails=()=> false)
{
    const draws = [];
    let current, links = 0;
    const calls = {getParameter: ()=> 4096, checkFramebufferStatus: ()=> 36053, getShaderParameter: ()=> true,
        isContextLost: ()=> false, getExtension: ()=> null, getProgramInfoLog: ()=> '', getShaderInfoLog: ()=> '',
        getUniformLocation: (program, name)=> ({program, name}), createShader: (type)=> ({type}), createProgram: ()=> ({}),
        linkProgram: ()=> { ++links; },
        shaderSource: (shader, source)=> { shader.source = source; },
        attachShader: (program, shader)=> { if (shader.type === 'FRAGMENT_SHADER') program.source = shader.source; },
        getProgramParameter: (program)=> !fails(program.source), useProgram: (program)=> { current = program; }};
    const constants = {TEXTURE0: 33984, FRAMEBUFFER_COMPLETE: 36053, MAX_TEXTURE_SIZE: 3379};
    const gl = new Proxy(constants, {get: (target, key)=>
    {
        if (key in target) return target[key];
        if (typeof key === 'symbol') return undefined;
        if (key === key.toUpperCase()) return key; // the other constants stand for themselves
        return (...args)=>
        {
            if (key.startsWith('draw') && key !== 'drawBuffers') draws.push(/\bdiscard\b/.test(current.source));
            return calls[key] ? calls[key](...args) : key.startsWith('create') ? {} : undefined;
        };
    }});
    const { run } = loadEngine({gl, console: {...console, error() {}}}, '', 'littlejs.release.js');
    run(`setHeadlessMode(false); engineInitialized = true; glEnable = true; glContext = gl; glArrayBuffer = {};
        glCanvas = {width: 800, height: 600}; mainCanvasSize = vec2(800, 600); glMaxTextureSize = 4096;
        new Render3DPlugin; render3D.camera.pos = vec3(0, 0, 20);
        var image = new TextureInfo({width: 8, height: 8}, false); image.glTexture = {};
        var code = 'void mainImage(out vec4 c, vec2 uv) { c = vec4(1); }';`);
    // the programs of a frame that draws one object, made by this code as o
    const drawn = (make)=>
    {
        run(`var o = new EngineObject3D(vec3(), buildBox()); ${make}`);
        draws.length = 0;
        run('render3D.updateMatrices(); render3DRenderPass(false); o.destroy(true); engineObjectsUpdate()');
        return [...draws];
    };
    return {run, drawn, links: ()=> links};
}

test('with nothing set the plugin builds one program and its depth one, and draws everything with them', ()=>
{
    const {drawn, links} = load();
    const atStart = links();
    assert.equal(atStart, 2);
    assert.deepEqual(drawn(''), [true], 'no texture');
    assert.deepEqual(drawn('o.tileInfo = image; o.transparent = true'), [true], 'a blended one');
    assert.equal(links(), atStart);
});

test('solidShader is built once, by its first draw or buildShaders, and again after a lost context', ()=>
{
    const {run, drawn, links} = load();
    const atStart = links();
    run('render3D.solidShader = true');
    assert.deepEqual(drawn('o.tileInfo = image'), [true]);
    assert.equal(links(), atStart, 'nothing used it yet');
    drawn(''), drawn('');
    assert.equal(links(), atStart + 1);
    run('render3DContextLost()');
    assert.equal(run('render3D.solidProgram'), undefined);
    run('render3DContextRestored()');
    assert.deepEqual(drawn(''), [false]);
    assert.equal(links(), 2*atStart + 2);
    run('render3D.solidShader = false');
    assert.deepEqual(drawn(''), [true], 'turned off again');

    const loading = load();
    loading.run('render3D.solidShader = true; render3D.buildShaders([])');
    assert.equal(loading.links(), atStart + 1);
    assert.deepEqual(loading.drawn(''), [false]);
    assert.equal(loading.links(), atStart + 1);
});

test('with solidShader only an opaque draw with a texture uses the program that can cut out', ()=>
{
    const {run, drawn} = load();
    run('render3D.solidShader = true');
    assert.deepEqual(drawn(''), [false], 'no texture');
    assert.deepEqual(drawn('o.tileInfo = image'), [true], 'a texture, which may have see through parts');
    assert.deepEqual(drawn('o.tileInfo = image; o.transparent = true'), [false], 'a blended one fades them');
});

test('a Shader can cut out unless its cutout is false, with vertex code alone too', ()=>
{
    const {run, drawn} = load();
    assert.equal(run('new Shader(code).cutout'), true);
    assert.deepEqual(drawn('o.shader = new Shader(code)'), [true]);
    assert.deepEqual(drawn('o.shader = new Shader(code); o.shader.cutout = false'), [false]);
    const vertex = `new Shader('', 'void mainVertex(inout vec3 pos, inout vec3 normal) {}')`;
    assert.deepEqual(drawn(`o.shader = ${vertex}`), [true]);
    assert.deepEqual(drawn(`o.shader = ${vertex}; o.shader.cutout = false`), [false]);
});

test('the two programs differ by the discard alone, and with no cutout given the source is as it was', ()=>
{
    const {run} = load();
    const cut = 'if(shadowParams.w>0.&&t.a<.5)discard;';
    assert.equal(run('render3DFragmentSource()').split(cut).length, 2);
    assert.equal(run(`render3DFragmentSource('', '', false)`), run('render3DFragmentSource()').replace(cut, ''));
});

test('a device that refuses the program with no discard draws everything with the other', ()=>
{
    const {run, drawn} = load((source)=> source.includes('extraLights') && !source.includes('discard'));
    run('render3D.solidShader = true');
    assert.deepEqual(drawn(''), [true]);
});

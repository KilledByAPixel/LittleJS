import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './vmEngine.mjs';

// buildShaders and render3D.buildShaders start every program before they ask about any, since a question makes the
// browser wait for the program it is about; a draw, a dispose or a lost context meanwhile leaves nothing waiting

// a gl that writes down its calls, with programs done after a number of polls, and a browser that has no extension
function fakeGL({polls=0, extension=true, fail=()=> false}={})
{
    const log = [], errors = [], state = {lost: false};
    const gl = new Proxy({
        LINK_STATUS: 'link', COMPILE_STATUS: 'compile',
        getExtension: (name)=> extension && name === 'KHR_parallel_shader_compile' ? {COMPLETION_STATUS_KHR: 'done'} : null,
        createProgram: ()=> ({shaders: [], polls}), createShader: ()=> ({}),
        shaderSource: (shader, source)=> shader.source = source,
        attachShader: (program, shader)=> program.shaders.push(shader),
        linkProgram: ()=> log.push('start'),
        getShaderParameter: ()=> (log.push('ask'), true),
        getProgramParameter: (program, name)=> (log.push(name === 'done' ? 'poll' : 'ask'),
            name === 'done' ? program.polls-- <= 0 : !state.lost && !program.shaders.some((s)=> fail(s.source))),
        getUniformLocation: ()=> log.push('ask'), getAttribLocation: ()=> log.push('ask'), useProgram: ()=> log.push('ask'),
        getProgramInfoLog: ()=> 'link failed', getShaderInfoLog: (shader)=> fail(shader.source) ? 'ERROR: bad' : '',
        isContextLost: ()=> state.lost,
    }, {get: (target, key)=> key in target ? target[key] : ()=> ({})});
    return {gl, log, errors, state, console: {log() {}, warn() {}, error: (...args)=> errors.push(args.join(' '))}};
}
const load = (fake, file)=>
{
    const { run } = loadEngine({gl: fake.gl, console: fake.console}, '', file);
    run(`setHeadlessMode(true); new Render3DPlugin; setHeadlessMode(false); glContext = gl; glEnable = true;
        render3D.program = {}; glShader = {}; var progress = [];
        var make = (body='', vertex='')=> new Shader('void mainImage(out vec4 c, vec2 p) {' + body + '}', vertex);
        var vertex = 'void mainVertex(inout vec3 p, inout vec3 n) {}';`);
    return run;
};
const starts = (log)=> log.filter((name)=> name === 'start').length;

for (const [name, call] of [['2D', 'buildShaders'], ['3D', 'render3D.buildShaders']])
for (const extension of [true, false])
test(`${name} starts every program before it asks about one, ${extension ? 'with' : 'without'} the extension`, async ()=>
{
    const fake = fakeGL({polls: 2, extension}), run = load(fake);
    await run(`${call}([make(), make(), make()], (p)=> progress.push(p))`);
    assert.deepEqual(fake.log.slice(0, 3), ['start', 'start', 'start']);
    assert.equal(starts(fake.log), 3);
    assert.equal(fake.log.filter((name)=> name === 'ask').length, 3, 'and about each once');
    assert.equal(run('progress.at(-1)'), 1);
    assert.equal(extension, fake.log.includes('poll'));
});

test('a Shader with vertex code gets its depth program when shadows or the depth texture are on', async ()=>
{
    for (const [setting, count] of [['', 2], ['render3D.shadows = true', 3], ['render3D.depthTexture = true', 3]])
    {
        const fake = fakeGL(), run = load(fake);
        run(setting);
        await run('render3D.buildShaders([make(), make("", vertex)])');
        assert.equal(starts(fake.log), count, setting);
    }
});

test('a draw with a shader still building finishes it on the spot, once', async ()=>
{
    const fake = fakeGL({polls: 3}), run = load(fake);
    run('var shader = make(), built = buildShaders([shader, make()], (p)=> progress.push(p));');
    assert.equal(run('glShaderProgram(shader) === shader.program'), true);
    assert.equal(fake.log.at(-1), 'ask');
    await run('built');
    assert.equal(starts(fake.log), 2);
    assert.equal(fake.log.filter((name)=> name === 'ask').length, 2);
    assert.equal(run('progress.at(-1)'), 1);
});

test('a broken shader rejects in a debug build and throws at each draw, and in a release one logs once and falls back', async ()=>
{
    const fail = (source)=> source.includes('broken');
    const fake = fakeGL({fail}), run = load(fake);
    run('var shader = make("broken");');
    await assert.rejects(run('buildShaders([shader, make()])').catch((e)=> { throw new Error(e); }), /bad/);
    for (let i = 0; i < 2; ++i)
        assert.match(run('(()=> { try { glShaderProgram(shader); } catch (e) { return e; } return ""; })()'), /bad/);

    const release = fakeGL({fail}), runRelease = load(release, 'littlejs.release.js');
    runRelease('var shader = make("broken", vertex); render3D.shadows = true; render3D.shadowShader = {};');
    await runRelease('Promise.all([buildShaders([shader]), render3D.buildShaders([shader])])');
    assert.equal(release.errors.length, 2, 'its 2D and its 3D program');
    assert.equal(runRelease('glShaderProgram(shader) === glShader'), true);
    assert.equal(runRelease('render3DShaderProgram(shader) === render3D.program'), true);
    assert.equal(release.errors.length, 2);
});

// the 3D plugin made on a fake gl, with what it asked about its programs: asked() counts and forgets
function makePlugin(options)
{
    const fake = fakeGL(options), {run} = loadEngine({gl: fake.gl, console: fake.console}, '', 'littlejs.release.js');
    fake.gl.useProgram = ()=> {}; // the 2D one goes back in use, which is built
    fake.gl.getUniformLocation = ()=> ({});
    run(`setHeadlessMode(false); engineInitialized = glEnable = true; glContext = gl; glArrayBuffer = {}; glShader = {};
        glCanvas = {width: 8, height: 8}; mainCanvasSize = vec2(8); glMaxTextureSize = 4096; new Render3DPlugin;`);
    const asked = ()=> fake.log.splice(0).filter((name)=> name === 'ask').length;
    return {...fake, run, asked};
}

test("the 3D plugin's own shaders build while the game starts, finished by the first 3D frame or buildShaders", async ()=>
{
    const {log, run, asked} = makePlugin({polls: 2});
    assert.equal(starts(log), 2);
    assert.equal(asked(), 0, 'nothing waits for them as it is made');
    run('render3DRenderPass(false)');
    assert.equal(asked(), 2, 'the first frame does');
    run('render3DRenderPass(false)');
    assert.equal(asked(), 0, 'and no frame after');

    const loading = makePlugin({polls: 2});
    await loading.run('render3D.buildShaders([])');
    assert.equal(loading.asked(), 2);
    loading.run('render3DRenderPass(false)');
    assert.equal(loading.asked(), 0);

    // a context that comes back builds them again, and waits for them as late
    run('render3DContextLost(); render3DContextRestored()');
    assert.equal(starts(log), 2);
    assert.equal(asked(), 0);
    run('render3DRenderPass(false)');
    assert.equal(asked(), 2);
});

test("a device that refuses one of the 3D plugin's own shaders is told once, and draws no 3D", async ()=>
{
    for (const main of [true, false]) // the main one, which has the lights, and the depth one
    for (const wait of [false, true])
    {
        const {errors, run} = makePlugin({fail: (source)=>
            source.includes('discard') && source.includes('extraLights') === main});
        wait && await run('render3D.buildShaders([])');
        for (let i = 0; i < 3; ++i) run('render3DRenderPass(false)');
        assert.equal(errors.filter((e)=> e.includes('nothing 3D is drawn')).length, 1);
        assert.equal(run('render3D.program'), undefined);
    }
});

test('a shader let go of, or a context lost, while building ends the wait', async ()=>
{
    const fake = fakeGL({polls: 1e9}), run = load(fake);
    run('var shader = make(), built = buildShaders([shader]); shader.dispose();');
    await run('built');

    run('built = buildShaders([make()])');
    fake.state.lost = true;
    await run('built');
    // a loss the engine has not been told of yet is no broken shader
    run('glShaderProgram(make())');
    assert.equal(fake.errors.length, 0);
});

test('with no WebGL it resolves at once', async ()=>
{
    const { run } = loadEngine();
    await run(`setHeadlessMode(true); new Render3DPlugin; var shader = new Shader('void mainImage(out vec4 c, vec2 p) {}');
        Promise.all([buildShaders([shader]), render3D.buildShaders([shader])])`);
    assert.equal(run('shader.program || shader.program3D'), undefined);
});

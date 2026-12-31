import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './vmEngine.mjs';

// Sound files that are slow or never answer: soundLoadTimeout has startup go on without them, and music played before
// its file is in starts by itself once it is. Each test runs its own copy of the script build, with fetches it answers
// when it wants to.

const tick = (ms=20)=> new Promise((resolve)=> setTimeout(resolve, ms));

function makeEngine()
{
    const fetches = {}, started = [];
    const node = ()=> ({ connect(n) { return n; }, disconnect() {}, pan: {value: 0}, gain: {value: 0} });
    const { run, context } = loadEngine({ started, console: { ...console, warn() {} },
        fetch: (url)=> new Promise((resolve)=> fetches[url] = (ok=true)=>
            resolve({ ok, status: ok ? 200 : 404, statusText: '', arrayBuffer: async ()=> new ArrayBuffer(8) })),
        StereoPannerNode: class { constructor() { Object.assign(this, node()); } },
        AudioContext: class
        {
            constructor() { this.currentTime = 0; this.destination = {}; this.state = 'running'; }
            createGain() { return node(); }
            createBufferSource()
            {
                const source = { ...node(), playbackRate: {value: 1}, addEventListener() {}, stop() { source.stopped = true; },
                    start(when, offset) { source.offset = offset; started.push(source); } };
                return source;
            }
            createBuffer(channels, length)
            { return { numberOfChannels: channels, length, getChannelData: ()=> new Float32Array(length) }; }
            decodeAudioData() { return Promise.resolve({ numberOfChannels: 1, sampleRate: 44100, length: 441000 }); }
            resume() { return Promise.resolve(); }
        } });
    run('audioContext ||= new AudioContext; audioMasterGain ||= audioContext.createGain(); setHeadlessMode(false);');
    const load = async (url, ok)=> { fetches[url](ok); await tick(); };
    return { run, context, started, load };
}

// startup with a gameInit that makes sounds from files; the rest of it runs headless
function startGame({ run, context }, code)
{
    context.startDone = false;
    run('setHeadlessMode(true); setEngineManualStep(true); var song, music, release');
    return run(`engineInit(()=> { setHeadlessMode(false); ${code}; setHeadlessMode(true); }, ()=> {}, ()=> {}, ()=> {}, ()=> {})
        .then(()=> startDone = true)`);
}

test('startup waits for a sound file with no limit unless soundLoadTimeout sets one', async ()=>
{
    const engine = makeEngine();
    assert.equal(engine.run('soundLoadTimeout'), 0);
    const init = startGame(engine, `song = new Sound('song.mp3')`);
    await tick(100);
    assert.equal(engine.context.startDone, false, 'still waiting');
    await engine.load('song.mp3');
    await init;
    assert.equal(engine.run('song.isLoaded()'), true);
});

test('with soundLoadTimeout the game starts without a file that never answers, which is used once it is in', async ()=>
{
    const engine = makeEngine();
    engine.run('setSoundLoadTimeout(.05)');
    await startGame(engine, `song = new Sound('song.mp3')`);
    assert.equal(engine.run('song.isLoaded()'), false, 'started without it');
    assert.equal(engine.run('engineLoads'), undefined, 'loading is over');
    await engine.load('song.mp3');
    assert.equal(engine.run('song.isLoaded()'), true);
});

test('soundLoadTimeout holds nothing back when the files are in, and is no limit on other loads', async ()=>
{
    const quick = makeEngine();
    quick.run('setSoundLoadTimeout(3)');
    const init = startGame(quick, `new Sound('song.mp3')`);
    await tick();
    assert.equal(quick.context.startDone, false, 'waits up to the limit');
    await quick.load('song.mp3');
    await init;

    const other = makeEngine();
    other.run('setSoundLoadTimeout(.01)');
    const otherInit = startGame(other, `engineAddLoad(new Promise((r)=> release = r)); new Sound('song.mp3')`);
    await tick(100);
    assert.equal(other.context.startDone, false, 'waits for the other load past the limit');
    other.run('release()');
    await otherInit;
});

test('music played before its file is in starts by itself once it is, a short effect stays silent', async ()=>
{
    const { run, started, load } = makeEngine();
    run(`var song = new Sound('song.mp3'), music = song.playMusic(.5); var hit = new Sound('hit.mp3'), effect = hit.play()`);
    assert.equal(run('effect'), undefined);
    assert.equal(run('music.isPlaying()'), false);
    run('music.setVolume(.25)');
    await load('song.mp3');
    await load('hit.mp3');
    assert.equal(started.length, 1, 'only the music');
    assert.equal(started[0].loop, true);
    assert.equal(run('music.isPlaying() && music.gainNode.gain.value'), .25, 'the instance it gave back is the one playing');
});

test('a sound made with no file and given one with loadSound plays its music once it is in, and is not waited for', async ()=>
{
    const engine = makeEngine();
    await startGame(engine, `song = new Sound; song.loadSound('song.mp3'); music = song.playMusic(1, false)`);
    engine.run('setHeadlessMode(false)');
    assert.equal(engine.run('music.isPlaying()'), false);
    await engine.load('song.mp3');
    assert.equal(engine.run('music.isPlaying()'), true);
});

test('waiting music that is stopped, paused or made paused does not start, and resume has it wait again', async ()=>
{
    const { run, started, load } = makeEngine();
    run(`var a = new Sound('a.mp3'), stopped = a.playMusic(); stopped.stop();
        var b = new Sound('b.mp3'), held = b.playMusic(); held.pause();
        var c = new Sound('c.mp3'), made = c.playMusic(1, true, true);
        var d = new Sound('d.mp3'), resumed = d.playMusic(1, true, true); resumed.start(3)`);
    for (const name of 'abcd')
        await load(name + '.mp3');
    assert.equal(started.length, 1, 'only the one started again');
    assert.equal(started[0].offset, 3, 'from the place it was given');
    assert.equal(run('resumed.isPlaying()'), true);
    run('made.resume()');
    assert.equal(run('made.isPlaying()'), true, 'and one made paused plays when asked');
});

test('music asked for more than once while its file loads plays once, from onloadCallback too', async ()=>
{
    const { run, started, load } = makeEngine();
    run(`var song = new Sound('song.mp3', 0, 0, 1, (s)=> fromCallback = s.playMusic()), fromCallback;
        for (let i = 9; i--;) song.playMusic()`);
    await load('song.mp3');
    assert.equal(started.length, 1);
    assert.equal(run('fromCallback.isPlaying()'), true, 'the callback plays the newest');
    assert.equal(run('audioWaitingInstances.size'), 0);
});

test('music whose file comes in before audio is allowed starts once it is', async ()=>
{
    const { run, started, load } = makeEngine();
    run(`audioContext.state = 'suspended'; var song = new Sound('song.mp3'), music = song.playMusic(1, false)`);
    run(`new Sound([.5]).play()`); // looks through what waits, a sound with no length yet is not dropped as over
    await load('song.mp3');
    assert.equal(started.length, 0);
    run(`audioContext.state = 'running'; audioStateChange()`);
    assert.equal(run('music.isPlaying()'), true);

    // and the other way around, audio allowed before the file is in
    run(`audioContext.state = 'suspended'; var late = new Sound('late.mp3'), lateMusic = late.playMusic();
        audioContext.state = 'running'; audioStateChange()`);
    assert.equal(run('lateMusic.isPlaying()'), false);
    await load('late.mp3');
    assert.equal(run('lateMusic.isPlaying()'), true);
});

test('music whose file fails stays silent, and plays if a second try gets the file', async ()=>
{
    const { run, started, load } = makeEngine();
    run(`var song = new Sound('song.mp3'), music = song.playMusic()`);
    await load('song.mp3', false);
    assert.equal(started.length, 0);
    run(`song.loadSound('song.mp3')`);
    await load('song.mp3');
    assert.equal(run('music.isPlaying()'), true);
});

test('with sound off or headless playMusic still gives nothing back', ()=>
{
    const { run } = makeEngine();
    run(`setSoundEnable(false); var off = new Sound('song.mp3')`);
    assert.equal(run('off.playMusic()'), undefined);
    run('setSoundEnable(true)');
    assert.equal(run('off.playMusic()'), undefined, 'a sound made while it was off has nothing to wait for');
    run(`var song = new Sound('song.mp3'); setHeadlessMode(true)`);
    assert.equal(run('song.playMusic()'), undefined);
});

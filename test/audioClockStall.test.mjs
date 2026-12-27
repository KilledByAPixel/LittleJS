import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './vmEngine.mjs';

// a phone locked and unlocked can leave the audio context saying it runs with its clock stopped and no sound, where
// resume does nothing; the engine watches the clock each frame and suspends and resumes a context stuck like that

// an engine whose context records its suspends and resumes, with the clock and the time set by the test
function makeEngine(suspendSettles = true)
{
    const { run, context } = loadEngine({ audioCalls: [] }, `
        audioContext.suspend = ()=> { audioCalls.push('suspend');
            return ${suspendSettles ? `Promise.resolve().then(()=> audioContext.state = 'suspended')` : 'new Promise(()=> {})'}; };
        audioContext.resume = ()=> { audioCalls.push('resume'); audioContext.state = 'running'; return Promise.resolve(); };`);
    const clock = { now: 0 };
    context.performance = { now: ()=> clock.now };
    // a frame: the time moves on, and the audio clock with it unless stopped
    const frame = (ms, stopped) =>
    {
        clock.now += ms;
        stopped || run(`audioContext.currentTime += ${ms / 1e3}`);
        run('audioUpdateClock()');
    };
    return { run, context, frame };
}
const settle = ()=> new Promise((resolve)=> setTimeout(resolve, 10));

test('a running context whose clock moves is left alone, and one stopped for a second is suspended and resumed', async () =>
{
    const { context, frame } = makeEngine();
    for (let i = 0; i < 200; ++i) frame(16);
    assert.deepEqual(context.audioCalls, [], 'a moving clock is never restarted, the first frame included');

    for (let i = 0; i < 60; ++i) frame(16, true);
    assert.deepEqual(context.audioCalls, [], 'not before a second');
    frame(100, true);
    await settle();
    assert.deepEqual(context.audioCalls, ['suspend', 'resume'], 'restarted, the resume after the suspend');

    for (let i = 0; i < 200; ++i) frame(16);
    assert.deepEqual(context.audioCalls, ['suspend', 'resume'], 'moving again, left alone');
});

test('a suspend that never settles is given half a second, and one restart runs at a time', async () =>
{
    const { context, frame } = makeEngine(false);
    frame(16);
    frame(1100, true);
    assert.deepEqual(context.audioCalls, ['suspend']);
    frame(1100, true);
    assert.deepEqual(context.audioCalls, ['suspend'], 'no second restart while one waits');
    await new Promise((resolve)=> setTimeout(resolve, 600));
    assert.deepEqual(context.audioCalls, ['suspend', 'resume'], 'resumed after the timeout');
});

test('a context paused by the page or not running is not restarted', async () =>
{
    const { run, context, frame } = makeEngine();
    run(`audioContext.state = 'suspended'`);
    frame(16, true);
    frame(2000, true);
    assert.deepEqual(context.audioCalls, [], 'a suspended context has no clock to watch');

    run(`audioContext.state = 'running'; setSoundPauseWhenBlurred(true)`);
    context.document.hasFocus = ()=> false;
    context.audioCalls.length = 0; // the setter paused it
    run(`audioContext.state = 'running'`); // as though the pause had not taken yet
    frame(16, true);
    frame(2000, true);
    await settle();
    assert.deepEqual(context.audioCalls, [], 'paused by the page, it is left to the page');
});

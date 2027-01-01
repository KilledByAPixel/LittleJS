import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './vmEngine.mjs';

// A computer with a touch screen whose browser does not say so, as desktop Firefox leaves ontouchstart out on purpose:
// isTouchDevice is false there, yet its touch events come, and a finger must still be the mouse.

function load()
{
    const engine = loadEngine({ window: {} }); // no ontouchstart
    engine.run('screenToWorld = screenToWorldDelta = (v)=> v');
    const finger = (x, y=100)=> ({ identifier: 1, clientX: x, clientY: y, target: {} });
    const fire = (type, touches, changed=touches)=> engine.handlers[type]({ type, touches, changedTouches: changed,
        target: {}, cancelable: true, preventDefault() {} });
    return { ...engine, finger, fire };
}

test('a finger presses, drags and lets go where the browser does not report touch', ()=>
{
    const { run, finger, fire } = load();
    assert.equal(run('isTouchDevice'), false);
    fire('touchstart', [finger(100)]);
    assert.deepEqual([run('mouseIsDown(0)'), run('mouseWasPressed(0)')], [true, true]);
    run('var before = mousePosScreen.copy()');
    fire('touchmove', [finger(200)]);
    assert.ok(run('mousePosScreen.x > before.x'), 'it drags');
    fire('touchend', [], [finger(200)]);
    assert.deepEqual([run('mouseIsDown(0)'), run('mouseWasReleased(0)')], [false, true]);
});

test('its press is kept in a page without focus, as in a site\'s frame, and a mouse there is not', ()=>
{
    const { run, finger, fire } = load();
    run('document.hasFocus = ()=> false');
    fire('touchstart', [finger(100)]);
    run('inputUpdate()');
    assert.equal(run('mouseIsDown(0)'), true, 'the finger holds');

    // the mouse used after it: back to letting go of everything when the page has no focus
    fire('touchend', [], [finger(100)]);
    run('inputTouchLast = false; inputData[0][0] = 3; inputUpdate()');
    assert.equal(run('mouseIsDown(0)'), false, 'nothing of the mouse or keys sticks');
});

test('with the touch gamepad on, which is not shown there, a finger is still the mouse', ()=>
{
    const { run, finger, fire } = load();
    run('setTouchGamepadEnable(true)');
    fire('touchstart', [finger(100)]);
    assert.deepEqual([run('mouseIsDown(0)'), run('mouseWasPressed(0)')], [true, true]);
});

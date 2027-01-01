/**
 * LittleJS Input System
 * - Keyboard input with key down, pressed, and released states
 * - Mouse input with position (world and screen space), buttons, and wheel
 * - Gamepad support for multiple controllers with analog sticks and buttons
 * - Touch input mapped to mouse position and buttons
 * - Virtual on-screen gamepad for mobile devices
 * - Automatic gamepad vs keyboard/mouse detection
 * - Input event prevention for canvas focus
 * @namespace Input
 */

'use strict';

/** Mouse pos in world space
 *  @type {Vector2}
 *  @memberof Input */
let mousePos = vec2();

/** Mouse pos in screen space, in canvas pixels counted as the draws count them: pixel n is n - .5 to n + .5, so
 *  it runs from -.5 to the canvas size less .5, and is a pixel's number when the pointer is over that pixel's middle
 *  @type {Vector2}
 *  @memberof Input */
let mousePosScreen = vec2();

/** Mouse movement delta in world space
 *  @type {Vector2}
 *  @memberof Input */
let mouseDelta = vec2();

/** Mouse movement delta in screen space
 *  @type {Vector2}
 *  @memberof Input */
let mouseDeltaScreen = vec2();

/** Mouse wheel delta this frame
 *  @type {number}
 *  @memberof Input */
let mouseWheel = 0;

/** Touch pinch delta this frame, in the mouse wheel's units: two fingers moving apart are negative, as the wheel
 *  turned up is, and moving together positive, 1 for every 50 pixels; a trackpad pinch too while touchPinchWheel
 *  is on; added to mouseWheel while touchPinchWheel is on, so a game that zooms with the wheel zooms with a pinch
 *  @type {number}
 *  @memberof Input */
let touchPinch = 0;

// a release of the mouse button this frame made by a second finger starting a pinch, not by lifting a finger, so the
// UI does not take it as a click
let inputPinchReleased = false;

// the part of touchPinch this frame that came from a trackpad pinch, a wheel with Ctrl, for the 2D editor, which
// zooms a touch screen's pinch at a rate of its own
let inputWheelPinch = 0;

/** True if mouse was inside the document window, set to false when mouse leaves
 *  @type {boolean}
 *  @memberof Input */
let mouseInWindow = true;

/** True if a gamepad is the most recently used input device.
 *  Equivalent to usingGamepadInput(); derived from lastInputDevice each frame.
 *  @type {boolean}
 *  @memberof Input */
let isUsingGamepad = false;

/** The most recently used input device: 'mouse' | 'keyboard' | 'gamepad'.
 *  Sticky: it holds its value while every device is idle, so a mouse-follow
 *  control (e.g. paddle = mousePos) won't snap back the instant the stick/keys
 *  are released. With several devices in play at once (e.g. keyboard to move +
 *  mouse to aim) it tracks whichever was touched last each frame, so it may
 *  alternate — that's intended; use it to pick which control drives a shared
 *  action. Updated every frame by inputUpdate().
 *  @type {'mouse'|'keyboard'|'gamepad'}
 *  @memberof Input */
let lastInputDevice = 'mouse';

/** Screen-pixel mouse movement per frame that counts as "using the mouse"
 *  (so sub-pixel hand jitter doesn't steal focus from the keyboard/gamepad).
 *  @type {number}
 *  @default
 *  @memberof Input */
let inputMouseMoveThreshold = 6;

/** Prevents input continuing to the default browser handling (true by default)
 *  @type {boolean}
 *  @memberof Input */
let inputPreventDefault = true;

/** Primary gamepad index, automatically set to first gamepad with input
 *  @type {number}
 *  @memberof Input */
let gamepadPrimary = 0;

/** True if a touch device has been detected
 *  @memberof Input */
const isTouchDevice = !headlessMode && typeof window != 'undefined' && window.ontouchstart !== undefined;

/** Prevents input continuing to the default browser handling
 *  This is useful to disable for html menus so the browser can handle input normally,
 *  the right click menu included; over an html text field that menu always shows
 *  - While on, the mouse's back and forward buttons don't leave the page, a game can read them as mouse 3 and 4
 *  @param {boolean} [preventDefault]
 *  @memberof Input */
function setInputPreventDefault(preventDefault=true) { inputPreventDefault = preventDefault; }

/** Set the screen-pixel mouse movement per frame that counts as using the mouse
 *  @param {number} threshold
 *  @memberof Input */
function setInputMouseMoveThreshold(threshold) { inputMouseMoveThreshold = threshold; }

/** Is the mouse the most recently used input device?
 *  @return {boolean}
 *  @memberof Input */
function usingMouseInput() { return lastInputDevice === 'mouse'; }
/** Is the keyboard the most recently used input device?
 *  @return {boolean}
 *  @memberof Input */
function usingKeyboardInput() { return lastInputDevice === 'keyboard'; }
/** Is a gamepad the most recently used input device?
 *  @return {boolean}
 *  @memberof Input */
function usingGamepadInput() { return lastInputDevice === 'gamepad'; }

/** Clear a key's state, so it stops reading as down, pressed or released this frame; a key still held is not
 *  pressed again until it is let go
 *  @param {string|number} key - A key code like 'Space', or a mouse or gamepad button number
 *  @param {number} [device] - 0 for the keyboard and mouse, gamepad n is device n + 1
 *  @param {boolean} [clearDown] - Clear the held state
 *  @param {boolean} [clearPressed] - Clear the pressed this frame state
 *  @param {boolean} [clearReleased] - Clear the released this frame state
 *  @memberof Input */
function inputClearKey(key, device=0, clearDown=true, clearPressed=true, clearReleased=true)
{
    if (!inputData[device])
        return;
    inputData[device][key] &= ~((clearDown?1:0)|(clearPressed?2:0)|(clearReleased?4:0));
}

// the WASD keys and the arrows they stand in for when inputWASDEmulateDirection is on, and the arrows' aliases
const inputWASDToArrow = {KeyW:'ArrowUp', KeyS:'ArrowDown', KeyA:'ArrowLeft', KeyD:'ArrowRight'};
const inputArrowToWASD = {ArrowUp:'KeyW', ArrowDown:'KeyS', ArrowLeft:'KeyA', ArrowRight:'KeyD'};
const inputKeysHeld = new Set; // the keys physically down, since an arrow's slot is shared with its alias
let inputPinch; // the two fingers pinching and how far apart they were, undefined with no pinch
let inputWasTouching = 0, inputTouchIdentifier; // the touch driving the mouse, cleared with the input so only a new touch presses
// the touches the game saw start, so one that began on a debug panel, which keeps its touchstart, is no game finger
const inputTouchIds = /* @__PURE__ */ new Set;
let inputLastTouchTime = -1e9; // when a touch event last came, the mouse events a browser makes from a tap follow it
// if the last pointer used was a finger, not a mouse, for a touch screen laptop, where both are; a touch device starts
// with it, and the UI goes by it for hover and touch sizes
let inputTouchLast = isTouchDevice;

// is this mouse event one the browser made from a touch, which the touch input already handled: what the browser
// says when it says, as Chrome does, so a real mouse on a touch screen laptop is never taken for one, and otherwise
// one that came within half a second of a touch
function inputIsTouchMouseEvent(e)
{
    const caps = e.sourceCapabilities;
    return caps ? !!caps.firesTouchEvents : performance.now() - inputLastTouchTime < 500;
}

// is a real gamepad being used, a button down or a standard stick pushed, only read to hand over from the touch
// gamepad, a non standard pad's axes may rest at full deflection so they are not trusted here
function inputRealGamepadUsed()
{
    for (const gamepad of inputGetGamepads())
    {
        if (!gamepad) continue;
        for (const button of gamepad.buttons)
            if (button.pressed) return true;
        if (gamepad.mapping === 'standard')
            for (let j = 0; j < 4 && j < gamepad.axes.length; ++j)
                if (abs(gamepad.axes[j]) > .5) return true;
    }
    return false;
}

// let go of every keyboard key, for when something else takes the keyboard, like a text field
function inputClearKeyboard()
{
    const keys = inputData[0];
    for (const key in keys)
        isNaN(+key) && (keys[key] = 0); // mouse buttons are numbers, keys are codes
    inputKeysHeld.clear();
}

/** Clears all input
 *  @memberof Input */
function inputClear() { inputClearDevices(); }

// empty every device but keep which gamepad slots exist, so gamepadConnected still reads true through a clear; a
// disconnect clears its slot in the poll. The clear every frame while the window is unfocused keeps the gamepads'
// buttons when debug builds still read them then, or one held would read up from the second frame
function inputClearDevices(keepGamepads=false)
{
    for (let i = keepGamepads ? 1 : inputData.length; i--;)
        if (!i || inputData[i]) inputData[i] = [];
    inputKeysHeld.clear();
    inputWasTouching = 0;
    inputPinch = undefined;
    // release the touch gamepad, a finger still on it has to lift before it can take a control again
    touchGamepadPointerRole.clear();
    touchGamepadButtons.length = 0;
    touchGamepadButtonsPressed.length = 0;
    touchGamepadSticks.length = 0;
    touchGamepadStickRelease(0), touchGamepadStickRelease(1); // release floating sticks so they re-anchor
    gamepadStickData.length = 0;
    gamepadDpadData.length = 0;
    // gamepadButtonsLast and gamepadAxisCentered describe the pads, not input, so they are kept: a button held
    // through the clear is not newly pressed, and reads up until it is let go, as a key does, and axes stay trusted
}

///////////////////////////////////////////////////////////////////////////////

/** Returns true if device key is down
 *  @param {string|number} key
 *  @param {number} [device] - 0 for the keyboard and mouse, gamepad n is device n + 1
 *  @return {boolean}
 *  @memberof Input */
function keyIsDown(key, device=0)
{
    ASSERT(isStringLike(key), 'keyIsDown: key must be a code like \'KeyA\' or a number', key);
    ASSERT(typeof key !== 'string' || !key || key.length > 1 && key[0] >= 'A' && key[0] <= 'Z',
        "keyIsDown: keys are codes like 'KeyW' or 'Space', with a capital, not characters", key);
    ASSERT(device > 0 || typeof key !== 'number' || key < 5,
        "keyIsDown: keyboard keys are codes like 'KeyA' or 'Space', the numbers 0 to 4 are mouse buttons", key);
    return !!(inputData[device]?.[key] & 1) && !inputCaptureHides(device);
}

/** Returns true if device key was pressed this frame
 *  @param {string|number} key
 *  @param {number} [device] - 0 for the keyboard and mouse, gamepad n is device n + 1
 *  @return {boolean}
 *  @memberof Input */
function keyWasPressed(key, device=0)
{
    ASSERT(isStringLike(key), 'keyWasPressed: key must be a code like \'KeyA\' or a number', key);
    ASSERT(typeof key !== 'string' || !key || key.length > 1 && key[0] >= 'A' && key[0] <= 'Z',
        "keyWasPressed: keys are codes like 'KeyW' or 'Space', with a capital, not characters", key);
    ASSERT(device > 0 || typeof key !== 'number' || key < 5,
        "keyWasPressed: keyboard keys are codes like 'KeyA' or 'Space', the numbers 0 to 4 are mouse buttons", key);
    return !!(inputData[device]?.[key] & 2) && !inputCaptureHides(device);
}

/** Returns true if device key was released this frame
 *  @param {string|number} key
 *  @param {number} [device] - 0 for the keyboard and mouse, gamepad n is device n + 1
 *  @return {boolean}
 *  @memberof Input */
function keyWasReleased(key, device=0)
{
    ASSERT(isStringLike(key), 'keyWasReleased: key must be a code like \'KeyA\' or a number', key);
    ASSERT(typeof key !== 'string' || !key || key.length > 1 && key[0] >= 'A' && key[0] <= 'Z',
        "keyWasReleased: keys are codes like 'KeyW' or 'Space', with a capital, not characters", key);
    ASSERT(device > 0 || typeof key !== 'number' || key < 5,
        "keyWasReleased: keyboard keys are codes like 'KeyA' or 'Space', the numbers 0 to 4 are mouse buttons", key);
    return !!(inputData[device]?.[key] & 4) && !inputCaptureHides(device);
}

/** Returns input vector from arrow keys or WASD if enabled
 *  @param {string} [up]
 *  @param {string} [down]
 *  @param {string} [left]
 *  @param {string} [right]
 *  @return {Vector2}
 *  @memberof Input */
function keyDirection(up='ArrowUp', down='ArrowDown', left='ArrowLeft', right='ArrowRight')
{
    ASSERT(isStringLike(up),    'up key must be a string');
    ASSERT(isStringLike(down),  'down key must be a string');
    ASSERT(isStringLike(left),  'left key must be a string');
    ASSERT(isStringLike(right), 'right key must be a string');
    const k = (key)=> keyIsDown(key) ? 1 : 0;
    return vec2(k(right) - k(left), k(up) - k(down));
}

/** Returns true if mouse button is down
 *  @param {number} button
 *  @return {boolean}
 *  @memberof Input */
function mouseIsDown(button)
{
    ASSERT(isNumber(button), 'mouseIsDown: button is 0 (left), 1 (middle) or 2 (right)', button);
    return keyIsDown(button);
}

/** Returns true if mouse button was pressed
 *  @param {number} button
 *  @return {boolean}
 *  @memberof Input */
function mouseWasPressed(button)
{
    ASSERT(isNumber(button), 'mouseWasPressed: button is 0 (left), 1 (middle) or 2 (right)', button);
    return keyWasPressed(button);
}

/** Returns true if mouse button was released
 *  @param {number} button
 *  @return {boolean}
 *  @memberof Input */
function mouseWasReleased(button)
{
    ASSERT(isNumber(button), 'mouseWasReleased: button is 0 (left), 1 (middle) or 2 (right)', button);
    return keyWasReleased(button);
}

/** Returns true if gamepad button is down
 *  @param {number} button
 *  @param {number} [gamepad]
 *  @return {boolean}
 *  @memberof Input */
function gamepadIsDown(button, gamepad=gamepadPrimary)
{
    ASSERT(isNumber(button), 'button must be a number');
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    return keyIsDown(button, gamepad+1);
}

/** Returns true if gamepad button was pressed
 *  @param {number} button
 *  @param {number} [gamepad]
 *  @return {boolean}
 *  @memberof Input */
function gamepadWasPressed(button, gamepad=gamepadPrimary)
{
    ASSERT(isNumber(button), 'button must be a number');
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    return keyWasPressed(button, gamepad+1);
}

/** Returns true if gamepad button was released
 *  @param {number} button
 *  @param {number} [gamepad]
 *  @return {boolean}
 *  @memberof Input */
function gamepadWasReleased(button, gamepad=gamepadPrimary)
{
    ASSERT(isNumber(button), 'button must be a number');
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    return keyWasReleased(button, gamepad+1);
}

/** Returns gamepad stick value
 *  @param {number} stick
 *  @param {number} [gamepad]
 *  @return {Vector2} - Where the stick points, y up, length 0 to 1 past the dead zone, zero when there is no such stick
 *  @memberof Input */
function gamepadStick(stick, gamepad=gamepadPrimary)
{
    ASSERT(isNumber(stick), 'stick must be a number');
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    return gamepadStickData[gamepad]?.[stick] ?? vec2();
}

/** Returns gamepad dpad value
 *  @param {number} [gamepad]
 *  @return {Vector2}
 *  @memberof Input */
function gamepadDpad(gamepad=gamepadPrimary)
{
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    return gamepadDpadData[gamepad]?.copy() ?? vec2(); // a copy, the poller keeps its own
}

/** Returns true if passed in gamepad is connected
 *  @param {number} [gamepad]
 *  @return {boolean}
 *  @memberof Input */
function gamepadConnected(gamepad=gamepadPrimary)
{
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    return !!inputData[gamepad+1];
}

/** Returns how many control sticks the passed in gamepad has
 *  @param {number} [gamepad]
 *  @return {number}
 *  @memberof Input */
function gamepadStickCount(gamepad=gamepadPrimary)
{
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    return gamepadStickData[gamepad]?.length ?? 0;
}

/** Pulse a gamepad's vibration hardware using the dual-rumble effect if it exists
 *  Strong magnitude is usually the left side motor, weak magnitude is usually the right side motor
 *  @param {number} [gamepad] - gamepad index
 *  @param {number} [duration] - effect duration in ms, browsers limit it and the delay to 5 seconds together
 *  @param {number} [strongMagnitude] - strong (left) motor intensity, 0 to 1
 *  @param {number} [weakMagnitude] - weak (right) motor intensity, 0 to 1
 *  @param {number} [startDelay] - delay in ms before the effect starts
 *  @memberof Input */
function gamepadVibrate(gamepad=gamepadPrimary, duration=200, strongMagnitude=1, weakMagnitude=1, startDelay=0)
{
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    ASSERT(strongMagnitude >= 0 && strongMagnitude <= 1 && weakMagnitude >= 0 && weakMagnitude <= 1,
        'rumble magnitudes must be 0 to 1');
    ASSERT(duration >= 0 && startDelay >= 0 && duration + startDelay <= 5e3,
        'browsers limit a rumble and its delay to 5 seconds');
    if (!vibrateEnable || headlessMode) return;
    const pad = inputGetGamepads()[gamepad];
    // a browser refuses a rumble it can not play by rejecting, which is nothing to report
    pad?.vibrationActuator?.playEffect?.('dual-rumble', {duration, strongMagnitude, weakMagnitude, startDelay})
        ?.catch?.(()=> {});
}

/** Stop vibration on a gamepad
 *  @param {number} [gamepad] - gamepad index
 *  @memberof Input */
function gamepadVibrateStop(gamepad=gamepadPrimary)
{
    ASSERT(isNumber(gamepad), 'gamepad must be a number');
    if (!vibrateEnable || headlessMode) return;
    const pad = inputGetGamepads()[gamepad];
    pad?.vibrationActuator?.reset?.();
}

// the gamepads the browser reports, none when it has no gamepad support or refuses the page them, which it
// does by throwing a SecurityError from the call, as the spec says, for a page not allowed gamepads
function inputGetGamepads()
{
    try { return navigator?.getGamepads?.() || []; }
    catch (e) { return []; }
}

///////////////////////////////////////////////////////////////////////////////

/** Pulse the vibration hardware if it exists
 *  @param {number|Array<number>} [pattern] - single value in ms or vibration interval array
 *  @memberof Input */
function vibrate(pattern=100)
{
    ASSERT(isNumber(pattern) || isArray(pattern), 'pattern must be a number or array');
    vibrateEnable && !headlessMode && navigator?.vibrate?.(pattern);
}

/** Cancel any ongoing vibration
 *  @memberof Input */
function vibrateStop() { vibrate(0); }

///////////////////////////////////////////////////////////////////////////////
// Pointer Lock

/** Request to lock the pointer, for a mouse; a device with only touch refuses it, and a press that came from a
 *  touch does not ask, since a locked pointer stops the touch gamepad taking its fingers
 *  @memberof Input */
function pointerLockRequest()
{
    // a press a finger made, judged by the last pointer used too, so a real mouse's click right after a touch locks
    if (inputTouchLast && performance.now() - inputLastTouchTime < 500)
        return;

    // newer browsers return a promise that rejects when the lock is refused, like just after Esc left it,
    // or on a phone; a touchscreen laptop's mouse can still lock
    try { /** @type {any} */ (mainCanvas.requestPointerLock?.())?.catch?.(()=>{}); }
    catch { }
}

/** Request to unlock the pointer
 *  @memberof Input */
function pointerLockExit()
{
    inputLockExit(); // debug builds: the free camera and the 3D editor tell this from Escape
    document.exitPointerLock?.();
}

/** Check if pointer is locked (true if locked)
 *  @return {boolean}
 *  @memberof Input */
function pointerLockIsActive()
{ return document.pointerLockElement === mainCanvas; }

///////////////////////////////////////////////////////////////////////////////
// Input variables used by engine

// input uses bit field for each key: 1=isDown, 2=wasPressed, 4=wasReleased
// mouse and keyboard stored in device 0, gamepads stored in devices > 0
const inputData = [[]];

// gamepad internal variables
const gamepadStickData = [], gamepadDpadData = [], gamepadHadInput = [];
// per gamepad, each button's raw pressed state from the last poll, kept through inputClear and cleared on
// disconnect, so a button held through a clear is not newly pressed, and reads up until it is let go
const gamepadButtonsLast = [];
const gamepadLettingGo = []; // the pads gone this poll whose held buttons read released, cleared on the next

// let go of a gamepad slot's held buttons this poll, so a game waiting for their release gets it, the slot cleared on
// the next poll with no pad there; one holding nothing clears now
function gamepadSlotLetGo(i)
{
    const held = inputData[i+1];
    if (held && held.some((v)=> v & 1))
    {
        held.forEach((v, k)=> held[k] = v & 1 ? 4 : 0);
        gamepadLettingGo[i] = true;
    }
    else
        inputData[i+1] = gamepadLettingGo[i] = undefined;
}
// per gamepad, how many consecutive frames each axis has rested inside the
// dead zone, used to tell stick axes from axes that rest at full deflection
const gamepadAxisCentered = [];
// how long an axis must rest inside the dead zone before it counts as a stick
const gamepadAxisCenteredFrames = 15;

// touch gamepad internal variables
const touchGamepadTimer = new Timer(undefined, true), touchGamepadButtons = [], touchGamepadSticks = [];
// a real gamepad took over since the last touch, so a touch gamepad always shown stays hidden until touched again
let touchGamepadHandedOver = false;
// buttons pressed since the last poll, so a tap that lifts before the poll still counts
const touchGamepadButtonsPressed = [];
// whether each button was held at the last poll, as the finger has it, not the input data an inputClear may have
// emptied, so a cleared button stays up until it is let go, as a key does
const touchGamepadButtonsLast = [];
// whether the touch gamepad had gamepad 0 at the last poll, so taking it over lets go of the real pads' buttons once
let touchGamepadOwning = false;
// the touch buttons held when a real gamepad took over, released on the pad the game reads once the poll is done
let touchGamepadHeldAtHandover = [];
// floating stick anchors (stage-local CSS pixels) and owning pointer ids, indexed by stick (0=left, 1=right)
const touchGamepadStickAnchors = [], touchGamepadStickPointerId = [], touchGamepadStickStale = [];
// pointerId -> control role ('stick0', 'stick1', 'face<n>', or 'start')
const touchGamepadPointerRole = new Map();
// the fingers that landed in a touch gamepad zone's box but on none of its controls, with passthrough the game's
const touchGamepadGameTouches = /* @__PURE__ */ new Set;
// overlay DOM elements (created lazily on touch devices) and cached SVG shapes
let touchGamepadOverlay, touchGamepadStage, touchGamepadSvg, touchGamepadSvgEls;
let touchGamepadSideZones = [], touchGamepadZoneC;
let touchGamepadNeedRelayout = true, touchGamepadLastLayout;

///////////////////////////////////////////////////////////////////////////////
// Input system functions used by engine

function inputInit()
{
    if (headlessMode) return;

    // add event listeners
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('wheel', onMouseWheel, { passive: false });
    document.addEventListener('contextmenu', onContextMenu);
    addEventListener('blur', onBlur); // the window's, the browser fires blur there and it does not bubble to the document
    // and the page hidden, which a phone switching apps may say without a blur, so no key or finger is held after
    document.addEventListener('visibilitychange', ()=> document.hidden && onBlur());

    // init touch input, its handler checks touchInputEnable itself, so turning it on later works too; always, since a
    // browser may send touches and not say so, as desktop Firefox does on a touch screen, where isTouchDevice is false
    touchInputInit();

    function onKeyDown(e)
    {
        // fix stalled audio requiring user interaction, a keyboard only game has no other gesture
        if (soundEnable && !headlessMode && audioContext && !audioIsRunning())
            audioResume();

        // keys typed into an html text field are the player's typing, not game input;
        // a key already down still releases on keyup, which only lets go of keys that are down
        const typing = isTextInput(e.target) || isTextInput(document.activeElement);
        // a key already held, a keydown the browser did not mark as a repeat, is not pressed again, but with Cmd down
        // it is: a Mac sends no keyup for a key let go while Cmd is held, so each tap of Cmd+Z comes as a keydown alone
        // an event with no code, as an Android soft keyboard sends, is no key, '' reads as none
        if (e.code && !e.repeat && !typing && (!inputKeysHeld.has(e.code) || e.metaKey))
        {
            inputKeysHeld.add(e.code);
            // an arrow its alias already holds down is not pressed again, like its release waits for both; a release
            // earlier this frame is kept, so a quick release and press reads as both
            if (!(inputWASDEmulateDirection && inputKeysHeld.has(inputArrowToWASD[e.code]) && inputData[0][e.code] & 1))
                inputData[0][e.code] = 3 | inputData[0][e.code] & 4;
            // an alias presses its arrow's slot too, unless the arrow itself already holds it down
            const remap = remapKey(e.code);
            if (remap !== e.code && !(inputData[0][remap] & 1))
                inputData[0][remap] = 3 | inputData[0][remap] & 4;
        }

        // try to prevent default browser handling of input
        if (!inputPreventDefault || !e.cancelable || !document.hasFocus()) return;

        // don't break browser shortcuts
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        // don't interfere with user typing into UI fields
        if (typing) return;

        // fix browser setting "Search for text when you start typing"
        const printable = typeof e.key === 'string' && e.key.length === 1;

        // prevent arrow key and other default keys from messing with stuff
        const preventDefaultKeys = 
        [
            'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', // scrolling
            'Space',        // page down scroll
            'Tab',          // focus navigation
            'Backspace',    // browser back
        ];
        if (preventDefaultKeys.includes(e.code) || printable)
            e.preventDefault();
    }
    // true if an event is on an HTML control on the page, which handles it itself
    function isOnControl(e)
    {
        const target = /** @type {HTMLElement} */ (e.target);
        return !!target?.closest?.('input,textarea,select,button,a,label,[contenteditable]');
    }
    function isTextInput(element)
    {
        // a field that takes typing or arrow keys, not an input that is really a button, checkbox or slider,
        // which would otherwise keep every key from the game after it was clicked
        const tag = element?.tagName;
        if (tag === 'INPUT')
            return !['button','checkbox','color','file','image','radio','range','reset','submit'].includes(element.type);
        return !!element?.isContentEditable || tag === 'TEXTAREA' || tag === 'SELECT';
    }
    function onKeyUp(e)
    {
        if (!e.code) return; // no key's code, as an Android soft keyboard sends, '' is no key
        inputKeysHeld.delete(e.code);
        // the key's own slot and the arrow slot an alias shares, each released only once nothing holds it:
        // an arrow held with its alias stays down until both are let go; a slot not down was never pressed as far
        // as the game knows (held since before focus or through a clear), so it is not released either
        // the alias is released whatever the setting is now, emulation turned off while W is held still lets go of
        // the ArrowUp it pressed
        const remap = inputWASDToArrow[e.code] || e.code;
        for (const key of remap === e.code ? [e.code] : [e.code, remap])
            if (!inputKeysHeld.has(key) && !(inputWASDEmulateDirection && inputKeysHeld.has(inputArrowToWASD[key])))
                if (inputData[0][key] & 1)
                    inputData[0][key] = (inputData[0][key]&2) | 4;

        // a Mac sends no keyup for a key let go while Cmd is held, so letting go of Cmd lets go of every key
        if (e.key === 'Meta')
            for (const code of [...inputKeysHeld])
                onKeyUp({code});
    }
    function remapKey(k)
    {
        // handle remapping wasd keys to directions
        return inputWASDEmulateDirection && inputWASDToArrow[k] || k;
    }
    function onMouseDown(e)
    {
        // a mouse on a touchscreen laptop works, only the mouse events a tap makes are left to the touch input
        const fromTouch = inputIsTouchMouseEvent(e);
        if (touchInputEnable && fromTouch) return;
        fromTouch || (inputTouchLast = false); // a tap's mouse event, with touch input off, is still a finger

        // fix stalled audio requiring user interaction
        if (soundEnable && !headlessMode && audioContext && !audioIsRunning())
            audioResume();

        // a press in the bars around a letterboxed canvas is not one on its edge; a drag out of it still moves; under
        // pointer lock the mouse stays where the lock began, which may be in a bar, and every click is the game's
        if (!pointerLockIsActive() && !inCanvas(e.x, e.y))
            return;
        inputData[0][e.button] = 3 | inputData[0][e.button] & 4; // a release earlier this frame is kept

        const mousePosScreenLast = mousePosScreen;
        mousePosScreen = mouseEventToScreen(vec2(e.x,e.y));
        mouseDeltaScreen = mouseDeltaScreen.add(mousePosScreen.subtract(mousePosScreenLast));

        // a click on an HTML form control on the page is left to it, so it can take focus, place the caret or drag
        if (inputPreventDefault && e.cancelable && document.hasFocus() && !isOnControl(e))
        {
            // this keeps focus where it is, so a click outside a text field lets it go, or it keeps the keys
            const active = /** @type {HTMLElement} */ (document.activeElement);
            isTextInput(active) && !active.contains(/** @type {Node} */ (e.target)) && active.blur();
            e.preventDefault();
        }
    }
    function onMouseUp(e)
    {
        // released only if it was pressed, like a key or a touch, so a release the browser made from a tap, which
        // the touch let go already, does nothing, and a real mouse's is never lost to a touch just before it
        if (inputData[0][e.button] & 1)
            inputData[0][e.button] = (inputData[0][e.button]&2) | 4;

        // the mouse's back and forward buttons would leave the page, like Backspace would
        if (inputPreventDefault && e.cancelable && (e.button === 3 || e.button === 4))
            e.preventDefault();
    }
    function onMouseMove(e)
    {
        mouseInWindow = true;
        inputIsTouchMouseEvent(e) || (inputTouchLast = false);
        const mousePosScreenLast = mousePosScreen;
        mousePosScreen = mouseEventToScreen(vec2(e.x,e.y));

        // when pointer is locked use movementX/Y for delta, css pixels scaled to canvas units the way
        // mouseEventToScreen maps positions, so the delta matches the unlocked one with canvasFixedSize
        let movement;
        if (pointerLockIsActive())
        {
            const rect = mainCanvas.getBoundingClientRect();
            movement = vec2(e.movementX * mainCanvasSize.x / rect.width, e.movementY * mainCanvasSize.y / rect.height);
        }
        else
            movement = mousePosScreen.subtract(mousePosScreenLast);
        mouseDeltaScreen = mouseDeltaScreen.add(movement);
    }
    function onMouseLeave() { mouseInWindow = false; } // mouse moved off window
    function onMouseWheel(e)
    {
        // accumulate so multiple wheel events in one frame are not lost
        // a text area, list or field on the page scrolls itself, and the game does not take that wheel
        const target = /** @type {HTMLElement} */ (e.target);
        if (target?.closest?.('input,textarea,select,[contenteditable]'))
            return;
        // a page without focus, an iframe before its first click, lets the wheel scroll the page around it, and
        // the game reads none of it, as it reads no keys or buttons then
        if (!document.hasFocus())
            return;
        if (e.ctrlKey)
        {
            // a trackpad pinch, or Ctrl with the wheel: the game's pinch while touchPinchWheel is on, as two fingers
            // on a screen are, by how far it moved, 1 for every 50 pixels; off, it is the browser's zoom
            if (!touchPinchWheel) return;
            // a notch of a mouse wheel held with Ctrl is one, as a plain notch is: in lines or pages it is a wheel,
            // since a trackpad sends pixels, and in pixels at most one
            const delta = e.deltaMode ? sign(e.deltaY) : clamp(e.deltaY / 50, -1, 1);
            touchPinch += delta, mouseWheel += delta, inputWheelPinch += delta;
        }
        else
            mouseWheel += sign(e.deltaY);
        if (inputPreventDefault && e.cancelable && document.hasFocus())
            e.preventDefault(); // prevent page scrolling
    }
    function onContextMenu(e)
    {
        // prevent right click menu, but a text field keeps its copy and paste menu and a link its open in new tab
        const target = /** @type {HTMLElement} */ (e.target);
        if (inputPreventDefault && !isTextInput(target) && !target?.closest?.('a[href]'))
            e.preventDefault();
    }
    function onBlur()
    {
        // inputClear also releases any held virtual gamepad controls so they don't stick
        inputClear();
    }

    // enable touch input mouse passthrough
    function touchInputInit()
    {
        // add non passive touch event listeners
        document.addEventListener('touchstart', (e)=> handleTouch(e), { passive: false });
        document.addEventListener('touchmove',  (e)=> handleTouch(e), { passive: false });
        document.addEventListener('touchend',   (e)=> handleTouch(e), { passive: false });
        document.addEventListener('touchcancel', (e)=> handleTouch(e), { passive: false }); // the browser ended it

        // handle all touch events the same way
        function handleTouch(e)
        {
            // fix stalled audio requiring user interaction, with touch input off too since the page's sound needs it
            if (soundEnable && !headlessMode && audioContext && !audioIsRunning())
                audioResume();
            // a touch anywhere is the player back on the screen, so a touch gamepad always shown shows again
            e.type === 'touchstart' && (touchGamepadHandedOver = false);
            // the game's fingers are the ones it saw start; an end of one it never saw, a tap on a panel's canvas, is
            // left alone, not cancelled, so the panel gets its click
            const changed = [...e.changedTouches], ending = e.type === 'touchend' || e.type === 'touchcancel';
            e.type === 'touchstart' && changed.forEach((t)=> inputTouchIds.add(t.identifier));
            const known = changed.some((t)=> inputTouchIds.has(t.identifier));
            // a finger no longer on the screen is gone, the ones this event lifts and any lifted unseen
            const down = new Set([...e.touches].map((t)=> t.identifier));
            for (const id of [...inputTouchIds])
                down.has(id) || inputTouchIds.delete(id);
            for (const id of [...touchGamepadGameTouches])
                down.has(id) || touchGamepadGameTouches.delete(id);
            if (ending && !known) return true;

            // the touch gamepad hides under an open level editor, and touch is the editor's mouse then, as it is the
            // game's where the browser does not report touch and no gamepad is shown
            const gamepadOwns = touchGamepadEnable && isTouchDevice && !touchGamepadPassthrough && !levelEditor.isOpen;
            // a finger, whoever takes it, and when, so the mouse events a browser makes from a tap are known for
            // what they are with touch input off too, as Firefox and Safari say nothing of where they came from
            inputTouchLast = true;
            inputLastTouchTime = performance.now();
            if (!touchInputEnable || gamepadOwns)
            {
                // off, or the touch gamepad owns touch: turned so mid touch, the finger that drove the mouse lets
                // go of it, and the next touch to drive it presses
                if (inputWasTouching && (inputData[0][0] & 1))
                    inputData[0][0] = inputData[0][0] & 2 | 4;
                inputWasTouching = 0;
                inputPinch = undefined; // a pinch made meanwhile is not the game's when it gets touch back
                if (!touchInputEnable) return;
            }

            // when the touch gamepad is enabled it owns touch input: suppress the
            // touch->mouse passthrough entirely unless touchGamepadPassthrough is set
            // (its own zones drive gameplay via pointer events)
            if (!gamepadOwns)
            {
                // touches that landed on a control of the virtual gamepad are owned by the gamepad
                // (handled by its own pointer listeners) and must not drive the game mouse; one in a
                // zone's box but on none of its controls is the game's, decided as it lands
                const inZone = (t)=>
                    touchGamepadSideZones.includes(t.target) || t.target === touchGamepadZoneC;
                if (e.type === 'touchstart') // each landing decided again, an id a lost touchend left forgotten
                    for (const t of changed)
                        inZone(t) && !touchGamepadTakes(t) ? touchGamepadGameTouches.add(t.identifier) :
                            touchGamepadGameTouches.delete(t.identifier);
                const isGamepadTouch = (t)=> inZone(t) && !touchGamepadGameTouches.has(t.identifier);
                const gameTouches = [];
                for (const t of e.touches)
                    if (!isGamepadTouch(t) && inputTouchIds.has(t.identifier)) gameTouches.push(t);

                // check if touching and pass to mouse events
                const touching = gameTouches.length;
                const button = 0; // all touches are left mouse button
                if (touching)
                {
                    // only a game finger coming down presses, not one held through a clear, and it drives the mouse
                    const pressTouch = !inputWasTouching && e.type == 'touchstart' &&
                        [...e.changedTouches].find(t=> !isGamepadTouch(t));
                    const touch = pressTouch || gameTouches[0];
                    let pos = vec2(touch.clientX, touch.clientY);

                    // two fingers pinch: how far they moved together or apart is the touch screen's wheel, a
                    // click for every 50 pixels, and the mouse is between them, the place to zoom about; with
                    // touchPinchWheel off the pinch is only measured, and the first finger is the mouse as ever
                    const pinching = touching > 1 && touchPinchWheel;
                    if (touching > 1)
                    {
                        const [a, b] = gameTouches, key = a.identifier + ' ' + b.identifier;
                        const distance = hypot(a.clientX - b.clientX, a.clientY - b.clientY);
                        const going = inputPinch && inputPinch.key === key;
                        if (going)
                        {
                            const delta = (inputPinch.distance - distance) / 50;
                            touchPinch += delta;
                            if (touchPinchWheel)
                                mouseWheel += delta;
                        }
                        inputPinch = {key, distance}; // other fingers start it over, with no jump
                        // between the fingers from the pinch's next event on, so the press its second finger lets
                        // go of is let go where the first finger was, and a piece dragged drops there
                        if (pinching && going)
                            pos = vec2((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
                    }
                    else
                        inputPinch = undefined;

                    // set event pos and pass it along
                    const mousePosScreenLast = mousePosScreen;
                    mousePosScreen = mouseEventToScreen(pos);
                    // a finger that drives the mouse puts it on the page, though the mouse left it, so a tap reaches
                    // the UI; one the touch gamepad takes, its zones with passthrough on too, moves no mouse
                    mouseInWindow = true;
                    if (pinching)
                    {
                        // a pinch is not a press or a drag, the finger that pressed lets go
                        if (inputData[0][button] & 1)
                            inputData[0][button] = inputData[0][button] & 2 | 4, inputPinchReleased = true;
                    }
                    else if (inputWasTouching && touch.identifier === inputTouchIdentifier)
                        mouseDeltaScreen = mouseDeltaScreen.add(mousePosScreen.subtract(mousePosScreenLast));
                    else if (pressTouch && inCanvas(pressTouch.clientX, pressTouch.clientY))
                        inputData[0][button] = 3 | inputData[0][button] & 4; // a tap in the bars is not a press
                    // the finger left after a pinch moves the mouse from where it is, with no jump and no press
                    inputTouchIdentifier = pinching ? undefined : touch.identifier;
                }
                else
                {
                    inputPinch = undefined;
                    if (inputWasTouching && (inputData[0][button] & 1))
                        inputData[0][button] = inputData[0][button] & 2 | 4; // released only if it was pressed
                }

                // set was touching
                inputWasTouching = touching;
            }

            // prevent default handling like copy, magnifier lens, and scrolling, but a tap on an HTML control is
            // left to it, cancelling a touch would also take away a button's click or a slider's drag
            if (inputPreventDefault && e.cancelable && document.hasFocus() && !isOnControl(e))
            {
                // like a mouse click, a tap outside a focused text field lets it go, the cancel keeps focus where it is
                const active = /** @type {HTMLElement} */ (document.activeElement);
                e.type == 'touchstart' && isTextInput(active) && !active.contains(/** @type {Node} */ (e.target)) && active.blur();
                e.preventDefault();
            }

            // must return true so the document will get focus
            return true;
        }

    }

    // is a point of the window on the canvas
    function inCanvas(x, y)
    {
        const rect = mainCanvas.getBoundingClientRect();
        return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    }
}

// convert a point of the window, a mouse or touch event's, to screen space
function mouseEventToScreen(mousePos, clamped=true)
{
    // kept on the canvas, or past it for a place that is not the mouse's, as a touch gamepad button in a letterbox bar
    const rect = mainCanvas.getBoundingClientRect(), along = (v, a, b)=> clamped ? percent(v, a, b) : (v - a) / (b - a);
    const px = along(mousePos.x, rect.left, rect.right);
    const py = along(mousePos.y, rect.top, rect.bottom);
    const pos = vec2(px*mainCanvasSize.x, py*mainCanvasSize.y);
    // bent once, as it comes in, but not while a level editor is open, which draws over the bent picture flat
    const bent = mouseScreenTransform && !levelEditor.isOpen ? mouseScreenTransform(pos) : pos;
    // then in pixels as the draws take them, a pixel's index, which they draw at its middle, half a pixel on, so
    // mousePos is under the pointer, a canvas pixel being many css pixels with canvasFixedSize scaled up
    return vec2(bent.x - .5, bent.y - .5);
}

function inputUpdate()
{
    inputCaptureMouse(); // debug builds: the free camera or the 3D editor may have the mouse
    if (headlessMode) return;

    // clear input when lost focus (prevent stuck keys), but not a finger's, a page in a frame may get none from a touch
    if (!(touchInputEnable && (isTouchDevice || inputTouchLast)) && !document.hasFocus())
        inputClearDevices(debug && gamepadsEnable);

    // update mouse world space position and delta
    mousePos = screenToWorld(mousePosScreen);
    mouseDelta = screenToWorldDelta(mouseDeltaScreen);

    // build the touch gamepad overlay lazily once enabled on a touch device
    touchGamepadInit();

    // update gamepads if enabled
    gamepadsUpdate();

    // update most recently used input device
    updateLastInputDevice();

    function updateLastInputDevice()
    {
        // mouse: any button held or moved
        const mouseActive = mouseIsDown(0) || mouseIsDown(1) || mouseIsDown(2) || mouseDeltaScreen.length() > inputMouseMoveThreshold;

        // gamepad: any button held or stick moved
        let gamepadActive = false;
        for (let s = gamepadStickCount(); s-- && !gamepadActive;)
            gamepadActive = gamepadStick(s).lengthSquared() > .2;
        for (let b = 17; b-- && !gamepadActive;)
            gamepadActive = gamepadIsDown(b);

        // keyboard: any non-mouse key down
        let keyboardActive = false;
        for (const k in inputData[0])
            if (isNaN(+k) && keyIsDown(k)) // as the game reads it, so not while the input is captured
            {
                keyboardActive = true;
                break;
            }

        // update the last input
        if (gamepadActive)
            lastInputDevice = 'gamepad';
        else if (mouseActive)
            lastInputDevice = 'mouse';
        else if (keyboardActive)
            lastInputDevice = 'keyboard';

        // set flag if gamepad is last device
        isUsingGamepad = lastInputDevice === 'gamepad';
    }

    // gamepads are updated by engine every frame automatically
    function gamepadsUpdate()
    {
        const deadZoneMin=.3, deadZoneMax=.8;
        // a round dead zone: how far the stick is pushed, from its edge to full, in the direction it points, so a
        // diagonal reads as soon as a straight push does and the direction is not pulled toward the axes; y up
        const applyDeadZones = (v)=>
        {
            const length = v.length();
            return length > deadZoneMin ? vec2(v.x, -v.y).scale(percent(length, deadZoneMin, deadZoneMax) / length) :
                vec2();
        };

        // the touch gamepad owns gamepad 0 once touched, or from the start with a display time of 0, until a real
        // gamepad is used: that one takes over and the touch gamepad hides until the screen is touched again
        if (touchGamepadEnable && isTouchDevice && !touchGamepadDisplayTime && !touchGamepadHandedOver &&
            !touchGamepadTimer.isSet())
            touchGamepadTimer.set();
        if (touchGamepadEnable && isTouchDevice && touchGamepadTimer.isSet() && gamepadsEnable && inputRealGamepadUsed())
        {
            // the real gamepad takes over: the fingers on the touch gamepad let go of it, and a button they held
            // is released by the real gamepad's poll below, as one it saw held
            touchGamepadTimer.unset(), touchGamepadHandedOver = true, touchGamepadOwning = false;
            touchGamepadPointerRole.clear();
            touchGamepadButtons.length = touchGamepadButtonsPressed.length = touchGamepadSticks.length = 0;
            touchGamepadStickRelease(0), touchGamepadStickRelease(1);
            touchGamepadHeldAtHandover = touchGamepadButtonsLast.flatMap((held, i)=> held ? [i] : []);
            touchGamepadButtonsLast.length = 0;
        }
        if (touchGamepadEnable && isTouchDevice && touchGamepadTimer.isSet())
        {
            // taking over from the real gamepads, whichever slots they are in: their held buttons are let go, as
            // they are not read while the touch gamepad has it; gamepad 0's are its own, read below
            if (!touchGamepadOwning)
            {
                touchGamepadOwning = true;
                gamepadLettingGo[0] = undefined; // a let-go of slot 0 from when it was off is over, the slot is its own
                for (let k = 2; k < inputData.length; ++k)
                for (const j in inputData[k] ?? [])
                    inputData[k][j] = inputData[k][j] & 1 ? 4 : 0;
                // and their sticks and dpads centered, as nothing reads them meanwhile, with new vectors, as the
                // polls make, so one the game kept from an earlier frame keeps its value
                for (let k = 1; k < gamepadStickData.length; ++k)
                    gamepadStickData[k] &&= gamepadStickData[k].map(()=> vec2());
                for (let k = 1; k < gamepadDpadData.length; ++k)
                    gamepadDpadData[k] &&= vec2();
                gamepadButtonsLast.length = 0;
            }

            // read virtual analog stick
            gamepadPrimary = 0; // touch gamepad uses index 0
            const sticks = gamepadStickData[0] ?? (gamepadStickData[0] = []);
            const dpad = gamepadDpadData[0] ?? (gamepadDpadData[0] = vec2());
            sticks.length = 0; // only report sticks that are enabled
            dpad.set();
            // read each side's directional stick (analog, or quantized to an 8 way dpad)
            for (let side = 0; side < 2; side++)
            {
                if (!touchGamepadSideStick(side)) continue;
                const out = touchGamepadStickOut(side);
                sticks[out] = vec2();
                const touchStick = touchGamepadSticks[side] ?? vec2();
                if (touchGamepadAnalog)
                    sticks[out] = applyDeadZones(touchStick);
                else if (touchStick.lengthSquared() > .3)
                {
                    // snapped to the nearest of 8 directions by its angle, so a diagonal reads at the same
                    // push as a straight one, where each axis rounded alone needed a longer push
                    const a = round(atan2(touchStick.y, touchStick.x) / (PI/4)) * PI/4;
                    const x = round(cos(a)), y = round(sin(a));
                    sticks[out] = vec2(x, -y).clampLength(); // clamp to circle
                    if (!out) dpad.set(x, -y); // the primary (stick 0) also drives the dpad vector
                }
            }

            // read virtual gamepad buttons
            // a press latched since the last poll counts even when the finger already lifted,
            // then it reads pressed and released at once, like a quick key tap
            // every button the real gamepad left is read too, so one held as touch took over is let go
            const data = inputData[1] ?? (inputData[1] = []);
            for (let i=max(12, data.length); i--;)
            {
                // the first poll after taking over goes by what the data holds, the real gamepad's buttons
                const wasHeld = touchGamepadButtonsLast[i] ?? !!(data[i] & 1);
                const isDown = !!touchGamepadButtons[i], tapped = !!touchGamepadButtonsPressed[i];
                touchGamepadButtonsLast[i] = isDown;
                // one held that inputClearKey or inputClear let go stays up until it is let go, and only one
                // that read down is released
                data[i] = isDown ? tapped || !wasHeld ? 3 : data[i] & 1 : tapped ? 6 : wasHeld && data[i] & 1 ? 4 : 0;

                // haptic tap when a face button or start button is first pressed
                // skip stick touches (10, 11) so movement doesn't buzz
                if (touchGamepadVibration && (data[i] & 2) &&
                    (i === 9 || touchGamepadIsFaceButton(i)))
                    vibrate(touchGamepadVibration);
            }
            touchGamepadButtonsPressed.length = 0;
            gamepadButtonsLast[0] = undefined; // a real gamepad 0 starts fresh when it takes over again

            // real gamepads are not read while the touch gamepad is in use
            return;
        }
        if (touchGamepadOwning)
        {
            // the touch gamepad was turned off since the last poll, from a page's own button: slot 0 is the real
            // pads' again from this poll, so what a real pad 0 holds is read, not let go when the overlay hides
            touchGamepadOwning = false;
            gamepadSlotLetGo(0); // what the touch gamepad held is let go, read by the game this frame
            gamepadLettingGo[0] && (gamepadLettingGo[0] = 1); // made in this poll, kept through the pad loop below
            gamepadStickData[0] = gamepadDpadData[0] = undefined;
            touchGamepadButtonsLast.length = 0; // turned on again, it takes over from the real pads afresh
        }

        // only poll gamepads when focused or in debug mode;
        // what the last poll saw is forgotten meanwhile, a button let go while away is not released on return
        if (gamepadsEnable && !debug && !document.hasFocus())
            return void (gamepadButtonsLast.length = 0);

        // poll gamepads; every slot is visited and a slot with no gamepad is cleared, so a refused or
        // vanished gamepad does not leave its buttons held, even past the end of a shorter array
        // like the one Firefox returns after the highest numbered gamepad disconnects
        const maxGamepads = 8;
        const gamepads = gamepadsEnable ? inputGetGamepads() : []; // disabled lets go of them like unplugged
        const primaryBefore = gamepadPrimary, hadInputBefore = [...gamepadHadInput];
        for (let i=0; i<maxGamepads; ++i)
        {
            // get or create gamepad data
            const gamepad = gamepads[i];
            if (!gamepad)
            {
                // a pad gone with buttons held, unplugged or gamepads turned off, lets them go this poll, so a
                // release a game waits for comes, and its slot clears on the next
                gamepadLettingGo[i] === 1 ? gamepadLettingGo[i] = true : // let go this poll, cleared on the next
                gamepadLettingGo[i] ? inputData[i+1] = gamepadLettingGo[i] = undefined : gamepadSlotLetGo(i);
                gamepadStickData[i] = undefined;
                gamepadDpadData[i] = undefined;
                gamepadHadInput[i] = undefined;
                gamepadAxisCentered[i] = undefined;
                gamepadButtonsLast[i] = undefined;
                continue;
            }

            // what the touch gamepad let go of this poll stays released for the game, a real pad 0 not holding it
            const letGo = gamepadLettingGo[i] === 1 && inputData[i+1]?.slice();
            gamepadLettingGo[i] = undefined; // here again, a blip, so its next loss lets its buttons go too
            const data = inputData[i+1] ?? (inputData[i+1] = []);
            const buttonsLast = gamepadButtonsLast[i] ?? (gamepadButtonsLast[i] = []);
            const sticks = gamepadStickData[i] ?? (gamepadStickData[i] = []);
            const dpad = gamepadDpadData[i] ?? (gamepadDpadData[i] = vec2());

            // read analog sticks
            // gamepads without standard mapping (steering wheels, flight sticks)
            // can report axes that rest at full deflection instead of center,
            // which would otherwise read as a stick held down forever, so only
            // trust an axis once it has rested inside the dead zone for a moment
            const isStandard = gamepad.mapping === 'standard';
            const centered = gamepadAxisCentered[i] ?? (gamepadAxisCentered[i] = []);
            const readAxis = (j)=>
            {
                const v = isFinite(gamepad.axes[j]) ? gamepad.axes[j] : 0; // a broken axis reads as centered
                if (isStandard && j < 4)
                    return v; // spec guarantees axes 0-3 are the two sticks
                if (!gamepadAxisFilterEnable)
                    return v;

                // once an axis has proven it rests at center it stays trusted,
                // otherwise moving it would immediately disqualify it again
                const frames = centered[j] | 0;
                if (frames > gamepadAxisCenteredFrames)
                    return v;
                centered[j] = abs(v) < deadZoneMin ? frames + 1 : 0;
                return 0;
            };
            for (let j = 0; j < gamepad.axes.length-1; j+=2)
                sticks[j>>1] = applyDeadZones(vec2(readAxis(j), readAxis(j+1)));

            // read buttons; a stick pushed past halfway counts as input too, after the dead zone and the
            // axis filter, so a controller can become the primary one by moving and a noisy axis cannot
            let hadInput = sticks.some(stick=> stick.lengthSquared() > .25);
            for (let j = gamepad.buttons.length; j--;)
            {
                // compare with the raw state of the last poll, not the input data an inputClear may have emptied
                const button = gamepad.buttons[j];
                const wasDown = buttonsLast[j];
                buttonsLast[j] = button.pressed;
                // one held that inputClearKey or inputClear let go stays up until it is let go, as a key does
                // and only one that read down is released, so the clear gives no release the game never saw pressed
                data[j] = button.pressed ? wasDown ? data[j] & 1 : 3 : wasDown && data[j] & 1 ? 4 : 0;

                // check for any input on this gamepad, analog must be full press
                if (button.pressed && (!button.value || button.value > .9))
                    hadInput = true;
            }

            letGo && letGo.forEach((v, j)=> v === 4 && !(data[j] & 1) && (data[j] = 4));
            // a different gamepad in the same slot with fewer buttons or sticks holds none of the last one's
            data.length = buttonsLast.length = gamepad.buttons.length;
            sticks.length = gamepad.axes.length >> 1;
            
            // set new primary gamepad if current is not connected
            if (hadInput)
            {
                gamepadHadInput[i] = true;
                if (!gamepadHadInput[gamepadPrimary])
                    gamepadPrimary = i;
            }

            if (gamepad.mapping === 'standard')
            {
                // get dpad buttons (standard mapping)
                dpad.set(
                    (gamepadIsDown(15,i)&&1) - (gamepadIsDown(14,i)&&1),
                    (gamepadIsDown(12,i)&&1) - (gamepadIsDown(13,i)&&1));
            }

            // copy dpad to left analog stick when pressed; a gamepad with no sticks has that one, at rest when not
            if (gamepadDirectionEmulateStick && (dpad.x || dpad.y))
                sticks[0] = dpad.clampLength();
            else if (gamepadDirectionEmulateStick && !sticks.length)
                sticks[0] = vec2();
        }

        // a primary pad lost as another took over in the same poll lets its held buttons go on the one the game
        // reads now, as the touch gamepad's are, unless that pad was in use already, another player's
        if (gamepadPrimary !== primaryBefore && gamepadLettingGo[primaryBefore] && !hadInputBefore[gamepadPrimary])
            inputData[primaryBefore + 1].forEach((v, k)=> v === 4 && touchGamepadHeldAtHandover.push(k));

        // the touch buttons held when a real gamepad took over are released on the pad the game reads now, which
        // may be in another slot or have fewer buttons, unless that pad holds the button itself
        const primary = inputData[gamepadPrimary + 1];
        for (const i of primary ? touchGamepadHeldAtHandover : [])
            primary[i] & 1 || (primary[i] = 4);
        touchGamepadHeldAtHandover = [];

        // disable touch gamepad if using real gamepad
        touchGamepadEnable && isUsingGamepad && touchGamepadTimer.unset();
    }
}

function inputUpdatePost()
{
    if (headlessMode) return;

    // clear input to prepare for next frame
    for (const deviceInputData of inputData)
    for (const i in deviceInputData)
        deviceInputData[i] &= 1;
    mouseWheel = touchPinch = inputWheelPinch = 0;
    inputPinchReleased = false;
    mouseDelta = vec2();
    mouseDeltaScreen = vec2();
}

function inputRender()
{
    touchGamepadRender();
}

///////////////////////////////////////////////////////////////////////////////
// Touch gamepad - full-viewport HTML/SVG overlay driven by Pointer Events

const touchGamepadSvgNS = 'http://www.w3.org/2000/svg';

// build the overlay DOM once; no-op if already built, disabled, headless, or non-touch
function touchGamepadInit()
{
    if (touchGamepadOverlay || !touchGamepadEnable || !isTouchDevice || headlessMode ||
        !document.body) // body may not exist yet; retry on a later frame
        return;

    // full-viewport overlay; only the input zones receive pointer events. The
    // env() padding insets the stage out of notches / home indicators natively.
    const overlay = touchGamepadOverlay = document.createElement('div');
    overlay.style.cssText =
        'position:fixed;inset:0;z-index:50;pointer-events:none;opacity:0;' +
        'touch-action:none;user-select:none;-webkit-user-select:none;' +
        '-webkit-touch-callout:none;transition:opacity .2s;box-sizing:border-box;' +
        'padding:env(safe-area-inset-top) env(safe-area-inset-right) ' +
        'env(safe-area-inset-bottom) env(safe-area-inset-left)';

    // stage fills the padded (safe-area) content box; all controls live inside it
    const stage = touchGamepadStage = document.createElement('div');
    stage.style.cssText = 'position:relative;width:100%;height:100%;pointer-events:none';
    overlay.appendChild(stage);

    // svg draws every visual and never blocks input
    const svg = touchGamepadSvg = document.createElementNS(touchGamepadSvgNS, 'svg');
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;' +
        'pointer-events:none;overflow:visible;fill:none;stroke:#fff;stroke-width:3';
    stage.appendChild(svg);

    // invisible input zones (left stick, right buttons/stick, center start)
    const makeZone = ()=>
    {
        const z = document.createElement('div');
        z.style.cssText = 'position:absolute;pointer-events:auto;touch-action:none';
        z.addEventListener('pointerdown', e=> touchGamepadPointerDown(e, z));
        z.addEventListener('pointermove', e=> touchGamepadPointerMove(e));
        z.addEventListener('pointerup', e=> touchGamepadPointerUp(e));
        z.addEventListener('pointercancel', e=> touchGamepadPointerUp(e));
        stage.appendChild(z);
        return z;
    };
    touchGamepadSideZones[0] = makeZone(); // left
    touchGamepadSideZones[1] = makeZone(); // right
    touchGamepadZoneC = makeZone(); // center/start, appended last so it sits above the sides

    // a resize lays the zones out again, and a floating stick no finger holds goes back to its side's place, as its
    // last place is in the old stage's pixels, off a rotated one
    addEventListener('resize', ()=>
    {
        touchGamepadNeedRelayout = true;
        touchGamepadStickAnchors.forEach((a, side)=> touchGamepadStickPointerId[side] === undefined ?
            touchGamepadStickAnchors[side] = undefined : touchGamepadStickStale[side] = 1); // held: forgot on release
    });
    document.body.appendChild(overlay);
    touchGamepadNeedRelayout = true;
}

// stage-local size in CSS pixels (excludes safe-area insets)
function touchGamepadStageRect() { return touchGamepadStage.getBoundingClientRect(); }

// per-side touch gamepad config (side 0 = left, 1 = right) - the left and right
// sides behave identically, differing only in position and gamepad button indices
function touchGamepadSideStick(side)
{ return side ? touchGamepadRightStick : touchGamepadLeftStick; }
function touchGamepadSideButtonCount(side)
{ return side ? touchGamepadButtonCount : touchGamepadLeftButtonCount; }
// gamepad button index a side's buttons start at (right 0-3, left 4-7)
function touchGamepadSideButtonBase(side)
{ return side ? 0 : 4; }
// output stick index for a side: the right stick uses stick 0 when there is no left stick
function touchGamepadStickOut(side)
{ return side && touchGamepadLeftStick ? 1 : 0; }
// the button a stick's touch presses, 10 for stick 0 and 11 for stick 1, following the output index
function touchGamepadStickButton(side) { return touchGamepadStickOut(side) ? 11 : 10; }
// a face button's place around the cluster to its gamepad index, 2 and 3 swap to match the gamepad layout
function touchGamepadFaceIndex(b) { return b === 3 ? 2 : b === 2 ? 3 : b; }
// true if the side has any control (a stick or at least one button)
function touchGamepadSideHasControl(side)
{ return touchGamepadSideStick(side) || touchGamepadSideButtonCount(side) > 0; }

// true if gamepad button index i is an active touch gamepad face/single button
function touchGamepadIsFaceButton(i)
{
    for (let side = 0; side < 2; side++)
    {
        const base = touchGamepadSideButtonBase(side);
        if (!touchGamepadSideStick(side) &&
            i >= base && i < base + touchGamepadSideButtonCount(side))
            return true;
    }
    return false;
}

// center of a side's controls in stage-local CSS pixels (stick rest / button cluster)
// returns the floating stick anchor when that side is an active floating stick
function touchGamepadSideCenter(side, W, H)
{
    if (touchGamepadFloating && touchGamepadSideStick(side) && touchGamepadStickAnchors[side])
        return touchGamepadStickAnchors[side];
    let y = H - touchGamepadSize;
    const count = touchGamepadSideButtonCount(side);
    if (!touchGamepadSideStick(side) && (count === 2 || count === 3))
        y -= touchGamepadSize/4; // nudge a 2/3 button cluster up a bit
    return vec2(side ? W - touchGamepadSize : touchGamepadSize, y);
}

// position the input zones for the current mode and rebuild the SVG visuals
function touchGamepadRelayout()
{
    if (!touchGamepadOverlay) return;
    const r = touchGamepadStageRect();
    const W = r.width, H = r.height, S = touchGamepadSize;
    const setZone = (z, css)=> z.style.cssText =
        'position:absolute;pointer-events:auto;touch-action:none;' + css;

    if (paused)
    {
        // the gamepad is hidden while paused, so its side zones must not capture
        // touches - otherwise they silently steal taps from menus and dialogs
        for (const zone of touchGamepadSideZones) zone.style.display = 'none';
        if (touchGamepadCenterButtonSize)
        {
            // any touch presses start, or with passthrough only one on the start button, so the game's paused
            // menu gets the rest
            const c = touchGamepadCenterButtonSize;
            setZone(touchGamepadZoneC, touchGamepadPassthrough ?
                `left:50%;top:50%;width:${2*c}px;height:${2*c}px;transform:translate(-50%,-50%)` : 'inset:0');
            touchGamepadZoneC.style.display = '';
        }
        else
            touchGamepadZoneC.style.display = 'none';
    }
    else
    {
        // position each side zone (left/right differ only by which edge they hug)
        for (let side = 0; side < 2; side++)
        {
            const zone = touchGamepadSideZones[side], edge = side ? 'right' : 'left';
            if (touchGamepadFloating && touchGamepadSideStick(side))
            {
                // bottom 60% grabs the stick; the top 40% passes through. A side with no
                // control on the other side uses the full width (matching the hit-test)
                const width = touchGamepadSideHasControl(side ? 0 : 1) ? '50%' : '100%';
                setZone(zone, `${edge}:0;bottom:0;width:${width};height:60%`);
            }
            else // fixed, and face buttons which never float: a compact box hugging the corner control
                setZone(zone, `${edge}:0;bottom:0;width:${3*S}px;height:${3*S}px`);
            // after the zone's place, which sets its whole style, so a side with no control takes no touch
            zone.style.display = touchGamepadSideHasControl(side) ? '' : 'none';
        }
        const c = touchGamepadCenterButtonSize;
        setZone(touchGamepadZoneC,
            `left:50%;top:50%;width:${2*c}px;height:${2*c}px;transform:translate(-50%,-50%)`);
        touchGamepadZoneC.style.display = c ? '' : 'none';
    }

    touchGamepadBuildSvg(W, H);
    touchGamepadNeedRelayout = false;
}

// (re)build the SVG shapes for the current layout; dynamic bits update per-frame
function touchGamepadBuildSvg(W, H)
{
    const svg = touchGamepadSvg;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const els = touchGamepadSvgEls = { face: [], thumb: [] };
    const S = touchGamepadSize;
    const circle = (cx, cy, rr, fill)=>
    {
        const c = document.createElementNS(touchGamepadSvgNS, 'circle');
        c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', rr);
        if (fill) c.setAttribute('fill', fill);
        svg.appendChild(c);
        return c;
    };
    const cross = (ctr)=>
    {
        // plus-shaped dpad outline centered at ctr
        const a = S*.18, b = S*.5, x = ctr.x, y = ctr.y;
        const p = document.createElementNS(touchGamepadSvgNS, 'path');
        p.setAttribute('d',
            `M ${x-a} ${y-b} H ${x+a} V ${y-a} H ${x+b} V ${y+a} H ${x+a} ` +
            `V ${y+b} H ${x-a} V ${y+a} H ${x-b} V ${y-a} H ${x-a} Z`);
        svg.appendChild(p);
    };

    // draw each side: a directional stick, a single large button, or face buttons
    for (let side = 0; side < 2; side++)
    {
        const count = touchGamepadSideButtonCount(side);
        const base = touchGamepadSideButtonBase(side);
        const ctr = touchGamepadSideCenter(side, W, H);
        if (touchGamepadSideStick(side))
        {
            // directional stick (circle or cross) with a thumb dot that moves per-frame
            if (touchGamepadAnalog) circle(ctr.x, ctr.y, S/2); else cross(ctr);
            els.thumb[side] = circle(ctr.x, ctr.y, S/4, '#fff');
        }
        else if (count === 1)
            els.face[base] = circle(ctr.x, ctr.y, S/2, '#000'); // single large button
        else for (let i = 0; i < count; i++)
        {
            const j = mod(i-1, 4);
            let button = count > 2 ? j : min(j, count-1);
            button = touchGamepadFaceIndex(button);
            const offset = vec2().setDirection(j, S/2);
            if (count === 2) offset.x *= -1;
            // left side mirrors the right layout's positions, keeping indices in order
            // (e.g. 2 buttons -> button 4 at bottom, button 5 at left)
            if (!side) offset.x *= -1;
            const pos = ctr.add(offset);
            els.face[base + button] = circle(pos.x, pos.y, S/4, '#000');
        }
    }

    // debug: draw the proximity hit regions the hit-test actually uses
    if (debug && debugGamepads) touchGamepadBuildDebug(W, H);
}

// draw debug outlines of the touch control hit regions into the overlay svg
function touchGamepadBuildDebug(W, H)
{
    const S = touchGamepadSize, svg = touchGamepadSvg;
    const shape = (tag, attrs, stroke)=>
    {
        const el = document.createElementNS(touchGamepadSvgNS, tag);
        for (const k in attrs) el.setAttribute(k, attrs[k]);
        el.setAttribute('stroke', stroke);
        el.setAttribute('stroke-width', 2);
        el.setAttribute('fill', 'none');
        svg.appendChild(el);
    };
    const ring = (c, rr, stroke)=> shape('circle', {cx:c.x, cy:c.y, r:rr}, stroke);

    // green line: the left/right split that assigns a stick press to a side
    shape('line', {x1:W/2, y1:0, x2:W/2, y2:H}, '#0f0');

    // cyan: where each side's control can be grabbed
    for (let side = 0; side < 2; side++)
    {
        if (touchGamepadSideStick(side))
        {
            if (touchGamepadFloating)
            {
                // grab region: this side's half (or the full width if the other side is empty)
                const top = H*.4, full = !touchGamepadSideHasControl(side ? 0 : 1);
                const x = full ? 0 : (side ? W/2 : 0);
                shape('rect', {x, y:top, width:full ? W : W/2, height:H-top}, '#0ff');
            }
            else
                ring(touchGamepadSideCenter(side, W, H), 2*S, '#0ff');
        }
        else if (touchGamepadSideButtonCount(side) >= 1)
            ring(touchGamepadSideCenter(side, W, H), S, '#0ff'); // face / single-button radius
    }

    // yellow: start button radius; magenta: where start is blocked (near a control)
    if (touchGamepadCenterButtonSize)
    {
        ring(vec2(W/2, H/2), touchGamepadCenterButtonSize, '#ff0');
        for (let side = 0; side < 2; side++)
            if (touchGamepadStartBlockSide(side))
                ring(touchGamepadSideCenter(side, W, H), 2*S, '#f0f');
    }
}

// per-frame: fade the overlay and move the thumbs / set pressed states
function touchGamepadRender()
{
    if (!touchGamepadOverlay || headlessMode) return;

    // hide and bail if disabled at runtime or under an open level editor (overlay stays in the DOM for reuse)
    // display:none also takes the input zones out of hit-testing so touches are
    // not silently captured away from the game or the editor
    if (!touchGamepadEnable || !isTouchDevice || levelEditor.isOpen)
    {
        if (touchGamepadOverlay.style.display !== 'none')
        {
            // just disabled: hide the overlay and release any held controls, and the gamepad slot they
            // fed, which nothing else rewrites while real gamepads are off
            touchGamepadOverlay.style.display = 'none';
            // the fingers let go of it; what they held is released by the next poll, which sees them lifted under
            // an open editor, and lets go of slot 0 when turned off, a real pad that took slot 0 over keeping its own
            touchGamepadPointerRole.clear();
            touchGamepadButtons.length = 0;
            touchGamepadButtonsPressed.length = 0;
            touchGamepadSticks.length = 0;
            touchGamepadStickRelease(0), touchGamepadStickRelease(1);
        }
        return;
    }
    touchGamepadOverlay.style.display = '';

    // relayout when the paused state, a layout setting, or the debug view changes
    const dbg = debug && debugGamepads;
    const layout = [touchGamepadButtonCount, touchGamepadLeftButtonCount, touchGamepadLeftStick,
        touchGamepadRightStick, touchGamepadAnalog, touchGamepadSize, touchGamepadFloating,
        touchGamepadCenterButtonSize, touchGamepadPassthrough, paused, dbg].join();
    if (layout !== touchGamepadLastLayout)
    {
        touchGamepadLastLayout = layout;
        touchGamepadNeedRelayout = true;
    }
    // relayout before the visibility bail-out so the paused full-screen start zone applies
    if (touchGamepadNeedRelayout) touchGamepadRelayout();

    // fade out when idle (always show when displayTime is 0, or while debugging), a control held is in use,
    // its release sets the timer the fade counts from
    const fade = touchGamepadDisplayTime && !touchGamepadPointerRole.size ?
        percent(touchGamepadTimer.get(), touchGamepadDisplayTime+1, touchGamepadDisplayTime) : 1;
    const visible = dbg || (touchGamepadTimer.isSet() && fade > 0 && !paused);
    touchGamepadOverlay.style.opacity = !visible ? 0 : dbg ? 1 : fade*touchGamepadAlpha;
    if (!visible) return;

    const r = touchGamepadStageRect();
    const W = r.width, H = r.height, S = touchGamepadSize;
    const els = touchGamepadSvgEls;
    if (!els) return;

    for (let side = 0; side < 2; side++)
        if (touchGamepadSideStick(side) && els.thumb[side])
        {
            const ctr = touchGamepadSideCenter(side, W, H);
            const t = ctr.add((touchGamepadSticks[side] ?? vec2()).scale(S/2));
            els.thumb[side].setAttribute('cx', t.x);
            els.thumb[side].setAttribute('cy', t.y);
        }
    for (let i = 0; i < els.face.length; i++)
        if (els.face[i])
            els.face[i].setAttribute('fill', touchGamepadButtons[i] ? '#fff' : '#000');
}

/** Where a touch gamepad button is on screen, its size and how visible it is
 *  @typedef {Object} TouchGamepadButtonPos
 *  @property {Vector2} pos - Its center in screen space, as mousePosScreen
 *  @property {number} size - Its diameter in screen pixels
 *  @property {number} alpha - How visible the gamepad is now, 0 when it has faded out, up to touchGamepadAlpha, 1 in the
 *    debug gamepad view
 *  @memberof Input */

/** Returns where a button of the touch gamepad is on screen, to draw an icon of the game's own over it
 *  - Undefined when the touch gamepad is not showing that button: off, not a touch device, or no such button, or
 *    when its center is off the canvas, as in a letterbox bar with canvasFixedSize; one partly off it has its size
 *  - Buttons 0 to 3 are the right side's, 4 to 7 the left side's when it has buttons instead of a stick
 *  - Follows the layout, touchGamepadSize, the screen's safe area and setMouseScreenTransform
 *  @param {number} button
 *  @return {TouchGamepadButtonPos|undefined}
 *  @example
 *  // in gameRenderPost, an icon centered in the action button that fades with it
 *  const b = touchGamepadButtonPos(0);
 *  if (b && b.alpha)
 *  {
 *      const color = hsl(0, 0, 1, b.alpha / touchGamepadAlpha); // fades with the buttons
 *      drawTile(b.pos, vec2(b.size * .6), actionIcon, color, 0, false, undefined, glEnable, true);
 *  }
 *  @memberof Input */
function touchGamepadButtonPos(button)
{
    ASSERT(isNumber(button), 'button must be a number');
    const circle = touchGamepadEnable && touchGamepadOverlay && touchGamepadSvgEls?.face[button];
    if (!circle || touchGamepadOverlay.style.display === 'none') return;

    // the circle drawn for it, in the stage's CSS pixels, the stage inset by the safe area
    const r = touchGamepadStageRect(), rr = +circle.getAttribute('r');
    const x = r.left + +circle.getAttribute('cx'), y = r.top + +circle.getAttribute('cy');
    // not kept on the canvas, so one past its edge is its whole size, and one wholly off it, in a letterbox bar,
    // is not on the screen the game draws
    const pos = mouseEventToScreen(vec2(x, y), false), edge = mouseEventToScreen(vec2(x + rr, y), false);
    if (pos.x < -.5 || pos.y < -.5 || pos.x > mainCanvasSize.x - .5 || pos.y > mainCanvasSize.y - .5) return;
    const alpha = +touchGamepadOverlay.style.opacity || 0;
    return {pos, size: 2*pos.distance(edge), alpha};
}

// convert a pointer event to stage-local CSS pixels
function touchGamepadEventPos(e)
{
    const r = touchGamepadStageRect();
    return vec2(e.clientX - r.left, e.clientY - r.top);
}

// set a directional stick from a stage-local point and flag its stick-touch button
// (stick 0 press = button 10, stick 1 press = button 11, following the output index)
function touchGamepadApplyStick(side, p)
{
    // a fixed stick reads against where its base is drawn now, a page resized while it is held too
    const r = touchGamepadStageRect(), anchor = touchGamepadFloating ? touchGamepadStickAnchors[side] :
        touchGamepadSideCenter(side, r.width, r.height);
    const delta = p.subtract(anchor);
    touchGamepadSticks[side] = delta.scale(2/touchGamepadSize).clampLength();
    touchGamepadButtons[touchGamepadStickButton(side)] = 1;
}

// pick a side's gamepad button index from a stage-local point, or -1 if outside the cluster
function touchGamepadFaceButtonAt(side, p, W, H)
{
    const count = touchGamepadSideButtonCount(side);
    const base = touchGamepadSideButtonBase(side);
    const bc = touchGamepadSideCenter(side, W, H);
    if (bc.distance(p) >= touchGamepadSize) return -1;
    if (count === 1) return base; // single large button
    const d = bc.subtract(p);
    if (!side) d.x *= -1; // left side mirrors the right layout's positions horizontally
    let button = count === 2 ? (d.x < d.y ? 1 : 0) : mod(d.direction()+2, 4);
    button = touchGamepadFaceIndex(button);
    return button < count ? base + button : -1;
}

// pick which control a stage-local press activates, by priority then proximity,
// independent of which zone element captured it - so overlapping zones on small
// screens resolve to the nearest control instead of whichever zone is topmost
// returns {role:'stick', side} or {role:'face', btn} or {role:'start'} or undefined
function touchGamepadControlAt(p, W, H)
{
    const S = touchGamepadSize;
    const leftHalf = p.x < W/2;
    const floatTop = H*.4; // floating grab region is the bottom 60% of the screen

    // center start button first, a floating stick's region always covers it; blocked within 2*size of a fixed
    // control so drift off a control can't accidentally fire start (matches the original exclusion logic)
    if (touchGamepadCenterButtonSize && vec2(W/2, H/2).distance(p) < touchGamepadCenterButtonSize &&
        !touchGamepadStartBlockedAt(p, W, H))
        return {role:'start'};

    // check each side (left first for priority); a side is a stick or buttons
    for (let side = 0; side < 2; side++)
    {
        const onHalf = side ? !leftHalf : leftHalf;
        if (touchGamepadSideStick(side))
        {
            // a side with no control on the other side uses the full width
            const otherControl = touchGamepadSideHasControl(side ? 0 : 1);
            const grab = touchGamepadFloating ?
                (!otherControl || onHalf) && p.y > floatTop :
                onHalf && touchGamepadSideCenter(side, W, H).distance(p) < 2*S;
            if (grab) return {role:'stick', side};
        }
        else if (touchGamepadSideButtonCount(side) >= 1)
        {
            const btn = touchGamepadFaceButtonAt(side, p, W, H);
            if (btn >= 0) return {role:'face', btn};
        }
    }
}

// true if a press is too near a fixed control for the start button, a floating stick has no fixed place
function touchGamepadStartBlockedAt(p, W, H)
{
    for (let side = 0; side < 2; side++)
        if (touchGamepadStartBlockSide(side) && touchGamepadSideCenter(side, W, H).distance(p) < 2*touchGamepadSize)
            return true;
    return false;
}
// if the touch gamepad takes a finger that landed in one of its zones: one on a control, or while paused any on the
// start zone; a finger in a zone's box but on none of its controls is not the gamepad's
function touchGamepadTakes(t)
{
    if (paused) return t.target === touchGamepadZoneC;
    const r = touchGamepadStageRect();
    return !!touchGamepadControlAt(vec2(t.clientX - r.left, t.clientY - r.top), r.width, r.height);
}

function touchGamepadStartBlockSide(side)
{ return touchGamepadSideHasControl(side) && !(touchGamepadFloating && touchGamepadSideStick(side)); }

function touchGamepadPointerDown(e, zone)
{
    // a mouse on a touchscreen laptop clicks the game, the zones are there even while the gamepad is hidden
    if (!touchGamepadEnable || e.pointerType === 'mouse') return;
    e.preventDefault();
    // the browser refuses a capture while the pointer is locked, or for a pointer it no longer counts as active,
    // as Chrome's device mode can; the zone still takes the touch, it only stops following a finger that slides off
    try { zone.setPointerCapture(e.pointerId); } catch { }
    // with passthrough a finger on none of the controls is the game's, a tap on its UI, which wakes no gamepad
    if (touchGamepadPassthrough && !touchGamepadTakes(e)) return;
    touchGamepadTimer.set();
    touchGamepadHandedOver = false;

    // resume audio on first interaction
    if (soundEnable && !headlessMode && audioContext && !audioIsRunning())
        audioResume();

    // while paused, any touch is the start button; a control belongs to the first finger on it until that
    // finger lifts, so a second finger landing on the same one neither takes it over nor lets it go
    if (paused)
    {
        if (touchGamepadCenterButtonSize && !touchGamepadButtons[9])
        {
            touchGamepadButtons[9] = touchGamepadButtonsPressed[9] = 1;
            touchGamepadPointerRole.set(e.pointerId, 'start');
        }
        return;
    }

    const r = touchGamepadStageRect();
    const W = r.width, H = r.height;
    const p = vec2(e.clientX - r.left, e.clientY - r.top);

    // choose the control by proximity/priority, not by which zone captured the touch
    const hit = touchGamepadControlAt(p, W, H);
    if (!hit) return;
    if (hit.role === 'stick')
    {
        const side = hit.side;
        if (touchGamepadStickPointerId[side] !== undefined) return; // another finger has the stick
        touchGamepadStickAnchors[side] = touchGamepadFloating ? p : touchGamepadSideCenter(side, W, H);
        touchGamepadStickPointerId[side] = e.pointerId;
        touchGamepadPointerRole.set(e.pointerId, 'stick'+side);
        touchGamepadNeedRelayout = true; // base may have re-anchored
        touchGamepadApplyStick(side, p);
        touchGamepadButtonsPressed[touchGamepadStickButton(side)] = 1; // the stick's own press, latched
    }
    else if (hit.role === 'face')
    {
        if (touchGamepadButtons[hit.btn]) return; // another finger holds the button
        touchGamepadButtons[hit.btn] = touchGamepadButtonsPressed[hit.btn] = 1;
        touchGamepadPointerRole.set(e.pointerId, 'face'+hit.btn);
    }
    else // 'start'
    {
        if (touchGamepadButtons[9]) return;
        touchGamepadButtons[9] = touchGamepadButtonsPressed[9] = 1;
        touchGamepadPointerRole.set(e.pointerId, 'start');
    }
}

function touchGamepadPointerMove(e)
{
    const role = touchGamepadPointerRole.get(e.pointerId);
    if (!role) return;
    e.preventDefault();
    const p = touchGamepadEventPos(e);
    if (role === 'stick0' || role === 'stick1')
        touchGamepadApplyStick(role === 'stick1' ? 1 : 0, p);
    // face buttons & start are held until release (no slide-between this pass)
}

// a stick let go of, by its finger lifting or by a blur, a hidden page, a real gamepad or an editor taking over: one
// held through a resize goes back to its side's place, its anchor in the old stage's pixels
function touchGamepadStickRelease(side)
{
    touchGamepadStickPointerId[side] = undefined;
    // a stick held through a resize forgets its old anchor, and the layout is made again, which draws its ring home
    touchGamepadStickStale[side] && (touchGamepadStickAnchors[side] = undefined, touchGamepadStickStale[side] = 0,
        touchGamepadNeedRelayout = true);
}

function touchGamepadPointerUp(e)
{
    const role = touchGamepadPointerRole.get(e.pointerId);
    if (!role) return;
    touchGamepadPointerRole.delete(e.pointerId);
    if (role === 'stick0' || role === 'stick1')
    {
        const side = role === 'stick1' ? 1 : 0;
        touchGamepadStickRelease(side);
        touchGamepadSticks[side] = vec2();
        delete touchGamepadButtons[touchGamepadStickButton(side)];
    }
    else if (role === 'start')
        delete touchGamepadButtons[9];
    else // 'face<n>'
        delete touchGamepadButtons[+role.slice(4)];
    touchGamepadTimer.set(); // a finger lifted after a real gamepad took over has no role, and returned above
}
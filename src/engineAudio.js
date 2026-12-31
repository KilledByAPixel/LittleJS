/**
 * LittleJS Audio System
 * - Play audio files (mp3, ogg, wave) and generate sounds with ZzFX
 * - ZzFX sound generator integration: <a href=https://killedbyapixel.github.io/ZzFX/>ZzFX</a>
 * - Sound caching for fast playback and memory efficiency
 * - Volume control with attenuation and stereo panning
 * - 2D spatial audio based on camera position with distance-based falloff
 * - Sound instance management (pause, resume, stop)
 * - Speech synthesis for text-to-speech
 * - Music playback from audio files, looping by default
 * - Web Audio API integration with master gain control
 * - Sounds and the master bus can route through effects, see the audio effects plugin
 * @namespace Audio
 */

'use strict';

/** Audio context used by the engine, undefined outside a browser, where the engine runs headless
 *  @type {AudioContext}
 *  @memberof Audio */
let audioContext = typeof AudioContext == 'undefined' ? undefined : audioContextMake();
// made at load, so a browser that refuses one, at its limit of contexts or by a policy, runs with no audio as one
// without them does, rather than stopping the engine's script
function audioContextMake() { try { return new AudioContext; } catch { } }

// resume the audio, a refusal caught so it is not an uncaught error in the console, the next gesture tries again
function audioResume() { audioContext?.resume()?.catch?.(()=> {}); }

// a phone locked and unlocked can leave the context saying it runs with its clock stopped and no sound coming out,
// a WebKit bug that Chrome on an iPhone shares, where resume does nothing and only a suspend starts it again; so each
// frame the clock is watched, and one stopped for a second while running is suspended and resumed, one restart at a
// time, a suspend that never settles given half a second; a resume refused waits for the next input, as then the
// context is not running, and one that settles running with the clock still stopped is restarted again a second later
let audioClockLast = -1, audioClockMovedTime = 0, audioClockRestarting = false; // the first frame counts as moving
function audioUpdateClock()
{
    if (!audioContext || headlessMode) return;
    const now = performance.now(), clock = audioContext.currentTime;
    if (audioContext.state != 'running' || audioPagePaused() || clock != audioClockLast)
    {
        // not running, paused by the page, or moving, so a stop is counted from here
        audioClockLast = clock;
        audioClockMovedTime = now;
    }
    else if (!audioClockRestarting && now - audioClockMovedTime > 1e3)
    {
        audioClockRestarting = true;
        audioClockMovedTime = now;
        Promise.race([audioContext.suspend(), new Promise((resolve)=> setTimeout(resolve, 500))]).catch(()=> {})
            // a page paused meanwhile stays suspended, and the page resumes it when it comes back
            .then(()=> { if (!audioPagePaused()) return audioContext.resume(); audioSuspendedByPage = true; })
            .catch(()=> {}).finally(()=> audioClockRestarting = false);
    }
}

/** Master gain node for all audio to pass through, made at load so effects can connect to it any time
 *  @type {GainNode}
 *  @memberof Audio */
let audioMasterGain = audioContext?.createGain();
let audioMasterVolume; // the soundVolume the master gain was last set to
if (audioMasterGain)
{
    audioMasterGain.connect(audioContext.destination);
    audioMasterGain.gain.value = max(audioMasterVolume = soundVolume, 0); // set starting value, a negative is silence
    audioContext.addEventListener?.('statechange', audioStateChange);
}

// soundVolume can be set directly, so the master gain follows it each frame
function audioUpdateVolume()
{
    // a volume that is not a number, from a slider's text say, is not handed on, where every frame it would throw
    if (audioMasterGain && soundVolume !== audioMasterVolume && isFinite(soundVolume))
        audioMasterGain.gain.value = max(audioMasterVolume = soundVolume, 0); // a negative set directly is silence
}

// the current master effect, kept so setAudioMasterEffect can undo the route it made,
// and whether its output came from an effect, which gets its default route back
let audioMasterEffectInput, audioMasterEffectOutput, audioMasterEffectOutputIsEffect;

/** Default sample rate used for sounds
 *  @default 44100
 *  @memberof Audio */
const audioDefaultSampleRate = 44100;

/** Check if the audio context is running and available for playback
 *  @return {boolean} - True if the audio context is running, false when there is none
 *  @memberof Audio */
function audioIsRunning()
{ return audioContext?.state === 'running'; }

function audioInit()
{
    if (headlessMode) return;

    audioSetSession(); // the iPhone session, set with sound off too, as it may be turned on later
    // the page's pause is listened for with sound off too, a game may turn it on later
    document.addEventListener('visibilitychange', audioPageChange);
    addEventListener('blur', audioPageChange); // the window's, focus moving to another window or the page's frame
    addEventListener('focus', audioPageChange);
    audioPageChange(); // a page that starts hidden, opened in a background tab, starts paused
}

// on an iPhone the silent switch mutes the page's sound, unless soundIgnoreSilentSwitch has it play as media,
// Safari 16.4 and up; elsewhere there is no audioSession and nothing changes
function audioSetSession()
{
    const session = typeof navigator != 'undefined' && /** @type {any} */ (navigator).audioSession;
    if (session)
        session.type = soundIgnoreSilentSwitch ? 'playback' : 'auto';
}

// a hidden page stops the game, so its sound stops too, and with soundPauseWhenBlurred a window without focus, and
// the audio clock with it so every sound picks up exactly where it was; only a suspend made here is undone, not one
// the browser holds until the first input
let audioSuspendedByPage = false, audioSpeechPausedByPage = false;
// a plugin's own sound that follows the page, the UI's videos, told when a setting changes, which is no page event
/** @type {(function(): void)|undefined} */
let audioPageSettingChange;
function audioPageChange()
{
    if (headlessMode) return;
    const pause = audioPagePaused();
    // speech is not in the audio context, so it pauses on its own, with no running context too
    if (typeof speechSynthesis != 'undefined' && pause !== audioSpeechPausedByPage)
        (audioSpeechPausedByPage = pause) ? speechSynthesis.pause() : speechSynthesis.resume();
    if (!audioContext) return; // a browser with no audio has none to pause
    if (pause)
    {
        if (audioSuspendedByPage || audioContext.state != 'running') return;
        audioSuspendedByPage = true;
        audioContext.suspend();
    }
    else if (audioSuspendedByPage)
    {
        audioSuspendedByPage = false;
        audioResume();
    }
}

// whether the page's sound should be paused now, hidden or blurred as soundPauseWhenHidden and soundPauseWhenBlurred
// say, for the engine's audio, speech and a plugin's own, like a UIVideo's
function audioPagePaused()
{ return soundPauseWhenHidden && !!document.hidden || soundPauseWhenBlurred && document.hasFocus?.() === false; }

// sound instances whose start failed only because the context was not running, like music started in gameInit
// before the first input, each with the time it tried; they start once the context runs unless paused or stopped
// first, and a one shot drops out once it would have ended anyway, so a backlog of sounds can't all play at once;
// music whose file is not in yet waits here too, loadSound starts it
const audioWaitingInstances = new Map;
function audioWaitingPrune(now=performance.now())
{
    for (const [instance, startTime] of audioWaitingInstances)
    {
        const duration = instance.getDuration(); // 0 while its file loads, when it can not be over
        const remaining = (duration - instance.pausedTime) / instance.rate;
        if (!instance.loop && duration && now - startTime > remaining * 1e3)
            audioWaitingInstances.delete(instance);
    }
}
function audioStateChange()
{
    if (!audioIsRunning()) return;
    // a context that starts running while the page is paused, its first input in a page hidden since, is suspended
    // again, the waiting sounds kept for when the page shows
    if (audioPagePaused() && !audioSuspendedByPage)
    {
        audioSuspendedByPage = true;
        audioContext.suspend();
        return;
    }
    audioWaitingPrune();
    const instances = [...audioWaitingInstances.keys()];
    audioWaitingInstances.clear();
    for (const instance of instances)
        instance.resume();
}

/** Anything with input and output audio nodes, like an effect from the audio effects plugin
 *  @typedef {{input: AudioNode, output: AudioNode}} AudioEffectNodes
 *  @memberof Audio */

/** Route all sound through an effect between the master gain and the speakers
 *  - Pass a node or an effect, or the first and last of a chain, each a node or an effect
 *  - With one argument a node is both ends, and an effect uses its own input and output
 *  - The output node is disconnected from everything else first, so it only feeds the speakers
 *  - The two ends of a chain must already be connected to each other, like effectA.connect(effectB)
 *  - Call with no arguments to remove the effect, an effect that was the master goes back to feeding the master gain
 *  @param {AudioNode|AudioEffectNodes} [input] - Node or effect the master gain connects to
 *  @param {AudioNode|AudioEffectNodes} [output] - Node or effect that connects to the audio destination, defaults to the input's output
 *  @memberof Audio */
function setAudioMasterEffect(input, output)
{
    // an effect stands in for its nodes, and a node is both ends when no output is passed
    // (the output resolves first since its default comes from the input effect)
    const outputArg = output || input;
    const outputIsEffect = !!outputArg && 'input' in outputArg;
    output = audioEffectNode(output, 'output') || audioEffectNode(input, 'output');
    input = audioEffectNode(input, 'input');
    ASSERT(!input || typeof input.connect === 'function', 'input must be an AudioNode or an effect with input and output nodes');
    ASSERT(!output || typeof output.connect === 'function', 'output must be an AudioNode or an effect with input and output nodes');
    if (!audioMasterGain) return; // no audio outside a browser, where the engine runs headless

    // undo the current route selectively so other taps survive; an effect's output that still feeds the speakers
    // goes back to the master gain, its default, so it still works for sounds, but one that connect() already moved
    // on, like the head of a longer chain being set now, stays where it was sent
    audioMasterGain.disconnect(audioMasterEffectInput || audioContext.destination);
    if (audioMasterEffectOutput)
    {
        let fedSpeakers = true;
        try { audioMasterEffectOutput.disconnect(audioContext.destination); }
        catch { fedSpeakers = false; }
        if (audioMasterEffectOutputIsEffect && fedSpeakers)
            audioMasterEffectOutput.connect(audioMasterGain);
    }
    audioMasterEffectInput = input;
    audioMasterEffectOutput = output;
    audioMasterEffectOutputIsEffect = outputIsEffect;

    // connect the master gain to the speakers, through the effect if there is one
    if (input)
    {
        audioMasterGain.connect(input);
        output.disconnect();
        output.connect(audioContext.destination);
    }
    else
        audioMasterGain.connect(audioContext.destination);
}

// get one of an effect's nodes, or the thing itself when it is already a node
/** @param {AudioNode|AudioEffectNodes|undefined} effectOrNode
 *  @param {'input'|'output'} key
 *  @return {AudioNode}
 *  @ignore */
function audioEffectNode(effectOrNode, key)
{
    if (effectOrNode && 'input' in effectOrNode)
        return /** @type {AudioEffectNodes} */ (effectOrNode)[key];
    return /** @type {AudioNode} */ (effectOrNode);
}

// a value for an audio param, which throws on one that is not finite, so a release build, with no asserts to stop it,
// takes NaN or Infinity as the value given in its place: silent, centered or the normal rate
const audioFinite = (/** @type {number} */ value, /** @type {number} */ otherwise)=> isFinite(value) ? value : otherwise;

// ramp an audio param to a value, cancelling anything already scheduled so stacked calls don't fight;
// returns when the ramp ends
function audioParamRamp(param, value, fadeTime=0)
{
    ASSERT(fadeTime >= 0, 'fadeTime must be positive or zero');
    value = audioFinite(value, 0), fadeTime = max(audioFinite(fadeTime, 0), 0); // a negative time is at once
    const startTime = audioContext.currentTime;
    param.cancelScheduledValues(startTime);
    if (fadeTime)
    {
        param.setValueAtTime(param.value, startTime);
        param.linearRampToValueAtTime(value, startTime + fadeTime);
    }
    else
        param.value = value;
    return startTime + fadeTime;
}

///////////////////////////////////////////////////////////////////////////////

/**
 * @callback SoundLoadCallback - Function called once a sound has loaded, or failed to, which sound.isLoaded() tells
 * @param {Sound} sound
 * @return {void}
 * @memberof Audio
 */

/**
 * Sound Object - Stores a sound for later
 * - this can be used to load and play wave, mp3, and ogg files
 * - it can also create sounds using the ZzFX sound generator
 * - several ZzFX sounds can be layered into one, each starting after its own delay
 * - can attenuate and apply stereo panning to sounds
 * - sound instance control with pause/resume capability
 *
 * <a href=https://killedbyapixel.github.io/ZzFX/>Create sounds using the ZzFX Sound Designer.</a>
 * @memberof Audio
 * @example
 * // load an audio asset file
 * const music = new Sound('sound.mp3');
 *
 * // create a zzfx sound
 * const blip = new Sound([.5,.5]);
 *
 * // layer zzfx sounds into one, the second starts .1 seconds in
 * const chime = new Sound([[[1,,440]], [[.5,,880], .1]]);
 *
 * // play a sound
 * blip.play();
 */
class Sound
{
    /** Create a sound object and cache the audio for later use
     *  @param {string|URL|Array<number|undefined>|Array<ZzfxLayer>} [asset] - Filename or URL of an audio file, a zzfx array, or a list of layers to mix into one sound, see zzfxLayers
     *  @param {number} [randomness] - How much to randomize frequency each time sound plays, for zzfx sounds it overrides the array's own randomness, the first layer's for layers, which is used if undefined
     *  @param {number} [range=soundDefaultRange] - World space max range of sound
     *  @param {number} [taper=soundDefaultTaper] - At what percentage of range should it start tapering
     *  @param {SoundLoadCallback} [onloadCallback] - Called once the sound has loaded, or its file failed to, so a
     *    game counting its sounds goes on; isLoaded says which
     */
    constructor(asset, randomness, range, taper=soundDefaultTaper, onloadCallback)
    {
        /** @property {number} - Percentage of this sound currently loaded, sounds
         *  fetched from a url stay at 0 until decoding completes */
        this.loadedPercent = 0;
        const rangeIsDefault = range === undefined;
        if (rangeIsDefault)
            range = soundDefaultRange;

        ASSERT(!asset || isArray(asset) || isStringLike(asset), 'asset must be a file name, a zzfx array or a list of zzfx layers');
        ASSERT(randomness === undefined || isNumber(randomness), 'randomness must be a number');
        ASSERT(randomness === undefined || randomness >= 0 && randomness <=1, 'randomness must be between 0 and 1');
        ASSERT(isNumber(range), 'range must be a number');
        ASSERT(isNumber(taper), 'taper must be a number');

        this.range = range;
        /** @property {boolean} - No range was given, so it got soundDefaultRange; played in 3D such a sound is heard
         *  to render3D.soundDefaultRange instead, which is further; setting range makes it false */
        this.rangeIsDefault = rangeIsDefault;
        /** @property {number} - At what percentage of range should it start tapering */
        this.taper = taper;
        /** @property {number} - How much to randomize frequency each time sound plays
         *  @type {number} */
        this.randomness = randomness ?? 0;
        /** @property {number} - Sample rate for this sound */
        this.sampleRate = audioDefaultSampleRate;
        /** @property {number} - How many samples per channel this sound has */
        this.sampleLength = 0;

        if (!soundEnable || headlessMode || !audioContext) // a browser with no audio makes none either
        {
            // no sound is made: it counts as loaded, so a game that waits for its sounds goes on
            this.loadedPercent = 1;
            onloadCallback?.(this);
            return;
        }
        /** @property {AudioBuffer|undefined} - Decoded audio shared by every play of this sound
         *  @type {AudioBuffer|undefined} */
        this.sampleBuffer = undefined;
        // internal, the 3D plugin reads it to know the sound has loaded
        /** @ignore
         *  @type {Array<Array<number>|Float32Array>|undefined} */
        this._sampleChannels = undefined;
        /** @property {SoundLoadCallback|undefined} - function to call when sound is loaded
         *  @type {SoundLoadCallback|undefined} */
        this.onloadCallback = onloadCallback;
        /** @property {AudioNode|AudioEffectNodes|undefined} - Node or effect to route every play of this sound through instead of the master gain
         *  - Where this sound's audio goes, unlike AudioEffect.output which is an effect's own node, effects chain with connect()
         *  @type {AudioNode|AudioEffectNodes|undefined} */
        this.output = undefined;

        if (isArray(asset))
        {
            // a list of arrays is layers, anything else is one zzfx sound
            const layers = /** @type {Array<ZzfxLayer>} */ (isArray(asset[0]) ? asset : [[asset]]);

            // randomness is applied to the whole on playback, a value passed in wins over the array's
            // a first layer written wrong is left for zzfxLayers to say what is wrong with it
            this.randomness = randomness ?? clamp(layers[0][0]?.[1] ?? .05); // 0 to 1, as one passed in

            // generate the zzfx samples, then hand them to an audio buffer so
            // the plain arrays can be released and every play shares the buffer
            this.sampleChannels = [zzfxLayers(layers)];
            this.buildSampleBuffer();
            this.loadedPercent = 1;
            onloadCallback?.(this);
        }
        else if (asset)
        {
            // load the audio file, a URL object as bundlers give works like its string;
            // report failures rather than leaving an unhandled rejection, the sound just stays unloaded and silent
            const filename = asset + '';
            const load = this.loadSound(filename).catch(e=> // a release build says why too
            {
                console.warn('Sound load failed for', filename, '-', e?.message ?? e);
                // failed, not loaded and its callback threw; one that throws here says so, a load is no place to stop
                try { this.loadedPercent === 1 || this.onloadCallback?.(this); }
                catch (callbackError) { console.warn('Sound onloadCallback failed for', filename, '-', callbackError); }
            });
            // startup waits for it, up to the time limit if there is one
            engineAddLoad(!soundLoadTimeout ? load :
                Promise.race([load, new Promise(resolve=> setTimeout(resolve, soundLoadTimeout*1e3))]));
        }
    }

    /** World space max range of sound, 0 for no limit; a range that is set is the sound's own, in 3D too
     *  @type {number} */
    get range() { return this.rangeValue; }
    set range(range)
    {
        this.rangeValue = range;
        this.rangeIsDefault = false;
    }

    /** Sample data for each channel
     *  Sounds keep their samples in an audio buffer, so reading this rebuilds
     *  the arrays from it and caches them. The copies are safe to hold onto,
     *  playing a sound detaches the buffer's own channel arrays.
     *  @return {Array<Array<number>|Float32Array>|undefined} */
    get sampleChannels()
    {
        const buffer = this.sampleBuffer;
        if (!this._sampleChannels && buffer)
        {
            const channels = [];
            for (let i = 0; i < buffer.numberOfChannels; i++)
                channels.push(buffer.getChannelData(i).slice());
            this._sampleChannels = channels;
        }
        return this._sampleChannels;
    }

    /** @param {Array<Array<number>|Float32Array>} sampleChannels */
    set sampleChannels(sampleChannels)
    {
        // new samples invalidate the buffer built from the old ones
        this._sampleChannels = sampleChannels;
        this.sampleBuffer = undefined;
        this.sampleLength = sampleChannels?.[0]?.length || 0;
    }

    /** Move this sound's samples into an audio buffer that every play can share
     *  Does nothing if there is already a buffer or no samples to build one from */
    buildSampleBuffer()
    {
        if (this.sampleBuffer || !this._sampleChannels || headlessMode) return;

        this.sampleBuffer = createAudioBuffer(this._sampleChannels, this.sampleRate);

        // the buffer owns the samples now, release the arrays we built it from
        this._sampleChannels = undefined;
    }

    /** Play the sound
     *  - Browsers hold audio until the first user input, a sound played before it returns a paused instance
     *    that starts on its own once audio runs, unless paused or stopped first; a one shot that would have
     *    ended by then is dropped, and only the newest play of each sound waits, so a sound played every frame
     *    starts once
     *  @param {Vector2} [pos] - World space position to play the sound if any
     *  @param {number}  [volume] - How much to scale volume by
     *  @param {number}  [pitch] - How much to scale pitch by
     *  @param {number}  [randomnessScale] - How much to scale pitch randomness
     *  @param {boolean} [loop] - Should the sound loop?
     *  @param {boolean} [paused] - Should the sound start paused
     *  @return {SoundInstance|undefined} - The sound instance, or undefined if sound is disabled, not loaded, out of range, or running in headless mode
     */
    play(pos, volume=1, pitch=1, randomnessScale=1, loop=false, paused=false)
    {
        ASSERT(!pos || isVector2(pos), 'pos must be a vec2');
        ASSERT(isNumber(volume), 'volume must be a number');
        ASSERT(isNumber(pitch), 'pitch must be a number');
        ASSERT(isNumber(randomnessScale), 'randomnessScale must be a number');

        if (!soundEnable || headlessMode) return;
        if (!this.sampleBuffer && !this._sampleChannels) return;

        let pan;
        if (pos)
        {
            const range = this.range;
            if (range)
            {
                // apply range based fade
                const lengthSquared = cameraPos.distanceSquared(pos);
                if (lengthSquared >= range*range)
                    return; // out of range, at it too, where the fade is silent

                // attenuate volume by distance, full volume out to the taper and a fade past it,
                // so a taper of 1 plays at full volume right up to the range
                const distance = lengthSquared**.5, taperRange = range*this.taper;
                if (distance > taperRange)
                    volume *= percent(distance, range, taperRange);
            }

            // get pan from screen space coords
            pan = worldToScreen(pos).x * 2/mainCanvasSize.x - 1;
        }
        
        // Create sound instance
        const rate = pitch + pitch * this.randomness*randomnessScale*rand(-1,1);
        const instance = new SoundInstance(this, volume, rate, pan, loop, paused);

        if (debug && debugSound && pos)
        {
            // visualize where positioned sounds play and their falloff range
            debugCircle(pos, .5, '#0ff', .5, true, false);
            if (this.range)
            {
                debugCircle(pos, 2*this.range, '#0ff', .5, false, false);            // silent radius
                debugCircle(pos, 2*this.range*this.taper, '#0ff', .5, false, false); // full volume radius
            }
            debugText('vol '+volume.toFixed(2)+' pitch '+rate.toFixed(2), pos, .5, '#0ff', .5, 0, 'monospace', false);
        }

        return instance;
    }
    
    /** Play the sound on a loop, the same as play with loop on; stop or change it through the SoundInstance returned
     *  @param {Vector2} [pos] - World space position to play the sound if any
     *  @param {number}  [volume] - How much to scale volume by
     *  @param {number}  [pitch] - How much to scale pitch by
     *  @param {number}  [randomnessScale] - How much to scale pitch randomness
     *  @param {boolean} [paused] - Should the sound start paused
     *  @return {SoundInstance|undefined} - The sound instance, or undefined if sound is disabled, not loaded, out of range, or running in headless mode */
    playLoop(pos, volume=1, pitch=1, randomnessScale=1, paused=false)
    { return this.play(pos, volume, pitch, randomnessScale, true, paused); }

    /** Play a music track that loops by default
     *  - Music whose file is still loading returns an instance that starts on its own once it is in, unless paused
     *    or stopped first; only the newest waits, so asking again while it loads does not play it twice
     *  @param {number} [volume] - Volume to play the music at
     *  @param {boolean} [loop] - Should the music loop?
     *  @param {boolean} [paused] - Should the music start paused
     *  @return {SoundInstance|undefined} - The sound instance, or undefined if sound is disabled or running in headless mode
     */
    playMusic(volume=1, loop=true, paused=false)
    {
        const instance = this.play(undefined, volume, 1, 0, loop, paused);
        if (instance || !soundEnable || headlessMode || this.isLoaded()) return instance;
        return new SoundInstance(this, volume, 1, undefined, loop, paused); // waits for its file
    }

    /** Play the sound as a musical note with a semitone offset
     *  This can be used to play music with chromatic scales
     *  @param {number}  [semitoneOffset] - How many semitones to offset pitch
     *  @param {Vector2} [pos] - World space position to play the sound if any
     *  @param {number}  [volume=1] - How much to scale volume by
     *  @return {SoundInstance|undefined} - The sound instance, or undefined if sound is disabled, not loaded, out of range, or running in headless mode
     */
    playNote(semitoneOffset=0, pos, volume)
    {
        ASSERT(isNumber(semitoneOffset), 'semitoneOffset must be a number');
        const pitch = getNoteFrequency(semitoneOffset, 1);
        return this.play(pos, volume, pitch, 0);
    }

    /** Get how long this sound is in seconds
     *  @return {number} - How long the sound is in seconds (0 if loading)
     */
    getDuration()
    { return this.sampleLength / this.sampleRate || 0; }

    /** Check if sound is loaded, for sounds fetched from a url
     *  @return {boolean} - True if sound is loaded and ready to play
     */
    isLoaded() { return this.loadedPercent === 1; }
    
    /** Loads a sound from a URL and decodes it into sample data
    *  - Startup does not wait for it, so a long song can load this way while the game runs: make the sound with no
    *    file, `new Sound()`, then call this; it rejects if the file can not be loaded, for the game to catch
    *  @param {string} filename
    *  @return {Promise<void>} */
    async loadSound(filename)
    {
        const response = await loadFetch(filename, 'loadSound'); // named, with the hint for a page opened from disk
        if (!response.ok)
            throw new Error(`loadSound: could not load ${filename}, HTTP ${response.status} ${response.statusText}`);
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        
        // keep the decoded buffer as is, it is exactly what playback needs and
        // every play shares it, no channel data is read or copied
        this.sampleRate = audioBuffer.sampleRate;
        this.sampleLength = audioBuffer.length;
        this.sampleBuffer = audioBuffer;
        this._sampleChannels = undefined; // samples read from a sound loaded before are that sound's, not this one's
        this.loadedPercent = 1;
        try { this.onloadCallback?.(this); }
        finally
        {
            // music played before the file was in starts now, after the callback, which may have played it itself
            for (const instance of [...audioWaitingInstances.keys()])
                instance.sound === this && instance.resume();
        }
    }
}

///////////////////////////////////////////////////////////////////////////////

/** 
 * Sound Instance - Wraps an AudioBufferSourceNode for individual sound control
 * Represents a single playing instance of a sound with pause/resume capabilities
 * @memberof Audio
 * @example
 * // Play a sound and get an instance for control
 * const jumpSound = new Sound([.5,.5,220]);
 * const instance = jumpSound.play();
 * 
 * // Control the individual instance
 * instance.setVolume(.5);
 * instance.pause();
 * instance.resume();
 * instance.stop();
 */
class SoundInstance
{
    /** Create a sound instance
     *  @param {Sound}    sound    - The sound object
     *  @param {number}   [volume] - How much to scale volume by
     *  @param {number}   [rate]   - The playback rate to use
     *  @param {number}   [pan]    - How much to apply stereo panning
     *  @param {boolean}  [loop]   - Should the sound loop?
     *  @param {boolean}  [paused] - Should the sound start paused? */
    constructor(sound, volume=1, rate=1, pan=0, loop=false, paused=false)
    {
        ASSERT(sound instanceof Sound, 'SoundInstance requires a valid Sound object');
        ASSERT(volume >= 0, 'Sound volume must be positive or zero');
        ASSERT(rate >= 0, 'Sound rate must be positive or zero');
        ASSERT(isNumber(pan), 'Sound pan must be a number');

        /** @property {Sound} - The sound object */
        this.sound = sound;
        /** @property {number} - How much to scale volume by */
        this.volume = max(audioFinite(volume, 0), 0);
        /** @property {number} - The playback rate to use */
        this.rate = max(audioFinite(rate, 1), 0); // below 0 would run its clock backward
        /** @property {number} - How much to apply stereo panning */
        this.pan = audioFinite(pan, 0);
        /** @property {boolean} - Should the sound loop */
        this.loop = loop;
        /** @property {number|undefined} - Where it is in the sound while not playing, in the sound's own seconds, undefined while playing
         *  @type {number|undefined} */
        this.pausedTime = 0;
        /** @property {number} - Audio context time its place was last taken at, while playing
         *  @type {number|undefined} */
        this.startTime = undefined;
        /** @property {number} - Where it was in the sound at startTime, in the sound's own seconds */
        this.startOffset = 0;
        /** @property {GainNode|undefined} - Gain node for the sound, undefined once it is stopped or paused
         *  @type {GainNode|undefined} */
        this.gainNode = undefined;
        /** @property {StereoPannerNode|undefined} - Stereo panner for the sound, undefined once it is stopped or paused
         *  @type {StereoPannerNode|undefined} */
        this.pannerNode = undefined;
        /** @property {AudioBufferSourceNode|undefined} - Source node of the audio, undefined while not playing
         *  @type {AudioBufferSourceNode|undefined} */
        this.source = undefined;
        /** @property {AudioNode|AudioEffectNodes|undefined} - Node or effect to route this instance through, copied from the sound
         *  @type {AudioNode|AudioEffectNodes|undefined} */
        this.output = sound.output;
        /** @property {AudioEndedCallback|undefined} - Called when this instance plays to its end, not when it is stopped
         *  or paused; it is read when the sound ends, so it can be set at any time
         *  @type {AudioEndedCallback|undefined} */
        this.onendedCallback = undefined;
        /** A playback that ends on its own leaves the instance stopped, its time back at 0; the ended event of one
         *  stopped or replaced since is too late to change anything
         *  @private */
        this.sourceEnded = (source)=>
        {
            if (source !== this.source) return;
            this.source = this.gainNode = this.pannerNode = undefined;
            this.startTime = undefined;
            this.pausedTime = 0;
            this.onendedCallback?.(source);
        };

        // start sound
        if (!paused)
            this.start();
    }

    /** Start playing the sound instance from a place in the sound
     *  @param {number} [offset] - Where to start in the sound, in its own seconds whatever the rate
     */
    start(offset=0)
    {
        ASSERT(offset >= 0, 'Sound start offset must be positive or zero');
        offset = max(audioFinite(offset, 0), 0); // and kept as its clock, so a bad one in a release build is 0
        if (this.isPlaying())
            this.stop();
        this.gainNode = audioContext.createGain();
        this.pannerNode = new StereoPannerNode(audioContext, {'pan':clamp(this.pan, -1, 1)});

        // build the shared buffer if it was not made at load time, then play it
        this.sound.buildSampleBuffer();
        const hasSamples = this.sound.sampleBuffer || this.sound._sampleChannels; // none until its file is in
        this.source = !hasSamples ? undefined : this.sound.sampleBuffer ?
            playAudioBuffer(this.sound.sampleBuffer, this.volume, this.rate, this.pan, this.loop, this.gainNode, offset, this.sourceEnded, this.output, this.pannerNode) :
            playSamples(this.sound.sampleChannels, this.volume, this.rate, this.pan, this.loop, this.sound.sampleRate, this.gainNode, offset, this.sourceEnded, this.output, this.pannerNode);
        // only the newest play of each sound waits, a loop a game plays again each frame is one loop
        for (const other of audioWaitingInstances.keys())
            other.sound === this.sound && audioWaitingInstances.delete(other);
        if (this.source)
        {
            this.startTime = audioContext.currentTime;
            this.startOffset = offset;
            this.pausedTime = undefined;
        }
        else
        {
            // the sound could not start, keep the place so a later resume picks it up,
            // which happens on its own when it failed only because audio is not running or its file is not in yet
            this.startTime = this.gainNode = this.pannerNode = undefined;
            this.pausedTime = offset;
            if (!audioIsRunning() || !hasSamples)
            {
                audioWaitingPrune();
                audioWaitingInstances.set(this, performance.now());
            }
        }
    }

    /** Set the volume of this sound instance, with an optional fade to it
     *  - A fade ducks music under dialogue or cross fades two tracks without a click
     *  @param {number} volume
     *  @param {number} [fadeTime] - Seconds to fade to the new volume over */
    setVolume(volume, fadeTime=0)
    {
        ASSERT(volume >= 0, 'Sound volume must be positive or zero');
        ASSERT(fadeTime >= 0, 'Sound fade time must be positive or zero');
        this.volume = volume = max(audioFinite(volume, 0), 0); // a negative one is silence, not inverted
        this.gainNode && audioParamRamp(this.gainNode.gain, volume, fadeTime);
    }

    /** Set the stereo pan of this sound instance, while it plays too
     *  - A looping sound can follow its source across the screen this way
     *  @param {number} pan - -1 is left, 0 is center, 1 is right, clamped to that range */
    setPan(pan)
    {
        ASSERT(isNumber(pan), 'Sound pan must be a number');
        this.pan = pan = audioFinite(pan, 0);
        if (this.pannerNode)
            this.pannerNode.pan.value = clamp(pan, -1, 1);
    }

    /** Set the playback rate of this sound instance, its speed and pitch, while it plays
     *  - A looping sound can follow something smoothly this way, like an engine with the speed
     *  - A rate of 0 freezes the sound in place, and it carries on from there when the rate comes back
     *  @param {number} rate - 1 is normal, 2 is twice as fast and an octave up */
    setRate(rate)
    {
        ASSERT(rate >= 0, 'Sound rate must be positive or zero');
        // keep the place in the sound, only the speed changes from here
        if (this.isPlaying())
        {
            this.startOffset = this.getCurrentTime();
            this.startTime = audioContext.currentTime;
        }
        this.rate = rate = max(audioFinite(rate, 1), 0);
        if (this.source)
            this.source.playbackRate.value = rate;
    }

    /** Stop this sound instance and reset position to the start
     *  @param {number} [fadeTime] - Seconds to fade out over before stopping */
    stop(fadeTime=0)
    {
        ASSERT(fadeTime >= 0, 'Sound fade time must be positive or zero');
        audioWaitingInstances.delete(this); // a sound waiting for audio to run no longer starts
        if (this.isPlaying())
        {
            if (fadeTime)
            {
                // ramp off gain from where it is now (not 1, or low-volume
                // instances would jump back up before fading, and a volume
                // fade in flight carries on down from its current point);
                // the ramp and the stop share one end time
                this.source.stop(audioParamRamp(this.gainNode.gain, 0, fadeTime));
            }
            else
                this.source.stop();
        }
        this.pausedTime = 0;
        this.source = undefined;
        this.startTime = undefined;
        // let go of the gain node so a later setVolume can't cancel the fade out, the ended listener disconnects
        // it, and start makes a new one
        this.gainNode = undefined;
        this.pannerNode = undefined;
    }

    /** Pause this sound instance */
    pause()
    {
        audioWaitingInstances.delete(this); // a sound waiting for audio to run no longer starts
        if (this.isPaused()) return;

        // save current time and stop sound
        this.pausedTime = this.getCurrentTime();
        this.source.stop();
        this.source = undefined;
        this.startTime = undefined;
        this.gainNode = undefined; // resume starts with a new one at the volume set meanwhile
        this.pannerNode = undefined;
    }

    /** Resume this sound instance */
    resume()
    {
        if (!this.isPaused()) return;
        
        // restart sound from paused time
        this.start(this.pausedTime);
    }

    /** Check if this instance is currently playing
     *  @return {boolean} - True if playing
     */
    isPlaying() { return !!this.source; }

    /** Check if this instance is paused or stopped (not currently playing)
     *  @return {boolean} - True if not playing
     */
    isPaused() { return !this.isPlaying(); }

    /** Get where it is in the sound, in the sound's own seconds: at a rate of 2 it moves two seconds for each one
     *  that passes, and at 0 it stays put
     *  @return {number} - Seconds into the sound
     */
    getCurrentTime()
    {
        if (!this.isPlaying()) return this.pausedTime;
        const duration = this.getDuration();
        const place = this.startOffset + (audioContext.currentTime - this.startTime) * this.rate;
        // a sound still loading has no length yet; a loop goes around, a one shot past its end, before its ended
        // event, stays at its end, so a pause there does not play it again on resume
        return !duration ? 0 : this.loop ? mod(place, duration) : min(place, duration);
    }

    /** Get the length of the sound in its own seconds, the same at any rate; divide by the rate for how long it takes to play
     *  @return {number} - Length in seconds (0 if loading)
     */
    getDuration() { return this.sound.getDuration(); }

    /** Get source of this sound instance
     *  @return {AudioBufferSourceNode|undefined} - The source, or undefined while not playing
     */
    getSource() { return this.source; }
}

///////////////////////////////////////////////////////////////////////////////

/** Speak text with passed in settings
 *  - While the page's sound is paused, hidden or blurred as soundPauseWhenHidden and soundPauseWhenBlurred say, it
 *    says nothing, as a sound played then is not heard, where the browser would say it all at once on return
 *  @param {string} text - The text to speak
 *  @param {number} [volume] - How much to scale volume by
 *  @param {number} [rate] - How quickly to speak
 *  @param {number} [pitch] - How much to change the pitch by
 *  @param {string} [language] - The language/accent to use (examples: en, it, ru, ja, zh)
 *  @return {SpeechSynthesisUtterance|undefined} - The utterance that was spoken, or undefined if speech is unavailable
 *  @memberof Audio */
function speak(text, volume=1, rate=1, pitch=1, language='')
{
    ASSERT(typeof volume !== 'string', 'speak() signature changed: language is now the last parameter, after pitch');
    if (!soundEnable || headlessMode) return;
    if (typeof speechSynthesis === 'undefined' || audioPagePaused()) return;

    // common languages (not supported by all browsers)
    // en - english,  it - italian, fr - french,  de - german, es - spanish
    // ja - japanese, ru - russian, zh - chinese, hi - hindi,  ko - korean

    // build utterance and speak
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.volume = audioFinite(clamp(max(volume, 0) * max(soundVolume, 0)), 0); // NaN or below 0 is silence
    utterance.rate = audioFinite(rate, 1); // the browser throws on NaN or Infinity
    utterance.pitch = audioFinite(pitch, 1);
    speechSynthesis.speak(utterance);
    return utterance;
}

/** Stop all queued speech
 *  @memberof Audio */
function speakStop()
{
    if (typeof speechSynthesis !== 'undefined')
        speechSynthesis.cancel();
}

/** Get frequency of a note on a musical scale
 *  @param {number} semitoneOffset - How many semitones away from the root note
 *  @param {number} [rootFrequency] - Frequency at semitone offset 0
 *  @return {number} - The frequency of the note
 *  @memberof Audio */
function getNoteFrequency(semitoneOffset, rootFrequency=220)
{ return rootFrequency * 2**(semitoneOffset/12); }

///////////////////////////////////////////////////////////////////////////////

/**
 * @callback AudioEndedCallback - Function called when a sound ends
 * @param {AudioBufferSourceNode} source
 * @return {void}
 * @memberof Audio
 */

/** Play cached audio samples with given settings
 *  @param {Array<Array<number>|Float32Array>} sampleChannels - Array of arrays of samples to play (for stereo playback)
 *  @param {number}   [volume] - How much to scale volume by
 *  @param {number}   [rate] - The playback rate to use
 *  @param {number}   [pan] - How much to apply stereo panning
 *  @param {boolean}  [loop] - True if the sound should loop when it reaches the end
 *  @param {number}   [sampleRate=audioDefaultSampleRate] - Sample rate for the sound
 *  @param {GainNode} [gainNode] - Optional gain node for volume control while playing (disconnected when the sound ends)
 *  @param {number}   [offset] - Where to start in the sound, in its own seconds whatever the rate
 *  @param {AudioEndedCallback} [onended] - Callback for when the sound ends
 *  @param {AudioNode|AudioEffectNodes} [output] - Node or effect to connect the gain to instead of the master gain
 *  @param {StereoPannerNode} [pannerNode] - Optional stereo panner for panning while playing, its pan already set (disconnected when the sound ends)
 *  @return {AudioBufferSourceNode|undefined} - The source node of the sound played, undefined if play fails
 *  @memberof Audio */
function playSamples(sampleChannels, volume=1, rate=1, pan=0, loop=false, sampleRate=audioDefaultSampleRate, gainNode, offset=0, onended, output, pannerNode)
{
    if (!soundEnable || headlessMode) return;

    if (!audioIsRunning())
    {
        // fix stalled audio, don't build a buffer that can't be played;
        // but a context suspended because the page is hidden or blurred stays suspended until it comes back
        if (!audioSuspendedByPage)
            audioResume();
        return;
    }

    const buffer = createAudioBuffer(sampleChannels, sampleRate);
    return playAudioBuffer(buffer, volume, rate, pan, loop, gainNode, offset, onended, output, pannerNode);
}

/** Copy arrays of samples into a new audio buffer
 *  @param {Array<Array<number>|Float32Array>} sampleChannels - Array of arrays of samples (for stereo playback)
 *  @param {number} [sampleRate=audioDefaultSampleRate] - Sample rate for the sound
 *  @return {AudioBuffer} - The audio buffer holding the samples
 *  @memberof Audio */
function createAudioBuffer(sampleChannels, sampleRate=audioDefaultSampleRate)
{
    const channelCount = sampleChannels.length;
    const sampleLength = sampleChannels[0].length;
    const buffer = audioContext.createBuffer(channelCount, sampleLength, sampleRate);
    sampleChannels.forEach((c,i)=> buffer.getChannelData(i).set(c));
    return buffer;
}

/** Play an audio buffer with given settings
 *  The buffer can be shared by any number of sounds playing at once
 *  @param {AudioBuffer} buffer - The audio buffer to play
 *  @param {number}   [volume] - How much to scale volume by
 *  @param {number}   [rate] - The playback rate to use
 *  @param {number}   [pan] - How much to apply stereo panning
 *  @param {boolean}  [loop] - True if the sound should loop when it reaches the end
 *  @param {GainNode} [gainNode] - Optional gain node for volume control while playing (disconnected when the sound ends)
 *  @param {number}   [offset] - Where to start in the sound, in its own seconds whatever the rate
 *  @param {AudioEndedCallback} [onended] - Callback for when the sound ends
 *  @param {AudioNode|AudioEffectNodes} [output] - Node or effect to connect the gain to instead of the master gain
 *  @param {StereoPannerNode} [pannerNode] - Optional stereo panner for panning while playing, its pan already set (disconnected when the sound ends)
 *  @return {AudioBufferSourceNode|undefined} - The source node of the sound played, undefined if play fails
 *  @memberof Audio */
function playAudioBuffer(buffer, volume=1, rate=1, pan=0, loop=false, gainNode, offset=0, onended, output, pannerNode)
{
    if (!soundEnable || headlessMode) return;

    if (!audioIsRunning())
    {
        // fix stalled audio, this sound won't be able to play;
        // but a context suspended because the page is hidden or blurred stays suspended until it comes back
        if (!audioSuspendedByPage)
            audioResume();
        return;
    }

    volume = max(audioFinite(volume, 0), 0), rate = audioFinite(rate, 1), pan = audioFinite(pan, 0);
    offset = max(audioFinite(offset, 0), 0); // start throws on one not finite or below 0, after the nodes connected

    // setup source, many sources can share one buffer
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    source.loop = loop;

    // create and connect gain node
    gainNode = gainNode || audioContext.createGain();
    gainNode.gain.value = volume;
    const outputNode = audioEffectNode(output, 'input') || audioMasterGain;
    ASSERT(typeof outputNode.connect === 'function', 'output must be an AudioNode or an effect with input and output nodes');
    gainNode.connect(outputNode);

    // connect source to stereo panner and gain
    const panner = pannerNode || new StereoPannerNode(audioContext, {'pan':clamp(pan, -1, 1)});
    source.connect(panner).connect(gainNode);

    // disconnect nodes when the sound ends so the audio graph doesn't grow
    // unbounded across many play() calls (source.stop() also fires 'ended')
    source.addEventListener('ended', ()=>
    {
        gainNode.disconnect();
        panner.disconnect();
        if (onended) onended(source);
    });

    // play and return sound, the offset is a place in the buffer whatever the rate
    source.start(0, offset);

    if (debug && debugSound)
        LOG('sound', 'vol', volume.toFixed(2), 'rate', rate.toFixed(2), 'pan', pan.toFixed(2), loop ? 'loop' : '');

    return source;
}

///////////////////////////////////////////////////////////////////////////////
// ZzFX - Zuper Zmall Zound Zynth - v1.4.1 by Frank Force

/** Generate and play a ZzFX sound
 *
 *  <a href=https://killedbyapixel.github.io/ZzFX/>Create sounds using the ZzFX Sound Designer.</a>
 *  @param {...(number|undefined)} zzfxSound - ZzFX parameters, ex. [.5,.5]
 *  @return {AudioBufferSourceNode|undefined} - The audio node of the sound played, undefined if play fails
 *  @memberof Audio */
function zzfx(...zzfxSound) { return playSamples([zzfxG(...zzfxSound)]); }

/** One layer of a layered ZzFX sound: its ZzFX parameters and seconds until it starts
 *  @typedef {[Array<number|undefined>, number?]} ZzfxLayer
 *  @memberof Audio */

/** Generate samples for several ZzFX sounds mixed into one, like a swish and then a click
 *  - Pass the same list to new Sound to play it like any other sound
 *  - Each layer's own randomness is left out, a Sound applies one to the whole so its layers stay in tune
 *  - The layers are added together with no limit, the same as if they were played at once
 *  @param {Array<ZzfxLayer>} layers - Each is [zzfxSound, delay=0], with the delay in seconds
 *  @return {Float32Array} - The audio samples
 *  @memberof Audio
 *  @example
 *  // the second sound starts .1 seconds in
 *  const samples = zzfxLayers([[[1,,440]], [[.5,,880], .1]]); */
function zzfxLayers(layers)
{
    ASSERT(isArray(layers) && layers.length > 0, 'zzfxLayers needs a list of one or more layers');
    const parts = layers.map((layer)=>
    {
        ASSERT(isArray(layer) && isArray(layer[0]), 'each layer must be a list that starts with a zzfx array, ' +
            '[zzfxSound, delay], so a layer with no delay is [zzfxSound]', layer);
        let [zzfxSound, delay=0] = layer;
        ASSERT(isNumber(delay) && delay >= 0, 'layer delay must be positive or zero', delay);

        zzfxSound = zzfxSound.slice(); // copy so we don't mutate the caller's array
        zzfxSound[1] = 0;              // no randomness
        return {samples: zzfxG(...zzfxSound), start: round(delay * audioDefaultSampleRate)};
    });
    const mix = new Float32Array(max(0, ...parts.map(({samples, start})=> start + samples.length)));
    for (const {samples, start} of parts)
        for (let i = samples.length; i--;)
            mix[start + i] += samples[i];
    return mix;
}

/** Generate samples for a ZzFX sound
 *  @param {number}  [volume] - Volume scale (percent)
 *  @param {number}  [randomness] - How much to randomize frequency (percent Hz)
 *  @param {number}  [frequency] - Frequency of sound (Hz)
 *  @param {number}  [attack] - Attack time, how fast sound starts (seconds)
 *  @param {number}  [sustain] - Sustain time, how long sound holds (seconds)
 *  @param {number}  [release] - Release time, how fast sound fades out (seconds)
 *  @param {number}  [shape] - Shape of the sound wave
 *  @param {number}  [shapeCurve] - Squareness of wave (0=square, 1=normal, 2=pointy)
 *  @param {number}  [slide] - How much to slide frequency, 1 is about 500 Hz a second, as ZzFX has it
 *  @param {number}  [deltaSlide] - How much to change slide each second, in the units of slide
 *  @param {number}  [pitchJump] - Frequency of pitch jump (Hz)
 *  @param {number}  [pitchJumpTime] - Time of pitch jump (seconds)
 *  @param {number}  [repeatTime] - Resets some parameters periodically (seconds)
 *  @param {number}  [noise] - How much random noise to add (percent)
 *  @param {number}  [modulation] - Frequency of modulation wave, negative flips phase (Hz)
 *  @param {number}  [bitCrush] - Resamples at a lower frequency in (samples*100)
 *  @param {number}  [delay] - Overlap sound with itself for reverb and flanger effects (seconds)
 *  @param {number}  [sustainVolume] - Volume level for sustain (percent)
 *  @param {number}  [decay] - Decay time, how long to reach sustain after attack (seconds)
 *  @param {number}  [tremolo] - Trembling effect, rate controlled by repeat time (percent)
 *  @param {number}  [filter] - Filter cutoff, positive for HPF, negative for LPF; the cutoff is about twice this in
 *    Hz, as ZzFX has it, and its resonance can take the samples past 1
 *  @return {Float32Array} - The audio samples
 *  @memberof Audio */
function zzfxG
(
    volume = 1,
    randomness = .05,
    frequency = 220,
    attack = 0,
    sustain = 0,
    release = .1,
    shape = 0,
    shapeCurve = 1,
    slide = 0,
    deltaSlide = 0,
    pitchJump = 0,
    pitchJumpTime = 0,
    repeatTime = 0,
    noise = 0,
    modulation = 0,
    bitCrush = 0,
    delay = 0,
    sustainVolume = 1,
    decay = 0,
    tremolo = 0,
    filter = 0
)
{
    // init parameters
    let sampleRate = audioDefaultSampleRate,
        PI2 = PI*2,
        startSlide = slide *= 500 * PI2 / sampleRate / sampleRate,
        startFrequency = frequency *=
            (1 + rand(randomness,-randomness)) * PI2 / sampleRate,
        modOffset = 0, // modulation offset
        repeat = 0,    // repeat offset
        crush = 0,     // bit crush offset
        jump = 1,      // pitch jump timer
        length,        // sample length
        b,             // sample buffer
        t = 0,         // sample time
        i = 0,         // sample index
        s = 0,         // sample value
        r = 1,         // noise seed
        f,             // wave frequency

        // biquad LP/HP filter
        quality = 2, w = PI2 * min(abs(filter), sampleRate/4 - 1) * 2 / sampleRate, // stable below a quarter rate
        cosw = cos(w), alpha = sin(w) / 2 / quality,
        a0 = 1 + alpha, a1 = -2*cosw / a0, a2 = (1 - alpha) / a0,
        b0 = (1 + sign(filter) * cosw) / 2 / a0,
        b1 = -(sign(filter) + cosw) / a0, b2 = b0,
        x2 = 0, x1 = 0, y2 = 0, y1 = 0;

        // scale by sample rate
        const minAttack = 9; // prevent pop if attack is 0
        attack = attack * sampleRate || minAttack;
        decay *= sampleRate;
        sustain *= sampleRate;
        release *= sampleRate;
        delay *= sampleRate;
        deltaSlide *= 500 * PI2 / sampleRate**3;
        modulation *= PI2 / sampleRate;
        pitchJump *= PI2 / sampleRate;
        pitchJumpTime *= sampleRate;
        repeatTime = repeatTime * sampleRate | 0;

    // allocate the full sample buffer up front, much faster than growing an array
    length = attack + decay + sustain + release + delay | 0;
    b = new Float32Array(length > 0 ? length : 0);

    // generate waveform
    for (; i < length; b[i++] = s * volume)                 // sample
    {
        if (!(++crush%(bitCrush*100|0)))                   // bit crush
        {
            s = shape? shape>1? shape>2? shape>3? shape>4? // wave shape
                (t/PI2%1 < shapeCurve/2? 1 : -1) : // 5 square duty
                sin(t**3) :                        // 4 noise
                max(min(tan(t),1),-1):             // 3 tan
                1-(2*t/PI2%2+2)%2:                 // 2 saw
                1-4*abs(round(t/PI2)-t/PI2):       // 1 triangle
                sin(t);                            // 0 sin

            s = (repeatTime ?
                    1 - tremolo + tremolo*sin(PI2*i/repeatTime) // tremolo
                    : 1) *
                (shape>4?s:sign(s)*abs(s)**shapeCurve) * // shape curve
                (i < attack ? i/attack :                 // attack
                i < attack + decay ?                     // decay
                1-((i-attack)/decay)*(1-sustainVolume) : // decay falloff
                i < attack  + decay + sustain ?          // sustain
                sustainVolume :                          // sustain volume
                i < length - delay ?                     // release
                (length - i - delay)/release *           // release falloff
                sustainVolume :                          // release volume
                0);                                      // post release

            s = delay ? s/2 + (delay > i ? 0 :           // delay
                (i<length-delay? 1 : (length-i)/delay) * // release delay
                b[i-delay|0]/2/(volume||1)) : s;         // sample delay, stored samples are 0 at volume 0

            if (filter)                                  // apply filter
                s = y1 = b2*x2 + b1*(x2=x1) + b0*(x1=s) - a2*y2 - a1*(y2=y1);
        }

        f = (frequency += slide += deltaSlide) *// frequency
            cos(modulation*modOffset++);        // modulation
        t += f + f*noise*((r=r*48271%2147483647)/2**30-1); // noise, MINSTD random

        if (jump && ++jump > pitchJumpTime)     // pitch jump
        {
            frequency += pitchJump;             // apply pitch jump
            startFrequency += pitchJump;        // also apply to start
            jump = 0;                           // stop pitch jump time
        }

        if (repeatTime && !(++repeat % repeatTime)) // repeat
        {
            frequency = startFrequency;   // reset frequency
            slide = startSlide;           // reset slide
            jump ||= 1;                   // reset pitch jump time
        }
    }

    return b; // return sample buffer
}
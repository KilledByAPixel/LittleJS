import { test } from 'node:test';
import assert from 'node:assert/strict';

// Layered ZzFX sounds: several sounds mixed into one, each after its delay.
// This file turns headless mode off, against a Web Audio stub whose buffers keep their samples.

const ctxProto = globalThis.AudioContext.prototype;
ctxProto.createBuffer = function(channelCount, length)
{
    const channels = Array.from({length: channelCount}, ()=> new Float32Array(length));
    return { numberOfChannels: channelCount, length, getChannelData: (i)=> channels[i] };
};

const LJS = await import('../dist/littlejs.esm.js?zzfx-layers');
LJS.setHeadlessMode(false);
const rate = LJS.audioDefaultSampleRate;

const low = [1, 0, 220, 0, .1, .1], high = [.5, 0, 880, 0, .05, .05];

// the mix written out plainly, to check against
function expectedMix(a, b, start)
{
    const mix = new Float32Array(Math.max(a.length, b.length + start));
    a.forEach((s, i)=> mix[i] += s);
    b.forEach((s, i)=> mix[i + start] += s);
    return mix;
}

test('zzfxLayers mixes each layer in after its delay', () =>
{
    const a = LJS.zzfxG(...low), b = LJS.zzfxG(...high);

    // one that ends inside the first, then one that runs on past its end
    for (const delay of [.05, .18])
    {
        const mix = LJS.zzfxLayers([[low], [high, delay]]);
        assert.ok(mix instanceof Float32Array);
        assert.deepEqual(mix, expectedMix(a, b, Math.round(delay*rate)));
    }

    // the first layer can start late too
    const late = LJS.zzfxLayers([[low, .1]]);
    assert.equal(late.length, a.length + .1*rate);
    assert.ok(late.subarray(0, .1*rate).every((s)=> !s), 'silent until its delay');
    assert.deepEqual(late.slice(.1*rate), a);
});

test('zzfxLayers leaves out each layer\'s own randomness and does not change the arrays', () =>
{
    const random = [1, .5, 220, 0, .1, .1], sparse = [, , 880];
    const mix = LJS.zzfxLayers([[random], [sparse, .05]]);
    assert.deepEqual(mix, LJS.zzfxLayers([[random], [sparse, .05]]), 'the same each time');
    assert.deepEqual(mix, expectedMix(LJS.zzfxG(1, 0, 220, 0, .1, .1), LJS.zzfxG(1, 0, 880), .05*rate));
    assert.equal(random[1], .5);
    assert.ok(!(1 in sparse));
});

test('a Sound takes a list of layers as one sound', () =>
{
    const layers = [[low], [high, .18]];
    const sound = new LJS.Sound(layers, .1, 30);
    const mix = LJS.zzfxLayers(layers);
    assert.ok(sound.isLoaded());
    assert.equal(sound.sampleChannels.length, 1);
    assert.deepEqual(sound.sampleChannels[0], mix);
    assert.equal(sound.getDuration(), mix.length/rate);
    assert.equal(sound.range, 30);
});

test('a layered Sound\'s randomness is the one given, or its first layer\'s', () =>
{
    const a = [1, .2, 220], b = [1, .7, 440];
    assert.equal(new LJS.Sound([[a], [b]], 0).randomness, 0);
    assert.equal(new LJS.Sound([[a], [b]], .3).randomness, .3);
    assert.equal(new LJS.Sound([[a], [b]]).randomness, .2);
    assert.equal(new LJS.Sound([[[1, , 220]], [b]]).randomness, .05);
});

test('a plain zzfx array still makes the samples zzfxG does', () =>
{
    const sparse = [, .1, 440, .05, , .2, , , , 30, , , , 2, , , , .3, .03];
    const plain = sparse.slice();
    plain[1] = 0;
    assert.deepEqual(new LJS.Sound(sparse).sampleChannels[0], LJS.zzfxG(...plain));
    assert.deepEqual(new LJS.Sound([]).sampleChannels[0], LJS.zzfxG(1, 0));
    assert.equal(sparse[1], .1);
});

test('layers written wrong are caught in a debug build', () =>
{
    const assertWas = console.assert;
    let failed;
    console.assert = (ok)=> { ok || (failed = true); };
    const asserts = (layers)=>
    {
        failed = false;
        try { LJS.zzfxLayers(layers); } catch { }
        return failed;
    };
    try
    {
        assert.ok(asserts([low, high]), 'zzfx arrays not each wrapped as a layer');
        assert.ok(asserts([[low], [high, -1]]), 'a negative delay');
        assert.ok(!asserts([[low], [high, .1]]));
    }
    finally { console.assert = assertWas; }
});

test('a layer list written wrong fails with an assert that says why, not an error from inside', () =>
{
    const assertWas = console.assert;
    console.assert = ()=> {};
    const error = (make)=>
    {
        try { make(); } catch (e) { return e.message; }
    };
    try
    {
        for (const [name, make] of [
            ['no layers',                       ()=> LJS.zzfxLayers([])],
            ['an empty layer',                  ()=> LJS.zzfxLayers([[]])],
            ['a layer that is not a list',      ()=> LJS.zzfxLayers([[low], .1])],
            ['a Sound with an empty layer',     ()=> new LJS.Sound([[]])],
            ['a Sound with a layer not a list', ()=> new LJS.Sound([[low], .1])],
        ])
            assert.match(error(make) ?? 'no error', /^Assert failed/, name);
    }
    finally { console.assert = assertWas; }
});

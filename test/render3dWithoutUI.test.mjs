import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// the 3D camera controls ask the UI plugin whether a press is on its widgets, and a build without the UI plugin has no
// uiSystem declared at all, which optional chaining does not cover: the check is run where the name was never declared

test('a camera control asks about a press over the UI with no UI plugin in the build', () =>
{
    const source = fs.readFileSync('plugins/render3dExtras.js', 'utf8');
    const start = source.indexOf('const render3DUIHasPress');
    assert.ok(start >= 0, 'render3DUIHasPress is in render3dExtras.js');
    const statement = source.slice(start, source.indexOf(';', start) + 1);
    const context = vm.createContext({});
    vm.runInContext(statement.replace('const ', 'var '), context);
    assert.equal(vm.runInContext('render3DUIHasPress(0)', context), false);
    assert.equal(vm.runInContext('render3DUIHasPress(2)', context), false);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from './vmEngine.mjs';
import { exportGLB, parseGLTF, Mesh, buildBox, buildGrid, buildSphere, vec2, vec3, rgb, hsl, RED } from
    '../dist/littlejs.esm.js';

// glTF export: what exportGLB writes, parseGLTF reads back as the same mesh

// a mesh's triangles as text, each its corners' places and normals counter clockwise from the front, started at its
// smallest corner so the winding is kept, sorted, so two meshes of the same triangles give the same list
function triangles(mesh)
{
    const m = new Mesh().combine(mesh).toIndexed(), at = (v)=> v.x.toFixed(4) + ',' + v.y.toFixed(4) + ',' + v.z.toFixed(4);
    const list = [];
    for (let t = 0; t < m.indices.length; t += 3)
    {
        const corners = [0, 1, 2].map((k)=> { const i = m.indices[t + k]; return at(m.points[i]) + '/' + at(m.normals[i]); });
        const first = corners.indexOf([...corners].sort()[0]);
        list.push([0, 1, 2].map((k)=> corners[(first + k) % 3]).join(' '));
    }
    return list.sort();
}

// the JSON chunk of a GLB
function glbJSON(bytes)
{
    const view = new DataView(bytes);
    assert.equal(view.getUint32(0, true), 0x46546C67, 'glTF magic');
    assert.equal(view.getUint32(4, true), 2, 'version 2');
    assert.equal(view.getUint32(8, true), bytes.byteLength, 'total length');
    const length = view.getUint32(12, true);
    assert.equal(view.getUint32(16, true), 0x4E4F534A, 'JSON first');
    return JSON.parse(new TextDecoder().decode(bytes.slice(20, 20 + length)));
}

const near = (a, b, msg)=> assert.ok(Math.abs(a - b) < 1/255 + 1e-6, `${msg} ${a} vs ${b}`);
const nearColor = (a, b, msg)=> { near(a.r, b.r, msg + ' r'); near(a.g, b.g, msg + ' g'); near(a.b, b.b, msg + ' b');
    near(a.a, b.a, msg + ' a'); };
const triangle = [vec3(0, 0, 0), vec3(1, 0, 0), vec3(0, 1, 0)];

test('a box exports and loads back as the same triangles', async ()=>
{
    const box = buildBox(1), bytes = await exportGLB(box);
    const model = await parseGLTF(bytes);
    assert.equal(model.parts.length, 1);
    assert.deepEqual(triangles(model.parts[0].mesh), triangles(box));
    const json = glbJSON(bytes);
    assert.equal(json.asset.version, '2.0');
    assert.match(json.asset.generator, /^LittleJS /);
    assert.ok(json.accessors[json.meshes[0].primitives[0].attributes.POSITION].min, 'positions have min and max');
});

test('vertex colors and the color come back as they were', async ()=>
{
    const colors = [hsl(0, 1, .5), rgb(.5, .5, .5), rgb(0, .2, 1, .5)];
    const mesh = new Mesh().addTriangles(triangle, [0, 1, 2], vec3(0, 0, 1), undefined, colors);
    const part = (await parseGLTF(await exportGLB(mesh, undefined, rgb(.25, .5, 1)))).parts[0];
    part.mesh.colors.forEach((c, i)=> nearColor(c, colors[i], 'vertex ' + i));
    nearColor(part.color, rgb(.25, .5, 1), 'color');
    assert.equal(part.transparent, false);

    const seeThrough = (await parseGLTF(await exportGLB(mesh, undefined, rgb(.25, .5, 1, .5)))).parts[0];
    nearColor(seeThrough.color, rgb(.25, .5, 1, .5), 'translucent color');
    assert.equal(seeThrough.transparent, true);
    const blended = (await parseGLTF(await exportGLB({mesh, transparent: true}))).parts[0];
    assert.equal(blended.transparent, true, 'transparent part');
});

test('single values for normals, uvs and colors fill every vertex', async ()=>
{
    const mesh = new Mesh().addTriangles(triangle, [0, 1, 2], vec3(0, 0, 1), vec2(.5), RED);
    const part = (await parseGLTF(await exportGLB(mesh))).parts[0];
    assert.equal(part.mesh.points.length, 3);
    for (let i = 0; i < 3; ++i)
    {
        assert.deepEqual([part.mesh.normals[i].x, part.mesh.normals[i].y, part.mesh.normals[i].z], [0, 0, 1]);
        assert.deepEqual([part.mesh.uvs[i].x, part.mesh.uvs[i].y], [.5, .5]);
        nearColor(part.mesh.colors[i], RED, 'vertex ' + i);
    }
});

test('a mesh over 65535 vertices writes 32 bit indices', async ()=>
{
    const grid = buildGrid(vec2(1), 300), bytes = await exportGLB(grid), json = glbJSON(bytes);
    const primitive = json.meshes[0].primitives[0];
    assert.ok(json.accessors[primitive.attributes.POSITION].count > 65535, 'over 65535 vertices');
    assert.equal(json.accessors[primitive.indices].componentType, 5125);
    const loaded = (await parseGLTF(bytes)).parts[0].mesh;
    assert.equal(loaded.indices.length, new Mesh().combine(grid).toIndexed().indices.length);
});

test('a small mesh writes 16 bit indices', async ()=>
{
    const json = glbJSON(await exportGLB(buildBox()));
    assert.equal(json.accessors[json.meshes[0].primitives[0].indices].componentType, 5123);
});

test('double sided writes a double sided material', async ()=>
{
    const mesh = buildBox();
    mesh.doubleSided = true;
    assert.equal((await parseGLTF(await exportGLB(mesh))).parts[0].mesh.doubleSided, true);
    assert.equal((await parseGLTF(await exportGLB(buildBox()))).parts[0].mesh.doubleSided, false);
});

test('the mesh given is not changed', async ()=>
{
    const sphere = buildSphere(), points = sphere.points.length;
    await exportGLB(sphere);
    assert.equal(sphere.indices, undefined, 'still a strip');
    assert.equal(sphere.points.length, points);
});

test('an empty part among others is skipped', async ()=>
{
    const degenerate = new Mesh().addStrip([vec3(1), vec3(1), vec3(1)]);
    const model = await parseGLTF(await exportGLB([{mesh: buildBox()}, {mesh: new Mesh()}, {mesh: degenerate}]));
    assert.equal(model.parts.length, 1);
});

test('nothing to write asserts', async ()=>
{
    await assert.rejects(exportGLB([]));
    await assert.rejects(exportGLB(new Mesh()));
    await assert.rejects(exportGLB([{mesh: new Mesh()}, {mesh: new Mesh()}]));
});

test('a list of parts writes a node and material for each', async ()=>
{
    const bytes = await exportGLB([{mesh: buildBox(), color: RED}, {mesh: buildSphere()}]), json = glbJSON(bytes);
    assert.equal(json.meshes.length, 2);
    assert.equal(json.nodes.length, 2);
    assert.equal(json.materials.length, 2);
    assert.deepEqual(json.scenes[json.scene].nodes, [0, 1]);
    const model = await parseGLTF(bytes);
    assert.equal(model.parts.length, 2);
    nearColor(model.parts[0].color, RED, 'first part color');
});

test('a release build writes an empty scene for nothing', async ()=>
{
    const { run } = loadEngine({ TextEncoder, TextDecoder, DataView, ArrayBuffer, Uint16Array, Uint32Array,
        Float32Array, Uint8Array }, '', 'littlejs.release.js');
    const bytes = await run('exportGLB([])'), json = glbJSON(bytes);
    assert.deepEqual(json.scenes, [{nodes: []}]);
    assert.equal(json.accessors, undefined);
    assert.equal((await parseGLTF(bytes)).parts.length, 0);
});

test('a release build leaves out a part with no mesh and writes the rest', async ()=>
{
    const { run } = loadEngine({ TextEncoder, TextDecoder, DataView, ArrayBuffer, Uint16Array, Uint32Array,
        Float32Array, Uint8Array }, '', 'littlejs.release.js');
    const bytes = await run('exportGLB([undefined, {}, {mesh: buildBox()}])');
    assert.equal(glbJSON(bytes).meshes.length, 1);
});

test('saveGLB downloads the bytes exportGLB makes, named as a .glb', async ()=>
{
    const saved = [];
    const { run } = loadEngine({ TextEncoder, TextDecoder, DataView, ArrayBuffer, Uint16Array, Uint32Array, Float32Array,
        Uint8Array, Blob, URL: { createObjectURL: (blob)=> (saved.push({blob}), 'blob:test') } });
    run('saveDataURL = (url, name)=> { savedForTest(url, name); }');
    run('globalThis').savedForTest = (url, name)=> Object.assign(saved.at(-1), {url, name});
    await run(`saveGLB(buildBox(), 'ship')`);
    await run(`saveGLB(buildBox(), 'ship.v2')`);
    await run(`saveGLB(buildBox(), 'ship.GLB')`);
    await run(`saveGLB(buildBox(), 'myglb')`);
    await run(`saveGLB(buildBox())`);
    assert.deepEqual(saved.map((s)=> s.name), ['ship.glb', 'ship.v2.glb', 'ship.GLB', 'myglb.glb', 'model.glb']);
    assert.equal(saved[0].url, 'blob:test');
    const bytes = await run('exportGLB(buildBox())');
    assert.equal(saved[0].blob.size, bytes.byteLength);
    assert.equal(saved[0].blob.type, 'model/gltf-binary');
});

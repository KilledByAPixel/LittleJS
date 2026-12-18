import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { bakeObjects3D, exportGLB, parseGLTF, Render3DPlugin, EngineObject3D, InstancedMesh3D, VoxelMap, Mesh,
    TextureInfo, MeshCollider, buildBox, buildGrid, vec2, vec3, tile, rgb, RED, BLUE, WHITE, PI, engineObjects,
    RENDER3D_VERTEX_FLOATS } from
    '../dist/littlejs.esm.js';

// bakeObjects3D: 3D objects into the parts exportGLB writes, each where it is in the world with its tint

new Render3DPlugin;
afterEach(()=> { for (const o of [...engineObjects]) o.destroy(true); });

const near = (a, b, msg)=> assert.ok(Math.abs(a - b) < 1e-5, `${msg || ''} ${a} vs ${b}`);
const bounds = (mesh)=> mesh.getBounds();
const nearVec = (v, x, y, z, msg)=> { near(v.x, x, msg + ' x'); near(v.y, y, msg + ' y'); near(v.z, z, msg + ' z'); };
const sameColor = (a, b)=> Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) + Math.abs(a.a - b.a) < 1e-5;
const triangleCount = (mesh)=> new Mesh().combine(mesh).toIndexed().indices.length / 3;
// a texture with no image to load, 64 pixels square, so tiles of it have places headless
const sheet = ()=> new TextureInfo({width: 64, height: 64}, false);

test('two objects bake into world space with their tints', ()=>
{
    const a = new EngineObject3D(vec3(2, 0, 0), buildBox(1), undefined, RED);
    a.rotation3D = vec3(0, PI / 2, 0);
    a.scale3D = vec3(2, 1, 1);
    new EngineObject3D(vec3(), buildBox(1), undefined, BLUE);
    const parts = bakeObjects3D();
    assert.equal(parts.length, 1);
    const {min, max} = bounds(parts[0].mesh);
    // the turned box is 1 along x and 2 along z, at x 2; the other the unit box at the origin
    nearVec(min, -.5, -.5, -1, 'min');
    nearVec(max, 2.5, .5, 1, 'max');
    const colors = parts[0].mesh.colors;
    assert.ok(colors.some((c)=> sameColor(c, RED)) && colors.some((c)=> sameColor(c, BLUE)), 'red and blue');
    assert.ok(sameColor(parts[0].color || WHITE, WHITE), 'the tint is in the vertex colors');
});

test('objects on two tiles make two parts, each with its tile', ()=>
{
    const texture = sheet(), t0 = tile(0, 16, texture), t1 = tile(1, 16, texture);
    new EngineObject3D(vec3(), buildBox(), t0);
    new EngineObject3D(vec3(3), buildBox(), t1);
    new EngineObject3D(vec3(6), buildBox(), tile(1, 16, texture));
    const parts = bakeObjects3D();
    assert.equal(parts.length, 2);
    assert.deepEqual(parts.map((p)=> p.tileInfo.pos.x).sort(), [0, 16]);
    assert.equal(parts.find((p)=> p.tileInfo.pos.x === 16).mesh.points.length > 0, true);
});

test('a texture set as an object\'s tile bakes with it, in one part with its whole tile', ()=>
{
    const texture = sheet();
    new EngineObject3D(vec3(), buildBox(), texture);
    new EngineObject3D(vec3(3), buildBox()).tileInfo = texture;
    const parts = bakeObjects3D();
    assert.equal(parts.length, 1);
    assert.ok(parts[0].tileInfo, 'the texture is kept');
});

test('a mirrored object keeps its faces outward', ()=>
{
    const o = new EngineObject3D(vec3(5, 0, 0), buildBox(1));
    o.scale3D = vec3(-1, 1, 1);
    const mesh = new Mesh().combine(bakeObjects3D()[0].mesh).toIndexed(), p = mesh.points, i = mesh.indices;
    for (let t = 0; t < i.length; t += 3)
    {
        const a = p[i[t]], b = p[i[t + 1]], c = p[i[t + 2]];
        const normal = b.subtract(a).cross(c.subtract(a)), middle = a.add(b).add(c).scale(1 / 3);
        assert.ok(normal.dot(middle.subtract(vec3(5, 0, 0))) > 0, 'triangle ' + t / 3 + ' faces out');
    }
});

test('single sided and double sided meshes stay in separate parts', ()=>
{
    new EngineObject3D(vec3(), buildBox());
    const grid = buildGrid(vec2(4));
    grid.doubleSided = true;
    new EngineObject3D(vec3(0, -1, 0), grid);
    const parts = bakeObjects3D();
    assert.equal(parts.length, 2);
    assert.deepEqual(parts.map((p)=> !!p.mesh.doubleSided).sort(), [false, true]);
});

test('a transparent object goes in a part of its own, marked transparent', ()=>
{
    new EngineObject3D(vec3(), buildBox());
    new EngineObject3D(vec3(2), buildBox()).transparent = true;
    const parts = bakeObjects3D();
    assert.deepEqual(parts.map((p)=> !!p.transparent).sort(), [false, true]);
});

test('a glTF model bakes once with its owner tint, passed alone or with every object', async ()=>
{
    const model = await parseGLTF(await exportGLB(buildBox(1), undefined, RED));
    const object = model.createObject(vec3(5, 0, 0));
    object.color = rgb(.5, .5, .5);
    for (const parts of [bakeObjects3D([object]), bakeObjects3D()])
    {
        assert.equal(parts.length, 1);
        assert.equal(triangleCount(parts[0].mesh), 12, 'the box once');
        nearVec(bounds(parts[0].mesh).min, 4.5, -.5, -.5, 'where the object is');
        assert.ok(parts[0].mesh.colors.every((c)=> sameColor(c, rgb(.5, 0, 0))), 'red tinted by the model');
    }
});

test('a child is baked where it is in the world, with its parent once', ()=>
{
    const parent = new EngineObject3D(vec3(10, 0, 0), buildBox(1));
    const child = new EngineObject3D(vec3(), buildBox(1));
    parent.addChild(child);
    child.pos3D = vec3(0, 2, 0);
    for (const parts of [bakeObjects3D([parent]), bakeObjects3D()])
    {
        assert.equal(triangleCount(parts[0].mesh), 24, 'two boxes');
        nearVec(bounds(parts[0].mesh).max, 10.5, 2.5, .5, 'the child above');
    }
});

test('a voxel map bakes its blocks where they are, solid and transparent apart', ()=>
{
    const texture = sheet(), map = new VoxelMap(vec3(10, 0, 0), vec3(4), tile(0, 16, texture));
    map.setBlockType(1, 1);
    map.setBlockType(2, 2, {transparent: true});
    map.setVoxel(vec3(0, 0, 0), 1);
    map.setVoxel(vec3(2, 0, 0), 2);
    map.color = rgb(1, .5, 1);
    const parts = bakeObjects3D([map]);
    assert.equal(parts.length, 2);
    const solid = parts.find((p)=> !p.transparent), glass = parts.find((p)=> p.transparent);
    nearVec(bounds(solid.mesh).min, 10, 0, 0, 'solid block min');
    nearVec(bounds(solid.mesh).max, 11, 1, 1, 'solid block max');
    nearVec(bounds(glass.mesh).min, 12, 0, 0, 'transparent block');
    assert.ok(solid.mesh.colors.every((c)=> sameColor(c, rgb(1, .5, 1))), 'tinted by the map');
    assert.equal(solid.tileInfo.textureInfo, texture, 'the whole sheet');
    nearVec(vec3(solid.tileInfo.size.x, solid.tileInfo.size.y, 0), 64, 64, 0, 'the whole sheet');
});

test('a voxel map changed since it last drew bakes as it is now', ()=>
{
    const map = new VoxelMap(vec3(), vec3(4), tile(0, 16, sheet()));
    map.setBlockType(1, 1);
    map.setVoxel(vec3(0, 0, 0), 1);
    assert.equal(triangleCount(bakeObjects3D([map])[0].mesh), 12);
    map.setVoxel(vec3(3, 0, 0), 1);
    assert.equal(triangleCount(bakeObjects3D([map])[0].mesh), 24, 'the new block');
});

test('a destroyed object, an instanced mesh and an object with no mesh are left out', ()=>
{
    new EngineObject3D(vec3(), buildBox());
    new EngineObject3D(vec3(3), buildBox()).destroy();
    new InstancedMesh3D(buildBox(), 4);
    new EngineObject3D(vec3(6));
    const parts = bakeObjects3D();
    assert.equal(parts.length, 1);
    assert.equal(triangleCount(parts[0].mesh), 12);
});

test('a mesh made with setVertexData is left out, with no assert, and the rest baked', ()=>
{
    new EngineObject3D(vec3(), buildBox());
    const generated = new Mesh().setVertexData(new Float32Array(3 * RENDER3D_VERTEX_FLOATS), new Uint16Array([0, 1, 2]));
    new EngineObject3D(vec3(3), generated);
    const parts = bakeObjects3D();
    assert.equal(parts.length, 1);
    assert.equal(triangleCount(parts[0].mesh), 12);
});

test('a mesh collider, which draws nothing, is left out, and its visible object baked once', ()=>
{
    // as the MeshCollider short and level3DAddMesh with meshCollision set them up: the collider beside or under the
    // object that shows the same mesh
    const mesh = buildBox(2), shown = new EngineObject3D(vec3(), mesh);
    new MeshCollider(mesh);
    shown.addChild(new MeshCollider(mesh));
    for (const parts of [bakeObjects3D(), bakeObjects3D([shown])])
    {
        assert.equal(parts.length, 1);
        assert.equal(triangleCount(parts[0].mesh), 12, 'the box once');
    }
});

test('bake then export loads back with the same triangle count', async ()=>
{
    new EngineObject3D(vec3(), buildBox(), undefined, RED);
    new EngineObject3D(vec3(3), buildBox(2), undefined, BLUE);
    const model = await parseGLTF(await exportGLB(bakeObjects3D()));
    assert.equal(model.parts.length, 1);
    assert.equal(model.parts[0].mesh.indices.length / 3, 24);
});

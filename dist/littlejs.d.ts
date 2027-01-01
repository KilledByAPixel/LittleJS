declare module "littlejsengine" {
    /**
     * - Update or render function for a plugin
     */
    export type PluginCallback = () => void;
    /**
     * - Called after the engine starts, can be async
     */
    export type GameInitCallback = () => void | Promise<void>;
    /**
     * - Draws the loading screen on mainContext, each frame while the game loads
     */
    export type LoadingScreenCallback = (progress: number) => void;
    /**
     * - Update or render function for the game
     */
    export type GameCallback = () => void;
    /**
     * - Function that processes an object
     */
    export type ObjectCallbackFunction = (object: EngineObject) => void;
    /**
     * - Checks if a position is colliding
     */
    export type LineTestFunction = (pos: Vector2) => unknown;
    /**
     * - A function that draws to a 2D canvas context
     */
    export type Canvas2DDrawFunction = (context: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D) => void;
    /**
     * Padding for each side of a rectangle, the sides left out are 0
     */
    export type CameraFitSides = {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    /**
     * Where a touch gamepad button is on screen, its size and how visible it is
     */
    export type TouchGamepadButtonPos = {
        /**
         * - Its center in screen space, as mousePosScreen
         */
        pos: Vector2;
        /**
         * - Its diameter in screen pixels
         */
        size: number;
        /**
         * - How visible the gamepad is now, 0 when it has faded out, up to touchGamepadAlpha, 1 in the
         * debug gamepad view
         */
        alpha: number;
    };
    /**
     * Anything with input and output audio nodes, like an effect from the audio effects plugin
     */
    export type AudioEffectNodes = {
        input: AudioNode;
        output: AudioNode;
    };
    /**
     * - Function called when a sound ends
     */
    export type AudioEndedCallback = (source: AudioBufferSourceNode) => void;
    /**
     * One layer of a layered ZzFX sound: its ZzFX parameters and seconds until it starts
     */
    export type ZzfxLayer = [Array<number | undefined>, number?];
    /**
     * - Decides whether a tile counts as solid for a collision test or raycast
     */
    export type TileCollisionCallback = (tileData: number, pos: Vector2) => boolean;
    /**
     * - Function that processes a medal
     */
    export type MedalCallbackFunction = (medal: Medal) => void;
    /**
     * A value of postProcess.values: a number, a list of 2 to 4 numbers, a Color, a vector or a typed array
     */
    export type PostProcessValue = number | Array<number> | Color | Vector2 | Vector3 | Float32Array;
    /**
     * Where and how hard two objects hit, given to beginContact
     */
    export type Box2dContact = {
        /**
         * - Where they touched in world space, between the two points of a flat
         *   landing, toward the one pushed harder; undefined for a sensor
         */
        point: Vector2 | undefined;
        /**
         * - The other object's surface normal where they touched, pointing toward
         *   this object; undefined for a sensor
         */
        normal: Vector2 | undefined;
        /**
         * - An estimate of how hard they hit: the impulse that stops them closing, from the mass
         *   and inertia of both where they touched, times 1 + restitution; mass times world units
         *   per second, 0 for a sensor
         */
        impulse: number;
    };
    /**
     * A frame of an atlas, as parseAtlas reads it, in pixels
     */
    export type AtlasFrame = {
        /**
         * - Its name in the atlas, without the file extension
         */
        name: string;
        /**
         * - Its place in the image
         */
        pos: Vector2;
        /**
         * - Its size in the image, trimmed
         */
        size: Vector2;
        /**
         * - Where the trimmed frame sits in the untrimmed one
         */
        offset: Vector2;
        /**
         * - Its size before it was trimmed
         */
        sourceSize: Vector2;
        /**
         * - The packer turned it
         */
        rotated: boolean;
        /**
         * - Its number in an animation named like run_0, run_1
         */
        groupIndex?: number;
        /**
         * - Seconds it shows for in an animation, from an Aseprite sheet
         */
        duration?: number;
    };
    /**
     * The draw state a batch was drawn under, as render3DCaptureBatchState takes it: the fields of RENDER3D_STATE_FIELDS
     * and the version it was taken at
     */
    export type Render3DBatchState = {
        blend: boolean;
        additive: boolean;
        depthTest: boolean;
        depthWrite: boolean;
        cullBackFaces: boolean;
        mirrored: boolean;
        lighting: boolean;
        emissive: number;
        receiveShadow: boolean;
        specular: number;
        pixelated: boolean;
        shader: Shader | undefined;
        normalMap: TextureInfo | TileInfo | undefined;
        normalScale: number;
        shininess: number;
        reflectivity: number;
        emissiveMap: TextureInfo | TileInfo | undefined;
        emissiveMapColor: Color;
        environmentMap: CubeMap | undefined;
        roundLighting: boolean;
        version: number;
    };
    /**
     * A part of a lens flare
     */
    export type LensFlareElement = {
        /**
         * - Where along the line: 0 the sun, 1 the middle of the screen, 2 as far past it
         */
        at: number;
        /**
         * - How big across, as a part of the screen's height, a vector for a part wider
         * than it is tall
         */
        size: number | Vector2;
        /**
         * - Its color, the alpha how bright
         */
        color: Color;
        /**
         * - A glow when left out
         */
        shape?: "glow" | "disc" | "ring" | "hex" | "streak" | "star";
        /**
         * - A tile of the game's own to draw in place of a shape, best white on clear
         */
        tileInfo?: TileInfo;
        /**
         * - How far it is turned, in radians
         */
        angle?: number;
    };
    /**
     * An effect: what particleEffect plays, the designer edits and a library file holds; plain data, so it saves as JSON
     */
    export type ParticleEffect = {
        /**
         * - Its name, any case, 'Effect' when not given
         */
        name?: string;
        /**
         * - What it sets on an emitter, each one left out taking its default
         */
        settings: ParticleEffectSettings;
        /**
         * - Pushes on every particle every update
         */
        behaviors?: ParticleEffectBehavior[];
    };
    /**
     * An effect as particleEffectsAdd takes it, its settings left out for every default
     */
    export type ParticleEffectInput = Omit<ParticleEffect, 'settings'> & {
        settings?: ParticleEffectSettings;
    };
    /**
     * A behavior an effect uses, by name, with how strong it is
     */
    export type ParticleEffectBehavior = {
        /**
         * - One of particleEffectBehaviors, or one added with particleEffectsAddBehavior
         */
        name: string;
        /**
         * - How strong, the behavior's own value when not given
         */
        strength?: number;
    };
    /**
     * The settings of an effect, each optional, the default when left out; colors are a Color or [r, g, b, a], and an
     * effect that comes back sanitized has them as channels; a test checks this list against particleEffectSettings
     */
    export type ParticleEffectSettings = {
        /**
         * - Particles per second, 0 emits none
         */
        emitRate?: number;
        /**
         * - Seconds to emit for, 0 is forever
         */
        emitTime?: number;
        /**
         * - Diameter, or width when rectangular
         */
        emitSize?: number;
        /**
         * - Rectangle emitter, off is a circle
         */
        emitRect?: boolean;
        /**
         * - Rectangle height
         */
        emitHeight?: number;
        /**
         * - Half angle particles move in, PI is all ways
         */
        emitConeAngle?: number;
        /**
         * - Emitter angle, 0 points up
         */
        angle?: number;
        /**
         * - Seconds each particle lives
         */
        particleTime?: number;
        /**
         * - Size at the start of life
         */
        sizeStart?: number;
        /**
         * - Size at the end of life
         */
        sizeEnd?: number;
        /**
         * - Share of life spent fading in and out
         */
        fadeRate?: number;
        /**
         * - How much each particle varies
         */
        randomness?: number;
        /**
         * - Half angle of start rotation, PI is any
         */
        particleConeAngle?: number;
        /**
         * - Stretch along the motion, 0 is off
         */
        trailScale?: number;
        /**
         * - Glow with additive blending
         */
        additive?: boolean;
        /**
         * - Start color, each particle picks between A and B
         */
        colorStartA?: number[] | Color;
        /**
         * - Second start color
         */
        colorStartB?: number[] | Color;
        /**
         * - End color, each particle picks between A and B
         */
        colorEndA?: number[] | Color;
        /**
         * - Second end color
         */
        colorEndB?: number[] | Color;
        /**
         * - Pick along A to B, off picks each channel
         */
        randomColorLinear?: boolean;
        /**
         * - Start speed, world units per frame
         */
        speed?: number;
        /**
         * - Spin speed, radians per frame
         */
        angleSpeed?: number;
        /**
         * - Speed kept each frame, 1 keeps it all
         */
        damping?: number;
        /**
         * - Spin kept each frame
         */
        angleDamping?: number;
        /**
         * - How much gravity pulls
         */
        gravityScale?: number;
        /**
         * - Its own fall each frame, the same in any game
         */
        gravity?: number;
        /**
         * - Share of emitter motion passed on
         */
        velocityInheritance?: number;
        /**
         * - Particles move with the emitter
         */
        localSpace?: boolean;
        /**
         * - Hit tiles
         */
        collideLevel?: boolean;
        /**
         * - Bounce when hitting tiles
         */
        restitution?: number;
        /**
         * - Speed kept sliding along tiles
         */
        friction?: number;
        /**
         * - Built-in shape: dot, soft, glow, smoke, spark, square, triangle, ring, star or
         * plus, '' uses the tile; any string, so a library read from JSON passes, a name it does not know drawing the
         * default
         */
        shape?: string;
        /**
         * - Tile in texture 0 when no shape, -1 is untextured
         */
        tileIndex?: number;
        /**
         * - Tile size in texture pixels
         */
        tileSize?: number;
        /**
         * - Pixels of padding around each tile
         */
        tilePadding?: number;
    };
    /**
     * What a play of an effect can change: any setting, replacing the effect's own for this play, and scale, which grows
     * the whole effect, the built-ins fitting a one unit object at 1; hue, which turns its colors around the color wheel,
     * 1 all the way; saturation, which multiplies it, 0 gray; angle, its direction, 0 up; tileInfo, the game's own art in
     * place of the shape, tinted by its colors, a TextureInfo drawn whole; and in 3D flatten, a flat spawn area across
     * the way it emits, and roundLighting, each particle lit as a ball, bright on the side toward each light; emitSize
     * may be a vec2, a rectangle; shape is one of the built-in names, so a misspelled one is caught, where an effect's
     * settings, read from JSON, take any string
     */
    export type ParticleEffectOptions = Omit<ParticleEffectSettings, 'emitSize' | 'shape'> & {
        scale?: number;
        hue?: number;
        saturation?: number;
        angle?: number;
        tileInfo?: TileInfo | TextureInfo;
        flatten?: boolean;
        roundLighting?: boolean;
        emitSize?: number | Vector2;
        shape?: '' | 'dot' | 'soft' | 'glow' | 'smoke' | 'spark' | 'square' | 'triangle' | 'ring' | 'star' | 'plus';
    };
    /**
     * A piece of what exportGLB writes: a mesh with its material, one mesh and node of the file each
     * - A GLTFPart of a loaded model is one too, its textureInfo read when it has no tileInfo
     */
    export type GLTFExportPart = {
        /**
         * - The geometry, as a strip or indexed, left as it is
         */
        mesh: Mesh;
        /**
         * - Its texture, the mesh's uvs across the tile, as an object draws it
         */
        tileInfo?: TileInfo | TextureInfo;
        /**
         * - A GLTFPart's texture, its uvs across the whole image
         */
        textureInfo?: TextureInfo;
        /**
         * - The material's color, multiplies the vertex colors
         */
        color?: Color;
        /**
         * - Blended, as the transparent stage draws it; a color with alpha under 1 is too
         */
        transparent?: boolean;
        /**
         * - Hard edged texture pixels
         */
        pixelated?: boolean;
    };
    /**
     * Options for a tweak
     */
    export type TweakOptions = {
        /**
         * - Lowest value on the slider, the slider shows when min and max are both set; a value
         * typed lower is raised to it
         */
        min?: number;
        /**
         * - Highest value on the slider, and a value typed higher is lowered to it
         */
        max?: number;
        /**
         * - Step for the slider and number box, a thousandth of the range by default
         */
        step?: number;
        /**
         * - Name to show in place of the path, and the name it is saved by with an object
         */
        label?: string;
        /**
         * - Object the path is a field of, in place of a global, for an ES module game
         */
        object?: object;
    };
    /**
     * - Where on the screen the picture shown at a screen position is drawn
     *  - It works in canvas pixels from the canvas's top left corner, before the half pixel mousePosScreen takes off
     *    to be the pixel's number, so a pixel's middle is at its number plus .5
     */
    export type MouseScreenTransform = (pos: Vector2) => Vector2;
    /**
     * - Called once when a SpriteAnimation's play ends
     */
    export type SpriteAnimationEndCallback = () => void;
    /**
     * A value a Shader's snippet reads as a uniform: a number, a boolean, a Vector2, a Vector3, a Color, a Matrix4, or a
     * list of 2, 3, 4, 9 or 16 numbers
     */
    export type ShaderUniform = number | boolean | Vector2 | Color | ArrayLike<number> | {
        x: number;
        y: number;
        z: number;
    } | {
        m: Float32Array;
    };
    /**
     * - Function called once a sound has loaded, or failed to, which sound.isLoaded() tells
     */
    export type SoundLoadCallback = (sound: Sound) => void;
    /**
     * A Tiled map as Tiled saves it as JSON, what tileLayersLoad and objectLayersLoad take and tileLayersFromLDtk
     * makes; the fields read are listed, and the rest of the file is kept as it is
     */
    export type TiledMap = {
        /**
         * - Cells across
         */
        width: number;
        /**
         * - Cells up
         */
        height: number;
        /**
         * - A tile's width in pixels
         */
        tilewidth?: number;
        /**
         * - A tile's height in pixels
         */
        tileheight?: number;
        /**
         * - Tile layers, object layers and groups of them, bottom first
         */
        layers: Array<TiledLayer>;
        /**
         * - The first one's margin, spacing and columns are read
         */
        tilesets?: TiledTileset[];
        nextlayerid?: number;
        nextobjectid?: number;
        orientation?: string;
        renderorder?: string;
        infinite?: boolean;
        type?: string;
        /**
         * - A number in files from Tiled before 1.6
         */
        version?: string | number;
        tiledversion?: string;
        compressionlevel?: number;
        backgroundcolor?: string;
        properties?: TiledProperty[];
    };
    /**
     * A layer of a Tiled map: a tile layer, an object layer or a group of layers, by its type
     */
    export type TiledLayer = {
        /**
         * - 'tilelayer', 'objectgroup', 'group' or 'imagelayer', a tile layer when left out
         */
        type?: string;
        name?: string;
        id?: number;
        /**
         * - A tile layer's tiles, a list or a typed array, row by row from the top,
         * each 0 for none or a tile number plus 1, with Tiled's flip flags in its top bits
         */
        data?: ArrayLike<number>;
        /**
         * - A tile layer's cells across
         */
        width?: number;
        /**
         * - A tile layer's cells up
         */
        height?: number;
        /**
         * - An object layer's objects
         */
        objects?: TiledObject[];
        /**
         * - A group's layers
         */
        layers?: TiledLayer[];
        /**
         * - A hidden layer is loaded, its collision too, but not drawn
         */
        visible?: boolean;
        opacity?: number;
        /**
         * - A hex color
         */
        tintcolor?: string;
        /**
         * - A layer built in code, its tint when it has no tintcolor
         */
        color?: Color;
        x?: number;
        y?: number;
        properties?: TiledProperty[];
    };
    /**
     * An object of a Tiled object layer, made by the type objectLayersAddType added for its type
     */
    export type TiledObject = {
        id: number;
        /**
         * - Its type, class in files from Tiled 1.9 on
         */
        type?: string;
        class?: string;
        name?: string;
        /**
         * - In pixels from the map's top left
         */
        x: number;
        y: number;
        width?: number;
        height?: number;
        /**
         * - In degrees, clockwise
         */
        rotation?: number;
        /**
         * - A tile object's tile
         */
        gid?: number;
        visible?: boolean;
        point?: boolean;
        ellipse?: boolean;
        polygon?: {
            x: number;
            y: number;
        }[];
        polyline?: {
            x: number;
            y: number;
        }[];
        properties?: TiledProperty[];
    };
    /**
     * A custom property of a Tiled map, layer or object
     */
    export type TiledProperty = {
        name: string;
        /**
         * - string, int, float, bool, color, file, object, class or list, string when left out
         */
        type?: string;
        /**
         * - a color is a string, an object an
         * id, a class its members by name and a list its items
         */
        value: string | number | boolean | ObjectProperties | Array<TiledListItem>;
        /**
         * - A class property's class
         */
        propertytype?: string;
    };
    /**
     * An item of a Tiled list property, which Tiled 1.12 and on keep with its type, read as its value
     */
    export type TiledListItem = {
        /**
         * - As a property's type
         */
        type: string;
        value: string | number | boolean | ObjectProperties | Array<TiledListItem>;
        /**
         * - A class item's class
         */
        propertytype?: string;
    };
    /**
     * The properties of an object type, its defaults or the values an object was made with, by name
     */
    export type ObjectProperties = {
        [x: string]: any;
    };
    /**
     * A tileset of a Tiled map
     */
    export type TiledTileset = {
        /**
         * - The tile number of its first tile, plus 1
         */
        firstgid?: number;
        columns?: number;
        /**
         * - Pixels around the edge of the image
         */
        margin?: number;
        /**
         * - Pixels between tiles
         */
        spacing?: number;
        tilewidth?: number;
        tileheight?: number;
        tilecount?: number;
        image?: string;
        imagewidth?: number;
        imageheight?: number;
        name?: string;
        /**
         * - An external tileset file
         */
        source?: string;
    };
    /**
     * - Function that processes a particle
     */
    export type ParticleCallback = (particle: Particle) => void;
    /**
     * - Decides whether a particle stops at a tile, it is a filter rather than a notice
     */
    export type ParticleCollideCallback = (particle: Particle, tileData: number, pos: Vector2) => boolean;
    /**
     * - Callback for drag and drop events
     */
    export type DragAndDropCallback = (event: DragEvent) => void;
    /**
     * The box2d.js module, what Box2D() gives and box2d.instance holds; box2d.js has no types, so it is any, named for what it is
     */
    export type Box2dModule = any;
    /**
     * A Box2D world; box2d.js has no types, so it is any, named for what it is
     */
    export type b2World = any;
    /**
     * A Box2D body; box2d.js has no types, so it is any, named for what it is
     */
    export type b2Body = any;
    /**
     * A Box2D fixture, a shape attached to a body; box2d.js has no types, so it is any, named for what it is
     */
    export type b2Fixture = any;
    /**
     * A Box2D shape: b2CircleShape, b2EdgeShape, b2PolygonShape or b2ChainShape; box2d.js has no types, so it is any, named for what it is
     */
    export type b2Shape = any;
    /**
     * A Box2D joint; box2d.js has no types, so it is any, named for what it is
     */
    export type b2Joint = any;
    /**
     * A Box2D joint definition, what a joint is made from; box2d.js has no types, so it is any, named for what it is
     */
    export type b2JointDef = any;
    /**
     * A Box2D vector; box2d.js has no types, so it is any, named for what it is
     */
    export type b2Vec2 = any;
    /**
     * A contact about to be solved, given to preSolve, whose changes the solver takes
     */
    export type Box2dPreSolveContact = {
        /**
         * - Where they touch in world space, between the points when there are two
         */
        point: Vector2;
        /**
         * - The other object's surface normal where they touch, pointing toward this object
         */
        normal: Vector2;
        /**
         * - Set false to let them pass through each other until they stop touching,
         *   true to make them collide again
         */
        enabled: boolean;
        /**
         * - The contact's friction, kept while they touch
         */
        friction: number;
        /**
         * - The contact's restitution, kept while they touch
         */
        restitution: number;
        /**
         * - How fast this object's surface moves there for this step, clockwise around it,
         *   its surfaceSpeed to start with
         */
        surfaceSpeed: number;
    };
    /**
     * A scene, any object with the hooks it needs, each optional and called as a method so this is the scene
     */
    export type Scene = {
        /**
         * - Called when the scene starts, after the old one left and the objects were destroyed;
         *    it is not awaited, so setup done once, like await box2dInit() and new plugins, goes
         *    in gameInit before the first setScene
         */
        enter?: () => void;
        /**
         * - Called before the next scene starts, while the scene is current and its objects are still there
         */
        leave?: () => void;
        /**
         * - Called each update after gameUpdate, not while paused or at time scale 0
         */
        update?: () => void;
        /**
         * - Called before gameRender, to draw under the objects
         */
        render?: () => void;
        /**
         * - Called after gameRenderPost, to draw over the game, while paused too; plugins made after the first setScene draw over it
         */
        renderPost?: () => void;
    };
    /**
     * The draw state's values, behind render3D's accessors, and the rgb emissiveMapColor had when it was set
     */
    export type Render3DDrawState = {
        blend: boolean;
        additive: boolean;
        depthTest: boolean;
        depthWrite: boolean;
        cullBackFaces: boolean;
        mirrored: boolean;
        lighting: boolean;
        emissive: number;
        receiveShadow: boolean;
        specular: number;
        pixelated: boolean;
        shader: Shader | undefined;
        normalMap: TextureInfo | TileInfo | undefined;
        normalScale: number;
        shininess: number;
        reflectivity: number;
        emissiveMap: TextureInfo | TileInfo | undefined;
        emissiveMapColor: Color;
        environmentMap: CubeMap | undefined;
        roundLighting: boolean;
        emissiveR: number;
        emissiveG: number;
        emissiveB: number;
    };
    /**
     * A particle as a ParticleEmitter3D's callbacks see it: one object the emitter reuses, set from the particle for each
     * call and written back after it, so copy what you keep
     */
    export type Particle3D = {
        /**
         * - The emitter it is in
         */
        emitter: ParticleEmitter3D;
        /**
         * - Where it is, change it to move it
         */
        pos: Vector3;
        /**
         * - How far it moves each frame
         */
        velocity: Vector3;
        /**
         * - Seconds it has lived
         */
        age: number;
        /**
         * - Seconds it lives
         */
        lifeTime: number;
        /**
         * - How much the emitter grows its effect, from its scale3D and its parents', as the 2D
         * particle's scale
         */
        scale: number;
        /**
         * - Set by destroy
         */
        destroyed: boolean;
        /**
         * - End it this update, the destroy callback gets it
         */
        destroy: () => void;
    };
    /**
     * - A function a ParticleEmitter3D calls with one of its particles
     */
    export type Particle3DCallback = (particle: Particle3D) => void;
    /**
     * - Decides whether a particle stops where it hits the level, a filter as in 2D
     */
    export type Particle3DCollideCallback = (particle: Particle3D, level: EngineObject3D, pos: Vector3) => boolean | void;
    /**
     * What VoxelMap.raycast finds: how far along the ray, the block's cell and type, and the normal of the face it comes in
     * through
     */
    export type VoxelHit = {
        distance: number;
        cell: Vector3;
        normal: Vector3;
        type: number;
    };
    /**
     * What bends a skinned part: its joints, the nodes that move it, their inverse bind matrices, and for each vertex
     * of its mesh four joints and four weights, with the place and normal each pose bends from
     */
    export type GLTFSkin = {
        /**
         * - The joints, as node numbers
         */
        joints: Array<number>;
        /**
         * - Each joint's inverse bind matrix
         */
        inverseBind: Array<Matrix4>;
        /**
         * - Four joints a vertex, as places in joints
         */
        vertexJoints: Uint16Array;
        /**
         * - Four weights a vertex, summing to 1
         */
        vertexWeights: Float32Array;
        /**
         * - Each vertex's place as stored, x y z
         */
        bindPoints: Float32Array;
        /**
         * - Each vertex's normal as stored, x y z
         */
        bindNormals: Float32Array;
    };
    /**
     * A node's place as an animation sets it: its translation, rotation as a quaternion x y z w, and scale
     */
    export type GLTFNodeTRS = {
        translation: Array<number>;
        rotation: Array<number>;
        scale: Array<number>;
    };
    /**
     * A model's nodes as an animation needs them: each as the file has it, its parent, and where it rests
     */
    export type GLTFNodeTree = {
        /**
         * - The file's nodes
         */
        nodes: Array<{
            name?: string;
            translation?: Array<number>;
            rotation?: Array<number>;
            scale?: Array<number>;
            matrix?: Array<number>;
        }>;
        /**
         * - Each node's parent, undefined for a root
         */
        parents: Array<number | undefined>;
        /**
         * - The inverse of where each node is baked in the model
         */
        restInverse: Array<Matrix4>;
        /**
         * - From where a node is baked to where it rests, when they differ
         */
        restPose: Array<Matrix4 | undefined>;
    };
    /**
     * What one channel of an animation moves, as the loader reads it
     */
    export type GLTFChannel = {
        /**
         * - The index of the node it moves
         */
        node: number;
        /**
         * - Which of the node's transform
         */
        path: 'translation' | 'rotation' | 'scale';
        /**
         * - How to go between keys
         */
        interpolation: 'LINEAR' | 'STEP' | 'CUBICSPLINE';
        /**
         * - The key times in seconds
         */
        times: ArrayLike<number>;
        /**
         * - The key values, components numbers each, and an in and out tangent
         * around each with CUBICSPLINE
         */
        values: ArrayLike<number>;
        /**
         * - 4 for a rotation, 3 otherwise
         */
        components: number;
    };
    /**
     * The three.js module; three.js is the game's own and untyped here, so it is any, named for what it is
     */
    export type ThreeModule = any;
    /**
     * A three.js WebGLRenderer; three.js is the game's own and untyped here, so it is any, named for what it is
     */
    export type ThreeRenderer = any;
    /**
     * A three.js Scene; three.js is the game's own and untyped here, so it is any, named for what it is
     */
    export type ThreeScene = any;
    /**
     * A three.js PerspectiveCamera; three.js is the game's own and untyped here, so it is any, named for what it is
     */
    export type ThreeCamera = any;
    /**
     * A three.js Object3D, a mesh or a group; three.js is the game's own and untyped here, so it is any, named for what it is
     */
    export type ThreeObject3D = any;
    /**
     * - Puts the player at a world position, for the level editor's Play from mouse
     */
    export type EditorPlayFromCallback = (pos: Vector2 | Vector3) => void;
    /**
     * - Rebuilds the level from the map the level editor changed
     */
    export type EditorRestartCallback = () => void;
    /**
     * - What the game does when the level editor paints a tile
     */
    export type EditorTileCallback = (layer: TileLayer, pos: Vector2, tile: number | undefined) => void;
    /**
     * - What the level editor gives the callbacks of a tool of the game's own; P is
     *   the type of pos, a Vector2 for a 2D tool, the default, and Vector3|undefined for a 3D one
     */
    export type EditorToolAt<P = Vector2> = {
        /**
         * - Where the mouse is in the level: a Vector2 in the 2D editor; in the 3D one a Vector3 on
         * the level or the ground, undefined when the mouse is over the panel
         */
        pos: P;
        /**
         * - 2D: the tile cell under the mouse on the selected tile layer
         */
        cell: Vector2 | undefined;
        /**
         * - 2D: in a drag, the cell at the callback before, to fill the cells between
         */
        lastCell?: Vector2;
        /**
         * - 3D: the mouse's Ray3D
         */
        ray: Ray3D | undefined;
        /**
         * - Is Shift held
         */
        shift: boolean;
        /**
         * - Is Ctrl held
         */
        ctrl: boolean;
    };
    /**
     * - A tool of the game's own for the level editor, see LevelEditor.addTool; P is the
     *   type of its pos, as EditorToolAt has it
     */
    export type EditorTool<P = Vector2> = {
        /**
         * - The key that picks it, as addKey spells one
         */
        key?: string;
        /**
         * - The hint line while it is on
         */
        hint?: string;
        /**
         * - The left button went down in the level; returning
         * false says the press was not the tool's
         */
        onPress?: (arg0: EditorToolAt<P>) => unknown;
        /**
         * - Each frame it is held
         */
        onDrag?: (arg0: EditorToolAt<P>) => void;
        /**
         * - It was let go
         */
        onRelease?: (arg0: EditorToolAt<P>) => void;
        /**
         * - Each frame the tool is on, to draw its cursor or preview
         */
        onDraw?: (arg0: EditorToolAt<P>) => void;
    };
    /**
     * - The 2D level editor's edit functions, levelEditor.edit2D
     */
    export type EditorEdit2D = {
        /**
         * - The Tiled map of the selected layer
         */
        map: TiledMap | undefined;
        /**
         * - The selected tile layer, undefined on an object layer
         */
        layer: TileLayer | undefined;
        /**
         * - A copy of the selected object layer's objects, as Tiled has them
         */
        objects: Array<TiledObject>;
        /**
         * - The cell under the mouse on the selected tile layer
         */
        hover: Vector2 | undefined;
        /**
         * - The selected objects' ids
         */
        selection: Set<number>;
        /**
         * - Set a cell of the
         * selected tile layer
         * to a tile index, -1 erases, with a direction 0 to 3 and a mirror; false off the layer or with none
         */
        paint: (cell: Vector2, tile: number, direction?: number, mirror?: boolean) => boolean;
        /**
         * - Edit a copy of the selected object
         * layer's objects; false when nothing changed, or while its autosaved edits wait for Apply or Drop or an async
         * onRestart runs, which makes the objects again
         */
        changeObjects: (arg0: (arg0: Array<TiledObject>) => void) => boolean;
        /**
         * - Write a property
         * on an object of the list given to changeObjects as Tiled keeps it, a Color as #AARRGGBB and a Vector2 as x,y,
         * left out of the map when it is the type's default; a value not of the default's kind, a Vector2 over no
         * default, a class property, or a number that is not finite, is not written, with an assert, as the load would
         * drop it
         */
        setProperty: (arg0: TiledObject, arg1: string, arg2: number | boolean | string | Color | Vector2) => void;
        /**
         * - End the edit: one undo step, and the autosave
         */
        strokeEnd: () => void;
        /**
         * - Take the edit being made back
         */
        strokeCancel: () => void;
        /**
         * - Many paints with one redraw a layer
         */
        bulk: (arg0: () => void) => void;
        /**
         * - Undo, or redo with true; false when there was nothing to undo or
         * it waits for a restart: of objects while an async onRestart runs, of a resize or a resized layer's tiles till
         * it has made the layers
         */
        undo: (redo?: boolean) => boolean;
        /**
         * - The map as the text Save writes
         */
        toJSON: () => string;
    };
    /**
     * A 3D level as it is saved, what level3DLoad takes and the 3D level editor edits
     */
    export type Level3D = {
        /**
         * - The format's version, 1
         */
        littlejs3D?: number;
        /**
         * - What it places, none when left out
         */
        objects?: Level3DObject[];
        /**
         * - The sky, sun, fog and the rest it sets
         */
        scene?: Level3DScene;
        /**
         * - A block map
         */
        voxels?: Level3DVoxels;
        /**
         * - A height map
         */
        terrain?: Level3DTerrain;
        /**
         * - The level's own prefabs by name
         */
        prefabs?: {
            [x: string]: Level3DPrefab;
        };
    };
    /**
     * An object a 3D level places, see level3DLoad
     */
    export type Level3DObject = {
        /**
         * - The name its type was added with
         */
        type: string;
        /**
         * - Its id in the level, the editor gives each one
         */
        id?: number;
        /**
         * - Where it is, 0, 0, 0 when left out
         */
        pos?: number[];
        /**
         * - Pitch, yaw and roll in degrees
         */
        rotation?: number[];
        /**
         * - Times the scale its type makes it with
         */
        scale?: number[];
        /**
         * - What differs from its type's defaults; a Color is a hex string and a
         * vector an array
         */
        properties?: {
            [x: string]: any;
        };
    };
    /**
     * A 3D level's scene block, what it sets of the renderer; a setting left out stays as the game set it
     */
    export type Level3DScene = {
        /**
         * - Hex colors straight up, at the horizon and straight down
         */
        sky?: string[];
        /**
         * - How much the sky lights the scene, .5 when not given
         */
        ambient?: number;
        /**
         * - Pointing toward the sun
         */
        sunDirection?: number[];
        /**
         * - A hex color
         */
        sunColor?: string;
        /**
         * - Where it starts and ends
         */
        fog?: number[];
        /**
         * - A hex color, the sky's horizon when not given
         */
        fogColor?: string;
        shadows?: boolean;
        /**
         * - The sun's lens flare
         */
        lensFlare?: boolean;
        /**
         * - Six image urls, as loadCubeMap takes them
         */
        skyBox?: string[];
        /**
         * - Six image urls for reflections
         */
        environment?: string[];
    };
    /**
     * A 3D level's block map, made a VoxelMap
     */
    export type Level3DVoxels = {
        /**
         * - Its corner
         */
        pos?: number[];
        /**
         * - Its cells along x, y and z
         */
        size: Array<number>;
        /**
         * - Runs of a count and a type, along x, then y, then z
         */
        blocks?: number[];
    };
    /**
     * A 3D level's terrain, made a HeightMap
     */
    export type Level3DTerrain = {
        /**
         * - Its center
         */
        pos?: number[];
        /**
         * - Its size in the world along x and z
         */
        size: Array<number>;
        /**
         * - How tall a full height is, 1 when not given
         */
        height?: number;
        /**
         * - A hex color
         */
        color?: string;
        /**
         * - Rows of 0 to 1 from -z to +z, each from -x to +x
         */
        heights: Array<Array<number>>;
        /**
         * - Hex colors, and runs of a count and a color
         * along the rows, 0 the terrain's own color and 1 the first of the list
         */
        paint?: {
            colors: Array<string>;
            cells: Array<number>;
        };
    };
    /**
     * A prefab, a small level placed many times, see level3DAddPrefab
     */
    export type Level3DPrefab = {
        /**
         * - About its own origin
         */
        objects?: Level3DObject[];
        /**
         * - Its parts are children of the instance, moving with it as one body
         */
        attached?: boolean;
    };
    /**
     * - The 3D level editor's edit functions, levelEditor.edit3D; a position, a
     *   rotation and a scale are Vector3, the rotation in degrees
     */
    export type EditorEdit3D = {
        /**
         * - The level object being edited
         */
        level: Level3D | undefined;
        /**
         * - Its objects, the list in the level: read it, edit through change
         */
        objects: Array<Level3DObject>;
        /**
         * - The selected objects' ids
         */
        selection: Set<number>;
        /**
         * - The selected objects
         */
        selected: () => Array<Level3DObject>;
        /**
         * - What the game made for an object's id
         */
        made: (arg0: number) => any;
        /**
         * - Edit a copy of the object list; false
         * when nothing changed, or when the level can not be edited while its autosave waits for Apply or Drop or an
         * async onRestart runs
         */
        change: (arg0: (arg0: Array<Level3DObject>) => void) => boolean;
        /**
         * - Edit the level's scene, voxels, terrain
         * or prefabs block; false as change gives it
         */
        changePart: (arg0: string, arg1: (arg0: any) => any) => boolean;
        /**
         * - End the edit: one undo step, and the autosave
         */
        strokeEnd: () => void;
        /**
         * - Take the edit being made back
         */
        strokeCancel: () => void;
        /**
         * - Add an object of a type at a position, selected;
         * its id, undefined when there is no such type, a prefab would hold itself, or the level can not be edited
         * while its autosave waits for Apply or Drop or an async onRestart runs
         */
        place: (arg0: string, arg1: Vector3) => number | undefined;
        /**
         * -
         * Write a place, a rotation and a scale on an
         * object of the list given to change; one left out is kept, one that is not a finite Vector3 asserts and writes
         * nothing
         */
        setTransform: (object: Level3DObject, pos3D?: Vector3, rotation?: Vector3, scale3D?: Vector3) => void;
        /**
         * - Write a property on an object of the list given
         * to change, left out of the file when it is the type's default; a value not of the default's kind, or a number
         * that is not finite, is not written, with an assert, as the load would keep the default
         */
        setProperty: (arg0: Level3DObject, arg1: string, arg2: any) => void;
        /**
         * - An object's position
         */
        pos: (arg0: Level3DObject) => Vector3;
        /**
         * - Its rotation, in degrees
         */
        rotation: (arg0: Level3DObject) => Vector3;
        /**
         * - Its scale
         */
        scale: (arg0: Level3DObject) => Vector3;
        /**
         * - Where the mouse is on the level or the ground, undefined over the panel
         */
        mousePoint: () => Vector3 | undefined;
        /**
         * - Undo, or redo with true; false when there was nothing to undo or
         * an async onRestart runs
         */
        undo: (redo?: boolean) => boolean;
        /**
         * - The level as the text Save writes
         */
        toJSON: () => string;
    };
    /**
     * LittleJS - The Tiny Fast JavaScript Game Engine
     * MIT License - Copyright 2021 Frank Force
     *
     * Engine Features
     * - Object oriented system with EngineObject base class
     * - Automatic object lifecycle (update, physics, collision, rendering)
     * - Engine helper classes: Vector2, Color, Timer, RandomGenerator
     * - Hybrid rendering with WebGL batching and Canvas2D fallback
     * - Audio system with wave, mp3, or ZzFX sound effects
     * - Input system with keyboard, mouse, gamepad, and touch support
     * - Tile layer rendering and collision detection
     * - Particle effect system with emitters
     * - Medal/achievement system with local storage
     * - Comprehensive debug tools and visualizations
     * - Fixed 60 FPS timestep with configurable time scale
     * - Raycast and spatial query utilities
     * - Plugin system for extending engine functionality
     * - Start with engineInit() and provide your game callbacks
     * @namespace Engine
     */
    /** Name of engine
     *  @type {string}
     *  @default
     *  @memberof Engine */
    export const engineName: string;
    /** Version of engine
     *  @type {string}
     *  @default
     *  @memberof Engine */
    export const engineVersion: string;
    /** Frames per second to update
     *  @type {number}
     *  @default
     *  @memberof Engine */
    export const frameRate: number;
    /** How many seconds the update covers: 1/60 with the fixed time step, or with engineVariableStep the time of the
     *  display frame it runs on, times timeScale; while paused it keeps the last update's
     *  @type {number}
     *  @default 1/60
     *  @memberof Engine */
    export let timeDelta: number;
    /** Array containing all engine objects
     *  @type {Array<EngineObject>}
     *  @memberof Engine */
    export let engineObjects: Array<EngineObject>;
    /** Array with only objects set to collide with other objects this frame (for optimization)
     *  @type {Array<EngineObject>}
     *  @memberof Engine */
    export let engineObjectsCollide: Array<EngineObject>;
    /** Current update frame, used to calculate time
     *  @type {number}
     *  @memberof Engine */
    export let frame: number;
    /** Current engine time since start in seconds
     *  - Below 20 FPS it falls behind the clock, since a frame catches up at most 50 ms of updates, so a timer in
     *    real seconds, one that must keep up on a slow device, goes by timeReal
     *  @type {number}
     *  @memberof Engine */
    export let time: number;
    /** Actual clock time since start in seconds (not affected by pause, timescale, or frame rate clamping; the debug speed keys scale it in debug builds)
     *  @type {number}
     *  @memberof Engine */
    export let timeReal: number;
    /** Display frames per second, the browser's animation frames whether or not one drew, smoothed over about a
     *  third of a second, in release builds too
     *  @type {number}
     *  @memberof Engine */
    export let averageFPS: number;
    /** Is the game paused? Causes time and objects to not be updated
     *  @type {boolean}
     *  @default false
     *  @memberof Engine */
    export let paused: boolean;
    /** Get if game is paused
     *  @return {boolean}
     *  @memberof Engine */
    export function getPaused(): boolean;
    /** Set if game is paused
     *  @param {boolean} [isPaused]
     *  @memberof Engine */
    export function setPaused(isPaused?: boolean): void;
    /** Get if the game is held still in this update: paused, at a time scale of 0, or with a level editor open, which
     *  holds the game whatever it sets paused to; a plugin's update that moves the game, a physics step or a camera,
     *  returns while it is true
     *  @return {boolean}
     *  @memberof Engine */
    export function engineIsFrozen(): boolean;
    /**
     * @callback GameInitCallback - Called after the engine starts, can be async
     * @return {void|Promise<void>}
     * @memberof Engine
     */
    /**
     * @callback LoadingScreenCallback - Draws the loading screen on mainContext, each frame while the game loads
     * @param {number} progress - The part of the loads done, 0 to 1
     * @return {void}
     * @memberof Engine
     */
    /**
     * @callback GameCallback - Update or render function for the game
     * @return {void}
     * @memberof Engine
     */
    /** Startup LittleJS engine with your callback functions
     *  - In a release build an error in a frame is logged, once until another comes, and the next frame goes on, so an
     *    error now and then is passed over; a frame whose update fails draws nothing, its 2D canvas already cleared, so
     *    the screen blinks, or stays blank when every frame fails, in Canvas2D, and the HUD blinks in WebGL
     *  @param {GameInitCallback} [gameInit] - Called once after the engine starts up, can be async for loading
     *  @param {GameCallback} [gameUpdate] - Called every frame before objects are updated (60fps), use for game logic
     *  @param {GameCallback} [gameUpdatePost] - Called after physics and objects are updated, even when paused, use for UI updates
     *  @param {GameCallback} [gameRender] - Called before objects are rendered, use for drawing backgrounds/world elements
     *  @param {GameCallback} [gameRenderPost] - Called after objects are rendered, use for drawing UI/overlays
     *  @param {Array<string>|string} [imageSources=[]] - List of image file paths to preload (e.g., ['player.png', 'tiles.png']), or one path
     *  @param {HTMLElement} [rootElement] - Root DOM element to attach canvas to, defaults to document.body; it is
     *    styled for a game (no scroll bars or selection, touch-action none) where its own inline style does not say
     *    otherwise, and the canvas centers inside it, but the canvas is still sized from the window, so set
     *    canvasFixedSize or canvasMaxSize to fit a smaller element
     *  @example
     *  // Basic engine startup
     *  engineInit(
     *    ()=> { LOG('Game initialized!'); },  // gameInit
     *    ()=> { updateGameLogic(); },         // gameUpdate
     *    ()=> { updateUI(); },                // gameUpdatePost
     *    ()=> { drawBackground(); },          // gameRender
     *    ()=> { drawHUD(); },                 // gameRenderPost
     *    ['tiles.png', 'tilesLevel.png']       // images to load
     *  );
     *  @memberof Engine
     *  @return {Promise<void>} - Done when the images have loaded and gameInit has run */
    export function engineInit(gameInit?: GameInitCallback, gameUpdate?: GameCallback, gameUpdatePost?: GameCallback, gameRender?: GameCallback, gameRenderPost?: GameCallback, imageSources?: string | string[], rootElement?: HTMLElement): Promise<void>;
    /** Advance the engine by a number of frames
     *  Requires setEngineManualStep(true), before engineInit or while running; it stops early if an update turns it off
     *  Respects paused exactly as the normal update loop does
     *  Does nothing until the promise engineInit returns has resolved, which waits for the images, and the sounds
     *  gameInit made, to load; a test hook steps from that promise's then
     *  - Not from inside a frame, its update, render or a plugin's callbacks, which would run the engine inside itself: a
     *    debug build asserts and a release build does nothing; call it after, from a timer or a promise
     *  @param {number} [frames] - frames of 1/60 of a second to advance, max 36000; timeScale sets how many fixed
     *  updates they run, as in the normal loop, one each at timeScale 1
     *  @example
     *  setHeadlessMode(true);
     *  setEngineManualStep(true);
     *  await engineInit(gameInit, gameUpdate, gameUpdatePost, gameRender, gameRenderPost);
     *  engineStep(600); // 600 updates of 1/60 second; the first is at time 0, so time is then 599/60, with
     *                   // setEngineVariableStep(true) the first is at 1/60 and time is 600/60
     *  @memberof Engine */
    export function engineStep(frames?: number): void;
    /** Update each engine object and remove destroyed objects; time and frame are advanced by the engine loop, not here
     *  - Can be called manually if objects need to be updated outside of main loop
     *  @memberof Engine */
    export function engineObjectsUpdate(): void;
    /** Destroy and remove all objects
     *  - This can be used to clear out all objects when restarting a level
     *  - Objects with the persistent flag set are left alone, for things that outlive a level, but a child goes with a
     *    parent that is not persistent, persistent or not: let go of it first to keep it
     *  - Objects can override their destroy function to do cleanup or stick around
     *  - UI objects and tweens are not engine objects and stay; uiSystem.destroyObjects() and tweenStopAll() end them
     *  @param {boolean} [immediate] - true removes attached effects like particle emitters at once, false lets them finish first
     *  @memberof Engine */
    export function engineObjectsDestroy(immediate?: boolean): void;
    /** Collects all object within a given area
     *  - An object is collected when its box overlaps the area, or with testCenters when its center is inside it
     *  - Objects destroyed this frame are left out, they are only in the list until the frame ends
     *  @param {Vector2} [pos] - Center of test area, or undefined for all objects
     *  @param {Vector2|number} [size] - Diameter of a circle if a number, full size of a rectangle if a Vector2,
     *                                   left out or 0 the objects that overlap the point at pos
     *  @param {Array<EngineObject>} [objects=engineObjects] - List of objects to check
     *  @param {boolean} [testCenters] - Test only each object's center, a little faster, and ignores object sizes; it
     *    needs an area, with no size it finds nothing, as no center is inside a point
     *  @return {Array<EngineObject>} - List of collected objects
     *  @memberof Engine */
    export function engineObjectsCollect(pos?: Vector2, size?: number | Vector2, objects?: EngineObject[], testCenters?: boolean): Array<EngineObject>;
    /**
     * @callback ObjectCallbackFunction - Function that processes an object
     * @param {EngineObject} object
     *  @return {void}
     *  @memberof Engine
     */
    /** Triggers a callback for each object within a given area, objects destroyed this frame left out
     *  @param {Vector2} [pos] - Center of test area, or undefined for all objects
     *  @param {Vector2|number} [size] - Diameter of a circle if a number, full size of a rectangle if a Vector2
     *  @param {ObjectCallbackFunction} [callbackFunction] - Calls this function on every object that passes the test, needed
     *                                                     (marked optional only because the area before it is)
     *  @param {Array<EngineObject>} [objects=engineObjects] - List of objects to check
     *  @param {boolean} [testCenters] - Test only each object's center, see engineObjectsCollect
     *  @memberof Engine */
    export function engineObjectsCallback(pos?: Vector2, size?: number | Vector2, callbackFunction?: ObjectCallbackFunction, objects?: EngineObject[], testCenters?: boolean): void;
    /** Return a list of objects intersecting a ray, objects destroyed this frame left out
     *  - Only objects with collideRaycast set are hit, which setCollision turns on
     *  - The hits are in the order of the list given, not by distance; sort them by distance from start for the
     *    nearest, where engineObjectsRaycast3D gives them nearest first
     *  @param {Vector2} start
     *  @param {Vector2} end
     *  @param {Array<EngineObject>} [objects=engineObjects] - List of objects to check
     *  @return {Array<EngineObject>} - List of objects hit
     *  @memberof Engine */
    export function engineObjectsRaycast(start: Vector2, end: Vector2, objects?: EngineObject[]): Array<EngineObject>;
    /**
     * @callback PluginCallback - Update or render function for a plugin
     * @return {void}
     * @memberof Engine
     */
    /** Add a new update function for a plugin
     *  - update runs on every fixed tick, or once a display frame with setEngineVariableStep, paused, timeScale 0 and
     *    an open level editor included; a plugin that simulates should skip those, as engineIsFrozen() says
     *  @param {PluginCallback} [update]
     *  @param {PluginCallback} [render]
     *  @param {PluginCallback} [glContextLost]
     *  @param {PluginCallback} [glContextRestored]
     *  @param {PluginCallback} [preRender] - Called after the canvas is cleared and before gameRender
     *  @param {PluginCallback} [updatePost] - Called after the objects update each tick, before gameUpdatePost, paused
     *    included, for what follows an object, like a camera
     *  @memberof Engine */
    export function engineAddPlugin(update?: PluginCallback, render?: PluginCallback, glContextLost?: PluginCallback, glContextRestored?: PluginCallback, preRender?: PluginCallback, updatePost?: PluginCallback): void;
    /** Add something the game loads to what startup waits for: while engineInit and gameInit run, the game loop starts
     *  once it is done, and the loading screen counts it; images from loadTexture and sounds from files are added on
     *  their own, and a load that fails counts as done; after startup it does nothing
     *  @template T
     *  @param {Promise<T>} promise
     *  @return {Promise<T>} - The same promise
     *  @example
     *  async function gameInit() { level = await engineAddLoad(fetchJSON('level.json')); }
     *  @memberof Engine */
    export function engineAddLoad<T>(promise: Promise<T>): Promise<T>;
    /**
     * LittleJS Debug System
     * - Press Esc to toggle debug overlay with object picking
     * - Number keys toggle debug visualizations (physics, particles, etc.) while the overlay is open
     * - +/- keys control time scale for slow motion/fast forward while the overlay is open
     * - setDebugKeysAlways lets those keys work with the overlay closed too
     * - ASSERT and LOG macros for development (removed in release builds)
     * - Debug primitive rendering (rectangles, circles, lines, points, text)
     * - Screenshot support
     * - FPS counter and performance watermark
     * - Debug overlay shows mouse position and picked objects
     * @namespace Debug
     */
    /** True if debug is enabled
     *  @type {boolean}
     *  @default
     *  @memberof Debug */
    export const debug: boolean;
    /** True if the debug overlay is active, always false in release builds
     *  @type {boolean}
     *  @default
     *  @memberof Debug */
    export let debugOverlay: boolean;
    /** True if watermark with FPS should be shown, false in release builds
     *  @type {boolean}
     *  @default
     *  @memberof Debug */
    export let debugWatermark: boolean;
    /** Width in pixels of the outlines debug shapes are drawn with, the physics boxes and the tile collision view
     *  among them; larger makes them easier to see
     *  @type {number}
     *  @default
     *  @memberof Debug */
    export let debugLineWidth: number;
    /** Key code used to toggle debug mode, Esc by default, '' for none
     *  @type {string}
     *  @default
     *  @memberof Debug */
    export let debugKey: string;
    /** Let the debug keys work while the overlay is closed, the number keys and the +/- time keys, for a game that does
     *  not use them; off by default, so they only work while the overlay is open
     *  @type {boolean}
     *  @default
     *  @memberof Debug */
    export let debugKeysAlways: boolean;
    /** True if the tweakables panel is shown, 9 toggles it while the overlay is open; set it to show the panel
     *  from the start, the panel is never shown in release builds
     *  @type {boolean}
     *  @default
     *  @memberof Debug */
    export let debugTweakables: boolean;
    /** The level editor, levelEditor.open() to edit the level, levelEditor.close() to play on with the changes
     *  @type {LevelEditor}
     *  @memberof Editor */
    export let levelEditor: LevelEditor;
    /**
     * LittleJS Level Editor
     * - Paint the game's tile layers while it is paused, then keep playing with the changes
     * - Press 0 while the debug overlay is open to edit, 0 again to play, or call levelEditor.open() and close()
     * - Edits the Tiled map the game loaded, saves it back as Tiled JSON, and autosaves every change
     * - Debug builds only, the release build has stubs for its names in engineRelease.js and none of its code
     * @namespace Editor
     */
    /**
     *  @callback EditorPlayFromCallback - Puts the player at a world position, for the level editor's Play from mouse
     *  @param {Vector2|Vector3} pos - Where to start playing, a Vector2 from the 2D editor and a Vector3 from the 3D one
     *  @return {void}
     *  @memberof Editor
     */
    /**
     *  @callback EditorRestartCallback - Rebuilds the level from the map the level editor changed
     *  @return {void}
     *  @memberof Editor
     */
    /**
     *  @callback EditorTileCallback - What the game does when the level editor paints a tile
     *  @param {TileLayer} layer - The layer painted
     *  @param {Vector2} pos - The cell's position in the layer
     *  @param {number|undefined} tile - The tile painted, undefined when erased
     *  @return {void}
     *  @memberof Editor
     */
    /**
     *  @template [P=Vector2]
     *  @typedef {Object} EditorToolAt - What the level editor gives the callbacks of a tool of the game's own; P is
     *    the type of pos, a Vector2 for a 2D tool, the default, and Vector3|undefined for a 3D one
     *  @property {P} pos - Where the mouse is in the level: a Vector2 in the 2D editor; in the 3D one a Vector3 on
     *    the level or the ground, undefined when the mouse is over the panel
     *  @property {Vector2|undefined} cell - 2D: the tile cell under the mouse on the selected tile layer
     *  @property {Vector2} [lastCell] - 2D: in a drag, the cell at the callback before, to fill the cells between
     *  @property {Ray3D|undefined} ray - 3D: the mouse's Ray3D
     *  @property {boolean} shift - Is Shift held
     *  @property {boolean} ctrl - Is Ctrl held
     *  @memberof Editor
     */
    /**
     *  @template [P=Vector2]
     *  @typedef {Object} EditorTool - A tool of the game's own for the level editor, see LevelEditor.addTool; P is the
     *    type of its pos, as EditorToolAt has it
     *  @property {string} [key] - The key that picks it, as addKey spells one
     *  @property {string} [hint] - The hint line while it is on
     *  @property {function(EditorToolAt<P>): unknown} [onPress] - The left button went down in the level; returning
     *    false says the press was not the tool's
     *  @property {function(EditorToolAt<P>): void} [onDrag] - Each frame it is held
     *  @property {function(EditorToolAt<P>): void} [onRelease] - It was let go
     *  @property {function(EditorToolAt<P>): void} [onDraw] - Each frame the tool is on, to draw its cursor or preview
     *  @memberof Editor
     */
    /**
     *  @typedef {Object} EditorEdit2D - The 2D level editor's edit functions, levelEditor.edit2D
     *  @property {TiledMap|undefined} map - The Tiled map of the selected layer
     *  @property {TileLayer|undefined} layer - The selected tile layer, undefined on an object layer
     *  @property {Array<TiledObject>} objects - A copy of the selected object layer's objects, as Tiled has them
     *  @property {Vector2|undefined} hover - The cell under the mouse on the selected tile layer
     *  @property {Set<number>} selection - The selected objects' ids
     *  @property {(cell: Vector2, tile: number, direction?: number, mirror?: boolean) => boolean} paint - Set a cell of the
     *    selected tile layer
     *    to a tile index, -1 erases, with a direction 0 to 3 and a mirror; false off the layer or with none
     *  @property {function(function(Array<TiledObject>): void): boolean} changeObjects - Edit a copy of the selected object
     *    layer's objects; false when nothing changed, or while its autosaved edits wait for Apply or Drop or an async
     *    onRestart runs, which makes the objects again
     *  @property {function(TiledObject, string, number|boolean|string|Color|Vector2): void} setProperty - Write a property
     *    on an object of the list given to changeObjects as Tiled keeps it, a Color as #AARRGGBB and a Vector2 as x,y,
     *    left out of the map when it is the type's default; a value not of the default's kind, a Vector2 over no
     *    default, a class property, or a number that is not finite, is not written, with an assert, as the load would
     *    drop it
     *  @property {function(): void} strokeEnd - End the edit: one undo step, and the autosave
     *  @property {function(): void} strokeCancel - Take the edit being made back
     *  @property {function(function(): void): void} bulk - Many paints with one redraw a layer
     *  @property {(redo?: boolean) => boolean} undo - Undo, or redo with true; false when there was nothing to undo or
     *    it waits for a restart: of objects while an async onRestart runs, of a resize or a resized layer's tiles till
     *    it has made the layers
     *  @property {function(): string} toJSON - The map as the text Save writes
     *  @memberof Editor
     */
    /** A 3D level as it is saved, what level3DLoad takes and the 3D level editor edits
     *  @typedef {Object} Level3D
     *  @property {number} [littlejs3D] - The format's version, 1
     *  @property {Array<Level3DObject>} [objects] - What it places, none when left out
     *  @property {Level3DScene} [scene] - The sky, sun, fog and the rest it sets
     *  @property {Level3DVoxels} [voxels] - A block map
     *  @property {Level3DTerrain} [terrain] - A height map
     *  @property {Object<string, Level3DPrefab>} [prefabs] - The level's own prefabs by name
     *  @memberof Level3D */
    /** An object a 3D level places, see level3DLoad
     *  @typedef {Object} Level3DObject
     *  @property {string} type - The name its type was added with
     *  @property {number} [id] - Its id in the level, the editor gives each one
     *  @property {Array<number>} [pos] - Where it is, 0, 0, 0 when left out
     *  @property {Array<number>} [rotation] - Pitch, yaw and roll in degrees
     *  @property {Array<number>} [scale] - Times the scale its type makes it with
     *  @property {Object<string, any>} [properties] - What differs from its type's defaults; a Color is a hex string and a
     *    vector an array
     *  @memberof Level3D */
    /** A 3D level's scene block, what it sets of the renderer; a setting left out stays as the game set it
     *  @typedef {Object} Level3DScene
     *  @property {Array<string>} [sky] - Hex colors straight up, at the horizon and straight down
     *  @property {number} [ambient] - How much the sky lights the scene, .5 when not given
     *  @property {Array<number>} [sunDirection] - Pointing toward the sun
     *  @property {string} [sunColor] - A hex color
     *  @property {Array<number>} [fog] - Where it starts and ends
     *  @property {string} [fogColor] - A hex color, the sky's horizon when not given
     *  @property {boolean} [shadows]
     *  @property {boolean} [lensFlare] - The sun's lens flare
     *  @property {Array<string>} [skyBox] - Six image urls, as loadCubeMap takes them
     *  @property {Array<string>} [environment] - Six image urls for reflections
     *  @memberof Level3D */
    /** A 3D level's block map, made a VoxelMap
     *  @typedef {Object} Level3DVoxels
     *  @property {Array<number>} [pos] - Its corner
     *  @property {Array<number>} size - Its cells along x, y and z
     *  @property {Array<number>} [blocks] - Runs of a count and a type, along x, then y, then z
     *  @memberof Level3D */
    /** A 3D level's terrain, made a HeightMap
     *  @typedef {Object} Level3DTerrain
     *  @property {Array<number>} [pos] - Its center
     *  @property {Array<number>} size - Its size in the world along x and z
     *  @property {number} [height] - How tall a full height is, 1 when not given
     *  @property {string} [color] - A hex color
     *  @property {Array<Array<number>>} heights - Rows of 0 to 1 from -z to +z, each from -x to +x
     *  @property {{colors: Array<string>, cells: Array<number>}} [paint] - Hex colors, and runs of a count and a color
     *    along the rows, 0 the terrain's own color and 1 the first of the list
     *  @memberof Level3D */
    /** A prefab, a small level placed many times, see level3DAddPrefab
     *  @typedef {Object} Level3DPrefab
     *  @property {Array<Level3DObject>} [objects] - About its own origin
     *  @property {boolean} [attached] - Its parts are children of the instance, moving with it as one body
     *  @memberof Level3D */
    /**
     *  @typedef {Object} EditorEdit3D - The 3D level editor's edit functions, levelEditor.edit3D; a position, a
     *    rotation and a scale are Vector3, the rotation in degrees
     *  @property {Level3D|undefined} level - The level object being edited
     *  @property {Array<Level3DObject>} objects - Its objects, the list in the level: read it, edit through change
     *  @property {Set<number>} selection - The selected objects' ids
     *  @property {function(): Array<Level3DObject>} selected - The selected objects
     *  @property {function(number): any} made - What the game made for an object's id
     *  @property {function(function(Array<Level3DObject>): void): boolean} change - Edit a copy of the object list; false
     *    when nothing changed, or when the level can not be edited while its autosave waits for Apply or Drop or an
     *    async onRestart runs
     *  @property {function(string, function(any): any): boolean} changePart - Edit the level's scene, voxels, terrain
     *    or prefabs block; false as change gives it
     *  @property {function(): void} strokeEnd - End the edit: one undo step, and the autosave
     *  @property {function(): void} strokeCancel - Take the edit being made back
     *  @property {function(string, Vector3): number|undefined} place - Add an object of a type at a position, selected;
     *    its id, undefined when there is no such type, a prefab would hold itself, or the level can not be edited
     *    while its autosave waits for Apply or Drop or an async onRestart runs
     *  @property {(object: Level3DObject, pos3D?: Vector3, rotation?: Vector3, scale3D?: Vector3) => void} setTransform -
     *    Write a place, a rotation and a scale on an
     *    object of the list given to change; one left out is kept, one that is not a finite Vector3 asserts and writes
     *    nothing
     *  @property {function(Level3DObject, string, any): void} setProperty - Write a property on an object of the list given
     *    to change, left out of the file when it is the type's default; a value not of the default's kind, or a number
     *    that is not finite, is not written, with an assert, as the load would keep the default
     *  @property {function(Level3DObject): Vector3} pos - An object's position
     *  @property {function(Level3DObject): Vector3} rotation - Its rotation, in degrees
     *  @property {function(Level3DObject): Vector3} scale - Its scale
     *  @property {function(): Vector3|undefined} mousePoint - Where the mouse is on the level or the ground, undefined over the panel
     *  @property {(redo?: boolean) => boolean} undo - Undo, or redo with true; false when there was nothing to undo or
     *    an async onRestart runs
     *  @property {function(): string} toJSON - The level as the text Save writes
     *  @memberof Editor
     */
    /**
     * The level editor, open it to pause the game and edit its level, close it to play on with the changes
     * - One of it, levelEditor, 0 on the debug overlay opens and closes it too
     * - A game makes it its own: it sets the hooks, adds keys, panel buttons and tools, or extends this class and
     *   gives its own with setLevelEditor; the same calls work in the 2D editor and the 3D one, see EDITOR.md
     * - In release builds LevelEditor is a stub that never opens: what a game adds is taken and never called
     * @memberof Editor
     * @example
     * levelEditor.onRestart = ()=> loadLevel(); // adds a Restart button that rebuilds the level
     * levelEditor.onTile = (layer, pos, tile)=> layer.setCollisionData(pos, tile === ladderTile ? -1 : tile ? 1 : 0);
     * levelEditor.addKey('k', ()=> clearEnemies(), 'K: clear the enemies');
     *
     * // or as a class of the game's own
     * class MyEditor extends LevelEditor
     * {
     *     onRestart() { loadLevel(); }
     *     onDraw() { drawSpawnZones(); }
     * }
     * setLevelEditor(new MyEditor);
     */
    export class LevelEditor {
        /** @property {Array<number>|undefined} - The tiles the palette shows, in its order, for a sheet that also holds
         *  sprites and art that are not level tiles; undefined shows every tile of the sheet
         *  @type {Array<number>|undefined} */
        paletteTiles: Array<number> | undefined;
        /** @property {boolean|undefined} - Which level editor opens: true the 3D one, false the 2D one, undefined the
         *  3D one when there is a Render3DPlugin and a level was loaded with level3DLoad or the game has no tile layers
         *  @type {boolean|undefined} */
        use3D: boolean | undefined;
        /** @property {string|undefined} - The tool of the game's own that is on, one added with addTool, undefined
         *  while a tool of the editor's is
         *  @type {string|undefined} */
        tool: string | undefined;
        /** @type {Object<string, {action: function(boolean): unknown, help: string|undefined, warned: boolean}>} */
        keys: {
            [x: string]: {
                action: (arg0: boolean) => unknown;
                help: string | undefined;
                warned: boolean;
            };
        };
        /** @type {Array<{label: string, onClick: Function, title: string}>} */
        buttons: Array<{
            label: string;
            onClick: Function;
            title: string;
        }>;
        /** @type {Object<string, EditorTool<any>>} */
        tools: {
            [x: string]: EditorTool<any>;
        };
        /** What the game does when the 2D editor paints a tile, like setting its collision or its look the way the
         *  game does when it loads the level; set it or override it, without one the collision layer gets collision 1
         *  where there is a tile
         *  @param {TileLayer} layer - The layer painted
         *  @param {Vector2} pos - The cell's position in the layer
         *  @param {number|undefined} tile - The tile painted, undefined when erased */
        onTile(layer: TileLayer, pos: Vector2, tile: number | undefined): void;
        /** Rebuild the level from what the editor changed; set it or override it and the editor has a Restart button,
         *  which calls it after switching to play
         *  - It may be async: till its promise settles, every action that starts a restart waits, with a note at the
         *    mouse: Restart, and in the 2D editor a resize, its undo and redo, and Apply or Reset of another size, an
         *    Apply of the same size going in as any tile edit, and the 3D editor takes no edit, undo or Reset; the
         *    game is held still while the editor is open, so one that waits for its frames, a fade, finishes once the editor
         *    closes, which Play and Escape do then with no player put at the mouse, and with no debug key the 3D editor
         *    stays closed till it settles, then opens again; the 2D editor takes no object edit meanwhile, which the
         *    restart would make a second time, nor an undo of one, an Apply carrying object edits, a Reset putting objects
         *    back, or a Clear, Cut, drag or stamp with All Layers holding objects, each refused whole; tile edits go in; a promise that never settles makes restarts wait till the page reloads
         *  @return {void|Promise<void>} */
        onRestart(): void | Promise<void>;
        /** Put the player at a position, a Vector2 in the 2D editor and a Vector3 in the 3D one; set it or override it
         *  and the editor has Play from mouse, which starts play there
         *  @param {Vector2|Vector3} pos - A Vector2 from the 2D editor, a Vector3 from the 3D one */
        onPlayFrom(pos: Vector2 | Vector3): void;
        /** Called when the editor opens, to set or override */
        onOpen(): void;
        /** Called when the editor closes and the game plays on, to set or override */
        onClose(): void;
        /** Called each frame while the editor is open, to set or override */
        onUpdate(): void;
        /** Called while the editor draws the level, to draw overlays of the game's own in it, to set or override */
        onDraw(): void;
        /** Called once when the editor's panel is made, with a box in it for the game's own controls, to set or override
         *  @param {HTMLElement} element */
        onPanel(element: HTMLElement): void;
        /** Called by Save with the text of the file and its name; return true when the game kept it itself, and the
         *  editor writes no file, to set or override; it may be async
         *  @param {string} text
         *  @param {string} fileName
         *  @return {boolean|void|Promise<boolean|void>} */
        onSave(text: string, fileName: string): boolean | void | Promise<boolean | void>;
        /** True while the editor is open, the game is paused under it
         *  @return {boolean} */
        get isOpen(): boolean;
        /** True when the editor in use is the 3D one, as use3D says, since a 3D level was loaded, or in a 3D
         *  game with no tile layers
         *  @return {boolean} */
        get is3D(): boolean;
        /** The 2D editor's edit functions, for a key, a button or a tool of the game's own: map, the Tiled map; layer,
         *  the selected TileLayer; objects, a copy of the selected object layer's; hover, the cell under the mouse;
         *  selection, the selected objects' ids; paint(cell, tile, direction, mirror), a tile index, -1 erases;
         *  changeObjects((list)=> ...); setProperty(object, name, value); strokeEnd() and strokeCancel(); bulk(()=> ...);
         *  undo(redo); toJSON()
         *  @return {EditorEdit2D} */
        get edit2D(): EditorEdit2D;
        /** The 3D editor's edit functions, undefined without the 3D plugins: level; objects; selection, a Set of ids;
         *  selected(); made(id); change((list)=> ...); changePart(name, (part)=> ...); strokeEnd() and strokeCancel();
         *  place(type, pos3D); setTransform(object, pos3D, rotationDegrees, scale3D); setProperty(object, name, value);
         *  pos(object), rotation(object) and scale(object); mousePoint(); undo(redo); toJSON()
         *  @return {EditorEdit3D|undefined} */
        get edit3D(): EditorEdit3D | undefined;
        /** Add a key of the game's own to the editor, the 2D and the 3D one
         *  - Escape and 0 ('Digit0' too) are the editor's own, to play and to exit, and Ctrl is the one modifier:
         *    Shift is given to the action
         *  @param {string} key - A letter or digit, 'k', a key's name in any case, 'Delete', 'F2', 'Enter', 'Space', or a
         *    key code with its capital, 'ShiftLeft', 'Numpad1', 'KeyE', which both editors read; 'ctrl+k' with Ctrl or Cmd
         *  @param {function(boolean): unknown} action - Called with whether Shift is held; returning false says it did
         *    nothing, and the key is left to the browser in the 2D editor; the 3D editor reads keys in its update, after
         *    the browser has them, so it keeps every key added here from the browser
         *  @param {string} [helpLine] - A line for the editor's help */
        addKey(key: string, action: (arg0: boolean) => unknown, helpLine?: string): void;
        /** Add a button of the game's own to the editor's panel
         *  @param {string} label
         *  @param {Function} onClick
         *  @param {string} [title] - What it says when the mouse is over it */
        addButton(label: string, onClick: Function, title?: string): void;
        /** Add a tool of the game's own: a button in the panel by its name, and while it is on the left button in the
         *  level is its, not the editor's own tools'
         *  - Each callback is given {pos, cell, lastCell, ray, shift, ctrl}: pos is where the mouse is in the level, a
         *    Vector2 in 2D and a Vector3 on the level or the ground in 3D; cell is the tile under it in 2D, and lastCell
         *    the one at the callback before in a drag, to fill the cells a quick drag skipped; ray is the mouse's in 3D
         *  - What the callbacks change through edit2D or edit3D is one undo: the editor ends the stroke at the release,
         *    and takes it back when the right button, Escape or a two finger pinch ends the press, with no onRelease
         *  @template [P=Vector2]
         *  @param {string} name
         *  @param {EditorTool<P>} tool - {key, hint, onPress, onDrag, onRelease, onDraw}, each optional; onPress returning
         *    false says the press was not the tool's */
        addTool<P = Vector2>(name: string, tool: EditorTool<P>): void;
        /** Open the editor, pausing the game; until close(), Escape (the debug key) switches between playing and editing */
        open(): void;
        /** Close the editor and end its session, the game carries on with the changes and Escape opens the debug
         *  overlay again */
        close(): void;
    }
    /** Make a level editor of the game's own the one in use: an instance of a class that extends LevelEditor, with
     *  the game's hooks as its methods; set it before the editor opens
     *  @param {LevelEditor} editor
     *  @memberof Editor */
    export function setLevelEditor(editor: LevelEditor): void;
    /** Asserts if the expression is false, does nothing in release builds
     *  Halts execution if the assert fails and throws an error
     *  @param {*} assert - any value, the assert fails when it is falsy
     *  @param {...Object} output - error message output
     *  @memberof Debug */
    export function ASSERT(assert: any, ...output: any[]): void;
    /** Log to console if debug is enabled, does nothing in release builds
     *  @param {...Object} output - message output
     *  @memberof Debug */
    export function LOG(...output: any[]): void;
    /** Size to render debug points by default
     *  @type {number}
     *  @default
     *  @memberof Debug */
    export const debugPointSize: number;
    /** Draw a debug rectangle in world space, or on the screen with screenSpace
     *  @param {Vector2} pos
     *  @param {Vector2} [size=vec2()]
     *  @param {Color|string} [color]
     *  @param {number} [time]
     *  @param {number} [angle]
     *  @param {boolean} [fill]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @memberof Debug */
    export function debugRect(pos: Vector2, size?: Vector2, color?: string | Color, time?: number, angle?: number, fill?: boolean, screenSpace?: boolean): void;
    /** Draw a debug poly in world space, or on the screen with screenSpace
     *  @param {Vector2} pos
     *  @param {Array<Vector2>} points
     *  @param {Color|string} [color]
     *  @param {number} [time]
     *  @param {number} [angle]
     *  @param {boolean} [fill]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @memberof Debug */
    export function debugPoly(pos: Vector2, points: Array<Vector2>, color?: string | Color, time?: number, angle?: number, fill?: boolean, screenSpace?: boolean): void;
    /** Draw a debug circle in world space, or on the screen with screenSpace
     *  @param {Vector2} pos
     *  @param {number} [size] - diameter
     *  @param {Color|string} [color]
     *  @param {number} [time]
     *  @param {boolean} [fill]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @memberof Debug */
    export function debugCircle(pos: Vector2, size?: number, color?: string | Color, time?: number, fill?: boolean, screenSpace?: boolean): void;
    /** Draw a debug point in world space, or on the screen with screenSpace
     *  @param {Vector2} pos
     *  @param {Color|string} [color]
     *  @param {number} [time]
     *  @param {number} [angle]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @memberof Debug */
    export function debugPoint(pos: Vector2, color?: string | Color, time?: number, angle?: number, screenSpace?: boolean): void;
    /** Draw a debug line in world space, or on the screen with screenSpace
     *  @param {Vector2} posA
     *  @param {Vector2} posB
     *  @param {Color|string} [color]
     *  @param {number} [width]
     *  @param {number} [time]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @memberof Debug */
    export function debugLine(posA: Vector2, posB: Vector2, color?: string | Color, width?: number, time?: number, screenSpace?: boolean): void;
    /** Draw a debug combined axis aligned bounding box in world space, or on the screen with screenSpace
     *  @param {Vector2} posA
     *  @param {Vector2} sizeA
     *  @param {Vector2} posB
     *  @param {Vector2} sizeB
     *  @param {Color|string} [color]
     *  @param {number} [time]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @memberof Debug */
    export function debugOverlap(posA: Vector2, sizeA: Vector2, posB: Vector2, sizeB: Vector2, color?: string | Color, time?: number, screenSpace?: boolean): void;
    /** Draw debug text in world space, or on the screen with screenSpace
     *  @param {string|number} text
     *  @param {Vector2} pos
     *  @param {number} [size]
     *  @param {Color|string} [color]
     *  @param {number} [time]
     *  @param {number} [angle]
     *  @param {string} [font]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @memberof Debug */
    export function debugText(text: string | number, pos: Vector2, size?: number, color?: string | Color, time?: number, angle?: number, font?: string, screenSpace?: boolean): void;
    /** Clear all debug primitives in the list
     *  @memberof Debug */
    export function debugClear(): void;
    /** Trigger debug system to take a screenshot
     *  @memberof Debug */
    export function debugScreenshot(): void;
    /** Breaks on all asserts/errors, hides the canvas, and shows message in plain text
     *  This is a good function to call at the start of your game to catch all errors
     *  In release builds this function has no effect
     *  @memberof Debug */
    export function debugShowErrors(): void;
    /**
     * LittleJS Engine Settings
     * - All settings for the engine are here
     * @namespace Settings
     */
    /** Position of camera in world space
     *  @type {Vector2}
     *  @default Vector2()
     *  @memberof Settings */
    export let cameraPos: Vector2;
    /** Rotation angle of camera in world space
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let cameraAngle: number;
    /** Scale of camera in world space
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let cameraScale: number;
    /** How far a full camera shake moves the view, in world units, see cameraShake
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let cameraShakeDistance: number;
    /** How far a full camera shake turns the view, in radians, see cameraShake
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let cameraShakeAngle: number;
    /** How much camera shake fades each second, 1 takes a full shake to nothing in a second, see cameraShake
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let cameraShakeDecay: number;
    /** Scale applied to engine time, can be used for slow motion or fast forward
     *  - 1 is normal speed, 2 is double speed, 0.5 is half speed
     *  - 0 freezes the game like a pause without setting the paused flag, gameUpdatePost and input still run
     *  - Should be >= 0; stacks multiplicatively with the debug +/- shortcut
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let timeScale: number;
    /** Enable applying color to tiles when using canvas2d
     *  - This is slower but should be the same as WebGL rendering
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let canvasColorTiles: boolean;
    /** Color to clear the canvas to before render, does not clear if alpha is 0
     *  @type {Color}
     *  @memberof Settings */
    export let canvasClearColor: Color;
    /** The max size of the canvas in css pixels, centered if window is larger
     *  - Not affected by canvasPixelRatio, the backing store may be larger than this
     *  @type {Vector2}
     *  @default Vector2(3840,2160)
     *  @memberof Settings */
    export let canvasMaxSize: Vector2;
    /** Minimum aspect ratio of the canvas (width/height), unused if 0
     *  Can be used with canvasMaxAspect to limit aspect ratio
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let canvasMinAspect: number;
    /** Maximum aspect ratio of the canvas (width/height), unused if 0
     *  Can be used with canvasMinAspect to limit aspect ratio
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let canvasMaxAspect: number;
    /** Fixed size of the canvas in css pixels, if enabled canvas size never changes
     * - canvasPixelRatio still applies, it only scales the backing store
     *  @type {Vector2}
     *  @default Vector2()
     *  @memberof Settings */
    export let canvasFixedSize: Vector2;
    /** Use nearest canvas scaling for more pixelated look
     *  - If enabled sets css image-rendering:pixelated
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let canvasPixelated: boolean;
    /** Disables texture filtering for crisper pixel art
     *  - Leave true for pixel art so sprites stay sharp when scaled (uses NEAREST filtering)
     *  - Set false for smooth/high-resolution art to enable bilinear filtering and mipmaps; those textures upload
     *    premultiplied, so filtering does not pull dark from see through texels into the edges
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let tilesPixelated: boolean;
    /** Scale factor applied to the canvas resolution for sharper rendering
     *  Pass 1 for no scaling, a number for an explicit ratio, or undefined to track devicePixelRatio each frame.
     *  - Only the backing store scales, so this changes sharpness and nothing else
     *  - mainCanvasSize, cameraScale, mousePos and screen space stay in css pixels,
     *    so the same code draws the same size at any ratio
     *  - Pixel art usually looks best left at 1 or set to whole numbers,
     *    a fractional ratio samples texels unevenly
     *  @type {number|undefined}
     *  @default
     *  @memberof Settings */
    export let canvasPixelRatio: number | undefined;
    /** Default font used for text rendering
     *  @type {string}
     *  @default
     *  @memberof Settings */
    export let fontDefault: string;
    /** Enable to show the LittleJS splash screen on startup, must be set before engineInit
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let showSplashScreen: boolean;
    /** The loading screen, drawn after the splash while the images, gameInit and what they load are loading, once that
     *  takes more than half a second: a function given the part done, 0 to 1, or undefined for none, which leaves the
     *  screen blank; the default says Loading over a bar
     *  @type {LoadingScreenCallback|undefined}
     *  @memberof Settings */
    export let loadingScreen: LoadingScreenCallback | undefined;
    /** Disables all rendering, audio, and input for servers, must be set before engineInit
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let headlessMode: boolean;
    /** Disables the automatic requestAnimationFrame loop so the engine only
     *  advances when engineStep is called, for tests and frame-stepping tools
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let engineManualStep: boolean;
    /** Run one update per display frame with timeDelta the time it covers, in place of fixed updates at frameRate
     *  - Per-frame values are not scaled: velocity, gravity, damping and particle speeds act once per update, so a
     *    game that turns this on scales its own movement by timeDelta
     *  - Values in seconds follow real time as they are: time, timers, particle emit rate and life, animation, Box2D
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let engineVariableStep: boolean;
    /** Default size of tiles in pixels
     *  @type {Vector2}
     *  @default Vector2(16,16)
     *  @memberof Settings */
    export let tileDefaultSize: Vector2;
    /** Default padding pixels around tiles
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let tileDefaultPadding: number;
    /** Default amount of pixels smaller to draw tiles to prevent neighbor bleeding
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let tileDefaultBleed: number;
    /** Enable physics solver for collisions, between objects and with tiles
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let enablePhysicsSolver: boolean;
    /** Default object mass for collision calculations (how heavy objects are)
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let objectDefaultMass: number;
    /** Fraction of velocity objects keep each frame, 1 keeps all of it, 0 stops at once
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let objectDefaultDamping: number;
    /** Fraction of angular velocity objects keep each frame, 1 keeps all of it, 0 stops at once
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let objectDefaultAngleDamping: number;
    /** How much to bounce when a collision occurs (0-1)
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let objectDefaultRestitution: number;
    /** Fraction of sliding speed objects keep each frame on the ground, 1 is no friction, 0 stops at once
     *  - The more slippery of an object and its ground is used
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let objectDefaultFriction: number;
    /** Clamp max speed to avoid fast objects missing collisions, in world units per frame on each axis
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let objectMaxSpeed: number;
    /** How much gravity to apply to objects, negative Y is down, in world units per frame per frame
     *  @type {Vector2}
     *  @default
     *  @memberof Settings */
    export let gravity: Vector2;
    /** Scales emit rate of particles, useful for low graphics mode (0 disables particle emitters)
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let particleEmitRateScale: number;
    /** Enable WebGL accelerated rendering
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let glEnable: boolean;
    /** Draw in screen space by default: what the screenSpace parameter of the draw and debug functions defaults to, so a
     *  heads up display, or a 3D game that only draws 2D on the screen, can turn it on and leave the flag out
     *  - The engine says its own space when it draws, so objects, tile layers and particles stay in world space, but a
     *    game's own draws follow it, a render() override included: turn it on around the hud, or pass false there
     *  - Sizes and widths keep their defaults, which are world sized, so pass them in pixels
     *  - drawText has no screenSpace and stays in world space, drawTextScreen is the one for the screen
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let drawScreenSpace: boolean;
    /** How many sided poly to use when drawing circles and ellipses with WebGL
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let glCircleSides: number;
    /** Should gamepads be allowed
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let gamepadsEnable: boolean;
    /** If true, the dpad input is also routed to the left analog stick (for better accessibility)
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let gamepadDirectionEmulateStick: boolean;
    /** If true, axes that do not rest near center are ignored on gamepads without
     *  standard mapping. Steering wheels and flight sticks report pedal and throttle
     *  axes that rest at full deflection, which otherwise reads as a stick held down.
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let gamepadAxisFilterEnable: boolean;
    /** If true the WASD keys are also routed to the direction keys (for better accessibility)
     *  - Turn it off for a game with two players on one keyboard, one on WASD and one on the arrows
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let inputWASDEmulateDirection: boolean;
    /** True if touch input is enabled for mobile devices
     *  - Touch events will be routed to mouse events
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let touchInputEnable: boolean;
    /** True if touch gamepad should appear on mobile devices
     *  - Supports left analog stick, 4 face buttons and start button (button 9)
     *  - setTouchGamepadRightStick(true) for a right analog stick in place of the face buttons
     *  - Analog stick buttons 10 and 11 are also activated when virtual sticks are touched
     *  - Rendered as a full-viewport HTML/SVG overlay, so controls may sit outside the game canvas
     *  - It is gamepad 0 once touched; a real gamepad being used takes over and hides it until the screen is touched again
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let touchGamepadEnable: boolean;
    /** True if touches outside the gamepad controls should still drive mouse/touch input
     *  - When false (the default), enabling the touch gamepad suppresses touch-to-mouse input entirely
     *  - Set true to also pass touches outside the controls through to the game as mouse/touch input
     *  - Touches on the gamepad controls never drive the mouse regardless of this setting; one beside a control, in the
     *    corner around it, is the game's, and while paused only one on the center button presses start
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let touchGamepadPassthrough: boolean;
    /** True if a pinch of two fingers turns the mouse wheel: touchPinch is added to mouseWheel, so what zooms with
     *  the wheel zooms with a pinch, the mouse is between the two fingers, and a second finger lets go of the button
     *  the first pressed, since a pinch is not a drag; turn it off for a game with its own use for two fingers, the
     *  first finger stays the mouse and touchPinch can still be read; a trackpad pinch, a wheel with Ctrl, is a pinch
     *  too while it is on, and the browser's zoom while it is off
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let touchPinchWheel: boolean;
    /** Bends each mouse and touch position as it comes in, for a game that bends the picture after it is drawn, like a
     *  curved screen, so the mouse points at what is drawn under it: given a screen position, it returns the screen
     *  position of what shows there; undefined leaves positions as they are; not applied while a level editor is open,
     *  which draws flat over the picture
     *  @type {MouseScreenTransform|undefined}
     *  @memberof Settings */
    export let mouseScreenTransform: MouseScreenTransform | undefined;
    /**
     * @callback MouseScreenTransform - Where on the screen the picture shown at a screen position is drawn
     *  - It works in canvas pixels from the canvas's top left corner, before the half pixel mousePosScreen takes off
     *    to be the pixel's number, so a pixel's middle is at its number plus .5
     * @param {Vector2} pos - The mouse or touch position on the screen
     * @return {Vector2}
     * @memberof Settings
     */
    /** Size of center button if touch gamepad should have start button in the center
     *  - Prevents activating when pressed near virtual stick or face buttons
     *  - When the game is paused, any touch will press the button, but with touchGamepadPassthrough only the button,
     *    so the rest of the screen is the game's menu
     *  - Measured in viewport CSS pixels
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let touchGamepadCenterButtonSize: number;
    /** Number of buttons on the right side of the touch gamepad (0-4), using gamepad buttons 0-3
     *  - A count of 1 is a single large button (the size of a stick)
     *  - Ignored when touchGamepadRightStick is set (the right side is a stick instead)
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let touchGamepadButtonCount: number;
    /** True if the touch gamepad should have a left analog stick (or dpad)
     *  - When false, the left side is face buttons (touchGamepadLeftButtonCount) or nothing
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let touchGamepadLeftStick: boolean;
    /** Number of buttons on the left side of the touch gamepad (0-4), using gamepad buttons 4-7
     *  - Only used when touchGamepadLeftStick is false (otherwise the left side is a stick)
     *  - A count of 1 is a single large button (the size of a stick)
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let touchGamepadLeftButtonCount: number;
    /** True if the touch gamepad right side should be an analog stick (or dpad) instead of face buttons
     *  - When set, touchGamepadButtonCount is ignored and the right side is a stick
     *  - Uses an analog stick when touchGamepadAnalog is true, otherwise an 8 way dpad
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let touchGamepadRightStick: boolean;
    /** True if touch gamepad should be analog stick or false to use if 8 way dpad
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let touchGamepadAnalog: boolean;
    /** True if touch gamepad directional controls should float to where you press
     *  - Only affects analog sticks and dpads, not face buttons
     *  - Directional controls re-anchor to where you press within the bottom ~60% of their screen half; the top ~40% passes through to the game
     *  - The right side floats only when it acts as the right analog stick (touchGamepadRightStick is set)
     *  - A center button (touchGamepadCenterButtonSize) still works since it ignores touches near the sticks
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let touchGamepadFloating: boolean;
    /** Size of virtual gamepad for touch devices in viewport CSS pixels
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let touchGamepadSize: number;
    /** Transparency of touch gamepad overlay
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let touchGamepadAlpha: number;
    /** How long to display the touch gamepad on screen in seconds, set to 0 to always display,
     *  from the start on a touch device; using a real gamepad still hides it until the screen is touched
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let touchGamepadDisplayTime: number;
    /** Duration in ms to vibrate when a touch gamepad face button or start button is pressed
     *  - Set to 0 to disable, also requires vibrateEnable and hardware support (ignored on iOS)
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let touchGamepadVibration: number;
    /** Allow vibration hardware if it exists
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let vibrateEnable: boolean;
    /** All audio code can be disabled and removed from build
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let soundEnable: boolean;
    /** Play sound with an iPhone's silent switch on, as media does; off by default, so the switch mutes the game as it
     *  does a ringtone, and the player's own music keeps playing beside it; Safari 16.4 and up, elsewhere it does nothing
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let soundIgnoreSilentSwitch: boolean;
    /** Volume scale to apply to all sound, music and speech
     *  Use setSoundVolume to also update the audio master gain immediately
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let soundVolume: number;
    /** Default range where sound no longer plays
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let soundDefaultRange: number;
    /** Default range percent to start tapering off sound (0-1)
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let soundDefaultTaper: number;
    /** Pause all sound while the page is hidden, and pick up where it was when it shows again
     *  - A hidden page stops the game, so without this a looping sound plays on over a frozen game
     *  - Turn it off to keep music playing in a background tab
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let soundPauseWhenHidden: boolean;
    /** Pause all sound while the window does not have focus, and pick up where it was when it comes back
     *  - The game keeps running behind another window, only its sound stops
     *  - Off by default, since many players like the music to play on while they look at something else
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let soundPauseWhenBlurred: boolean;
    /** The longest startup waits for each sound file, in seconds from when it starts loading, 0 for no limit
     *  - A file that takes longer goes on loading and can be played once it is in, so a slow or stuck one does not
     *    hold the game on the loading screen
     *  - Set it before the sounds are made
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let soundLoadTimeout: number;
    /** Set position of camera in world space
     *  @param {Vector2} pos
     *  @memberof Settings */
    export function setCameraPos(pos: Vector2): void;
    /** Set angle of camera in world space
     *  @param {number} angle
     *  @memberof Settings */
    export function setCameraAngle(angle: number): void;
    /** Set scale of camera in world space
     *  @param {number} scale - Pixels per world unit, above 0
     *  @memberof Settings */
    export function setCameraScale(scale: number): void;
    /** Set how far a full camera shake moves the view, in world units
     *  @param {number} distance
     *  @memberof Settings */
    export function setCameraShakeDistance(distance: number): void;
    /** Set how far a full camera shake turns the view, in radians
     *  @param {number} angle
     *  @memberof Settings */
    export function setCameraShakeAngle(angle: number): void;
    /** Set how much camera shake fades each second
     *  @param {number} decay
     *  @memberof Settings */
    export function setCameraShakeDecay(decay: number): void;
    /** Set scale applied to engine time
     *  - 0 freezes the game like a pause, gameUpdatePost and input still run so the game can set it back
     *  - Above 1 the fixed step runs that many updates each frame, so a large scale costs as many updates; past 100,
     *    about 300 updates a frame, a frame that falls behind does not catch up, so the page never freezes on a huge one,
     *    and a pause set during a catch up drops the rest of that frame's ticks
     *  @param {number} scale - 0 or more, finite
     *  @memberof Settings */
    export function setTimeScale(scale: number): void;
    /** Set if tiles should be colorized when using canvas2d
     *  This can be slower but results should look nearly identical to WebGL rendering
     *  It can be enabled/disabled at any time
     *  Optimized for performance, and will use faster method if color is white or untextured
     *  @param {boolean} colorTiles
     *  @memberof Settings */
    export function setCanvasColorTiles(colorTiles: boolean): void;
    /** Set color to clear the canvas to before render, does not clear if alpha is 0
     *  @param {Color} color
     *  @memberof Settings */
    export function setCanvasClearColor(color: Color): void;
    /** Set max size of the canvas
     *  @param {Vector2} size
     *  @memberof Settings */
    export function setCanvasMaxSize(size: Vector2): void;
    /** Set minimum aspect ratio of the canvas (width/height), unused if 0
     *  @param {number} aspect
     *  @memberof Settings */
    export function setCanvasMinAspect(aspect: number): void;
    /** Set maximum aspect ratio of the canvas (width/height), unused if 0
     *  @param {number} aspect
     *  @memberof Settings */
    export function setCanvasMaxAspect(aspect: number): void;
    /** Set fixed size of the canvas
     *  @param {Vector2} size
     *  @memberof Settings */
    export function setCanvasFixedSize(size: Vector2): void;
    /** Use nearest scaling algorithm for canvas for more pixelated look
     *  @param {boolean} pixelated
     *  @memberof Settings */
    export function setCanvasPixelated(pixelated: boolean): void;
    /** Disables texture filtering for crisper pixel art
     *  - Leave true for pixel art; set false for smooth/high-resolution art
     *  - Set it before engineInit, a texture already loaded keeps the filtering it was made with
     *  @param {boolean} pixelated
     *  @memberof Settings */
    export function setTilesPixelated(pixelated: boolean): void;
    /** Set the canvas pixel ratio, scales the render resolution for sharper output
     *  Pass a number for an explicit ratio, or call with no argument to track devicePixelRatio each frame.
     *  - The canvas stays the same size on screen and everything draws the same
     *    size, it just renders at a higher resolution so nothing looks blurry
     *  - Game code is unaffected, it always works in css pixels
     *  @param {number} [pixelRatio]
     *  @example
     *  // render at native resolution, capped so phones don't pay for 3x
     *  setCanvasPixelRatio(min(devicePixelRatio, 2));
     *  @memberof Settings */
    export function setCanvasPixelRatio(pixelRatio?: number): void;
    /** Get the pixel ratio currently applied to the canvas backing store
     *  - Resolves canvasPixelRatio, falling back to devicePixelRatio when it is undefined
     *  - Game code works in css pixels so this is rarely needed, it is for sizing
     *    render targets and viewports that must match the backing store
     *  @return {number}
     *  @memberof Settings */
    export function getCanvasPixelRatio(): number;
    /** Set default font used for text rendering
     *  - A family name with spaces or digits goes in quotes, as "'Press Start 2P'", or the canvas does not take it
     *  @param {string} font
     *  @memberof Settings */
    export function setFontDefault(font: string): void;
    /** Set if the LittleJS splash screen should be shown on startup, must be set before engineInit
     *  @param {boolean} show
     *  @memberof Settings */
    export function setShowSplashScreen(show: boolean): void;
    /** Set the loading screen, drawn after the splash while the game loads, once that takes more than half a second
     *  @param {LoadingScreenCallback} [callback] - Draws on mainContext given the part done, 0 to 1; undefined for none
     *  @memberof Settings */
    export function setLoadingScreen(callback?: LoadingScreenCallback): void;
    /** Set to disable rendering, audio, and input for servers, must be set before engineInit
     *  @param {boolean} headless
     *  @memberof Settings */
    export function setHeadlessMode(headless: boolean): void;
    /** Set if the engine only advances when engineStep is called
     *  Set before engineInit for a test or a server; turned on in a running game it stops the loop, and turned off
     *  again it starts the loop from real time; engineStep works once engineInit's promise has resolved
     *  @param {boolean} [enable]
     *  @memberof Settings */
    export function setEngineManualStep(enable?: boolean): void;
    /** Set if the engine runs one update per display frame with timeDelta the time it covers
     *  Can be set before engineInit or while running; turned off it goes back to fixed updates at frameRate
     *  @param {boolean} [enable]
     *  @memberof Settings */
    export function setEngineVariableStep(enable?: boolean): void;
    /** Set if WebGL rendering is enabled
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setGLEnable(enable: boolean): void;
    /** Set whether the draw and debug functions draw in screen space when a call leaves screenSpace out
     *  @param {boolean} screenSpace
     *  @memberof Settings */
    export function setDrawScreenSpace(screenSpace: boolean): void;
    /** Set default size of tiles in pixels
     *  @param {Vector2} size
     *  @memberof Settings */
    export function setTileDefaultSize(size: Vector2): void;
    /** Default padding pixels around tiles
     *  @param {number} padding
     *  @memberof Settings */
    export function setTileDefaultPadding(padding: number): void;
    /** Default amount of pixels smaller to draw tiles to prevent neighbor bleeding
     *  @param {number} bleed
     *  @memberof Settings */
    export function setTileDefaultBleed(bleed: number): void;
    /** Set if collisions are enabled, between objects and with tiles
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setEnablePhysicsSolver(enable: boolean): void;
    /** Set default object mass for collision calculations
     *  @param {number} mass
     *  @memberof Settings */
    export function setObjectDefaultMass(mass: number): void;
    /** Set the fraction of velocity objects keep each frame, 1 keeps all of it, 0 stops at once
     *  @param {number} damp
     *  @memberof Settings */
    export function setObjectDefaultDamping(damp: number): void;
    /** Set the fraction of angular velocity objects keep each frame, 1 keeps all of it, 0 stops at once
     *  @param {number} damp
     *  @memberof Settings */
    export function setObjectDefaultAngleDamping(damp: number): void;
    /** Set how much to bounce when a collision occurs
     *  @param {number} restitution
     *  @memberof Settings */
    export function setObjectDefaultRestitution(restitution: number): void;
    /** Set the fraction of sliding speed objects keep each frame on the ground, 1 is no friction, 0 stops at once
     *  @param {number} friction
     *  @memberof Settings */
    export function setObjectDefaultFriction(friction: number): void;
    /** Set max speed to avoid fast objects missing collisions
     *  @param {number} speed - 0 or more
     *  @memberof Settings */
    export function setObjectMaxSpeed(speed: number): void;
    /** Set how much gravity to apply to objects
     *  @param {Vector2} newGravity
     *  @memberof Settings */
    export function setGravity(newGravity: Vector2): void;
    /** Set the scale for the emit rate of particles, 0 disables particle emitters
     *  @param {number} scale
     *  @memberof Settings */
    export function setParticleEmitRateScale(scale: number): void;
    /** Set how many sided polygons to use when drawing circles and ellipses with WebGL
     *  @param {number} sides
     *  @memberof Settings */
    export function setGLCircleSides(sides: number): void;
    /** Set if touch input is allowed
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setTouchInputEnable(enable: boolean): void;
    /** Set if gamepads are enabled
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setGamepadsEnable(enable: boolean): void;
    /** Set if the dpad input is also routed to the left analog stick
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setGamepadDirectionEmulateStick(enable: boolean): void;
    /** Set if axes that do not rest near center are ignored on non-standard gamepads
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setGamepadAxisFilterEnable(enable: boolean): void;
    /** Set if the WASD keys are also routed to the direction keys
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setInputWASDEmulateDirection(enable: boolean): void;
    /** Set if touch gamepad should appear on mobile devices
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setTouchGamepadEnable(enable: boolean): void;
    /** Set if touches outside the gamepad controls should still drive mouse/touch input
     *  @param {boolean} passthrough
     *  @memberof Settings */
    export function setTouchGamepadPassthrough(passthrough: boolean): void;
    /** Set if a pinch of two fingers turns the mouse wheel
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setTouchPinchWheel(enable: boolean): void;
    /** Set how mouse and touch positions are bent as they come in, to match a picture bent after it is drawn
     *  - Only what is drawn into the bent picture lines up with the mouse; what is drawn flat over it, the debug overlay
     *    among them, does not, and the level editors, which draw flat too, get the mouse unbent
     *  @param {MouseScreenTransform} [transform] - Undefined leaves positions as they are
     *  @example
     *  setMouseScreenTransform(postProcessCurveMouse(.1)); // the mouse follows postProcessCurve(.1)
     *  @memberof Settings */
    export function setMouseScreenTransform(transform?: MouseScreenTransform): void;
    /** Set if touch gamepad should have start button in the center
     *  - Set size to enable the center button
     *  - When the game is paused, any touch will press the button, but with touchGamepadPassthrough only the button
     *  @param {number} size
     *  @memberof Settings */
    export function setTouchGamepadCenterButtonSize(size: number): void;
    /** Set number of buttons on the right side of the touch gamepad (0-4, gamepad buttons 0-3)
     *  @param {number} count
     *  @memberof Settings */
    export function setTouchGamepadButtonCount(count: number): void;
    /** Set if the touch gamepad should have a left analog stick (or dpad)
     *  - Turning it on sets the left button count to 0, and turning it off does not set it back
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setTouchGamepadLeftStick(enable: boolean): void;
    /** Set number of buttons on the left side of the touch gamepad (0-4, gamepad buttons 4-7)
     *  - Only used when touchGamepadLeftStick is false
     *  @param {number} count
     *  @memberof Settings */
    export function setTouchGamepadLeftButtonCount(count: number): void;
    /** Set if the touch gamepad right side is an analog stick (or dpad) instead of face buttons
     *  - Turning it on sets the button count to 0, and turning it off does not set it back
     *  @param {boolean} rightStick
     *  @memberof Settings */
    export function setTouchGamepadRightStick(rightStick: boolean): void;
    /** Set if touch gamepad should be analog stick or 8 way dpad
     *  @param {boolean} analog
     *  @memberof Settings */
    export function setTouchGamepadAnalog(analog: boolean): void;
    /** Set if touch gamepad directional controls should float to where you press
     *  @param {boolean} floating
     *  @memberof Settings */
    export function setTouchGamepadFloating(floating: boolean): void;
    /** Set size of virtual gamepad for touch devices in viewport CSS pixels
     *  @param {number} size
     *  @memberof Settings */
    export function setTouchGamepadSize(size: number): void;
    /** Set transparency of touch gamepad overlay
     *  @param {number} alpha
     *  @memberof Settings */
    export function setTouchGamepadAlpha(alpha: number): void;
    /** Set how long to display the touch gamepad on screen in seconds, set to 0 to always display,
     *  from the start on a touch device; using a real gamepad still hides it until the screen is touched
     *  @param {number} time
     *  @memberof Settings */
    export function setTouchGamepadDisplayTime(time: number): void;
    /** Set duration in ms to vibrate when a touch gamepad face or start button is pressed (0 disables)
     *  @param {number} ms
     *  @memberof Settings */
    export function setTouchGamepadVibration(ms: number): void;
    /** Set to allow vibration hardware if it exists
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setVibrateEnable(enable: boolean): void;
    /** Set if audio is enabled, false turns all sound off; a setting for before sounds are made, since a sound made
     *  while it is off has nothing to play and one already playing goes on; to mute while the game runs, setSoundVolume(0)
     *  @param {boolean} enable
     *  @memberof Settings */
    export function setSoundEnable(enable: boolean): void;
    /** Set if sound plays with an iPhone's silent switch on, as media does, which also pauses the player's own music
     *  @param {boolean} ignore
     *  @memberof Settings */
    export function setSoundIgnoreSilentSwitch(ignore: boolean): void;
    /** Set volume scale to apply to all sound, music and speech
     *  @param {number} volume
     *  @memberof Settings */
    export function setSoundVolume(volume: number): void;
    /** Set default range where sound no longer plays
     *  @param {number} range
     *  @memberof Settings */
    export function setSoundDefaultRange(range: number): void;
    /** Set default range percent to start tapering off sound
     *  @param {number} taper
     *  @memberof Settings */
    export function setSoundDefaultTaper(taper: number): void;
    /** Set if all sound pauses while the page is hidden, taking effect at once
     *  @param {boolean} pause
     *  @memberof Settings */
    export function setSoundPauseWhenHidden(pause: boolean): void;
    /** Set if all sound pauses while the window does not have focus, taking effect at once
     *  @param {boolean} pause
     *  @memberof Settings */
    export function setSoundPauseWhenBlurred(pause: boolean): void;
    /** Set the longest startup waits for each sound file, for the sounds made after
     *  @param {number} seconds - 0 for no limit
     *  @memberof Settings */
    export function setSoundLoadTimeout(seconds: number): void;
    /** Set if watermark with FPS should be shown
     *  @param {boolean} show
     *  @memberof Debug */
    export function setDebugWatermark(show: boolean): void;
    /** Set key code used to toggle debug mode, Esc by default, '' for none
     *  @param {string} key - A key code like 'Escape' or 'Backquote', with a capital, not a character like '`'
     *  @memberof Debug */
    export function setDebugKey(key: string): void;
    /** Set if the debug keys work while the overlay is closed, the number keys and the +/- time keys
     *  @param {boolean} [enable]
     *  @memberof Debug */
    export function setDebugKeysAlways(enable?: boolean): void;
    /** Set the width in pixels of the outlines debug shapes are drawn with
     *  @param {number} width
     *  @memberof Debug */
    export function setDebugLineWidth(width: number): void;
    /** Set if the tweakables panel is shown, as 9 does while the debug overlay is open
     *  @param {boolean} [show]
     *  @memberof Debug */
    export function setDebugTweakables(show?: boolean): void;
    /** Open or close the debug overlay from code, as the debug key does; does nothing in release builds
     *  @param {boolean} [show]
     *  @memberof Debug */
    export function setDebugOverlay(show?: boolean): void;
    /**
     * LittleJS Math Classes and Functions
     * - Comprehensive math utilities for game development
     * - Vector2 class for 2D positions, directions, and math operations
     * - Color class for RGBA colors with interpolation and manipulation
     * - RandomGenerator for seeded pseudo-random number generation
     * - Math shortcuts (PI, abs, floor, ceil, min, max, sin, cos, etc.)
     * - Interpolation functions (lerp, smoothStep, percent)
     * - Clamping, wrapping, and modulo operations
     * - Angle utilities with wrap-around support
     * - Collision detection (overlapping, intersection, line tests)
     * - Random number generation and seeding
     * - Type checking utilities
     * @namespace Math
     */
    /** The value of PI
     *  @type {number}
     *  @default Math.PI
     *  @memberof Math */
    export const PI: number;
    /** Returns absolute value of value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export const abs: (x: number) => number;
    /** Returns floored value of value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export const floor: (x: number) => number;
    /** Returns ceiled value of value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export const ceil: (x: number) => number;
    /** Returns rounded value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export const round: (x: number) => number;
    /** Returns lowest value passed in
     *  @param {...number} values
     *  @return {number}
     *  @memberof Math */
    export const min: (...values: number[]) => number;
    /** Returns highest value passed in
     *  @param {...number} values
     *  @return {number}
     *  @memberof Math */
    export const max: (...values: number[]) => number;
    /** Returns the sign of value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export function sign(x: number): number;
    /** Returns hypotenuse of values passed in
     *  @param {...number} values
     *  @return {number}
     *  @memberof Math */
    export const hypot: (...values: number[]) => number;
    /** Returns log2 of value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export function log2(x: number): number;
    /** Returns sin of value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export const sin: (x: number) => number;
    /** Returns cos of value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export const cos: (x: number) => number;
    /** Returns tan of value passed in
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export const tan: (x: number) => number;
    /** Returns atan2 of values passed in
     *  @param {number} y
     *  @param {number} x
     *  @return {number}
     *  @memberof Math */
    export const atan2: (y: number, x: number) => number;
    /** Returns first param modulo the second param, but adjusted so negative numbers work as expected
     *  @param {number} dividend
     *  @param {number} [divisor]
     *  @return {number}
     *  @memberof Math */
    export function mod(dividend: number, divisor?: number): number;
    /** Clamps the value between max and min
     *  @param {number} value
     *  @param {number} [min]
     *  @param {number} [max]
     *  @return {number}
     *  @memberof Math */
    export function clamp(value: number, min?: number, max?: number): number;
    /** Returns what percentage the value is between valueA and valueB, clamped to 0-1
     *  @param {number} value
     *  @param {number} valueA
     *  @param {number} valueB
     *  @return {number}
     *  @memberof Math */
    export function percent(value: number, valueA: number, valueB: number): number;
    /** Returns signed wrapped distance between the two values passed in, A minus B, the shortest way round
     *  @param {number} valueA
     *  @param {number} valueB
     *  @param {number} [wrapSize]
     *  @return {number}
     *  @memberof Math */
    export function distanceWrap(valueA: number, valueB: number, wrapSize?: number): number;
    /** Linearly interpolates between values passed in with wrapping, percent is clamped to 0-1
     *  @param {number} valueA
     *  @param {number} valueB
     *  @param {number} percent
     *  @param {number} [wrapSize]
     *  @return {number}
     *  @memberof Math */
    export function lerpWrap(valueA: number, valueB: number, percent: number, wrapSize?: number): number;
    /** Returns signed wrapped distance between the two angles passed in, A minus B, the shortest way round
     *  @param {number} angleA
     *  @param {number} angleB
     *  @return {number}
     *  @memberof Math */
    export function distanceAngle(angleA: number, angleB: number): number;
    /** Linearly interpolates between the angles passed in with wrapping, percent is clamped to 0-1
     *  @param {number} angleA
     *  @param {number} angleB
     *  @param {number} percent
     *  @return {number}
     *  @memberof Math */
    export function lerpAngle(angleA: number, angleB: number, percent: number): number;
    /** Linearly interpolates between values passed in using percent, percent is clamped to 0-1
     *  @param {number} valueA
     *  @param {number} valueB
     *  @param {number} percent
     *  @return {number}
     *  @memberof Math */
    export function lerp(valueA: number, valueB: number, percent: number): number;
    /** Gets percent between percentA and percentB and linearly interpolates between lerpA and lerpB
     *  A shortcut for lerp(lerpA, lerpB, percent(value, percentA, percentB))
     *  @param {number} value
     *  @param {number} percentA
     *  @param {number} percentB
     *  @param {number} lerpA
     *  @param {number} lerpB
     *  @return {number}
     *  @memberof Math */
    export function percentLerp(value: number, percentA: number, percentB: number, lerpA: number, lerpB: number): number;
    /** Applies smoothstep function to the percentage value, clamped between 0 and 1
     *  @param {number} percent
     *  @return {number}
     *  @memberof Math */
    export function smoothStep(percent: number): number;
    /** Returns the nearest whole power of two not less than the value, 1 for a value of 1 or less
     *  @param {number} value
     *  @return {number}
     *  @memberof Math */
    export function nearestPowerOfTwo(value: number): number;
    /** Checks if the value passed in is a power of two
     *  @param {number} value
     *  @return {boolean}
     *  @memberof Math */
    export function isPowerOfTwo(value: number): boolean;
    /** Returns true if two axis aligned bounding boxes are overlapping
     *  this can be used for simple collision detection between objects
     *  @param {Vector2} posA - Center of box A
     *  @param {Vector2} sizeA - Size of box A
     *  @param {Vector2} posB - Center of box B
     *  @param {Vector2} [sizeB=vec2()] - Size of box B, uses a point if undefined
     *  @return {boolean} - True if overlapping
     *  @memberof Math */
    export function isOverlapping(posA: Vector2, sizeA: Vector2, posB: Vector2, sizeB?: Vector2): boolean;
    /** Returns true if a line segment is intersecting an axis aligned box
     *  @param {Vector2} start - Start of raycast
     *  @param {Vector2} end   - End of raycast
     *  @param {Vector2} pos   - Center of box
     *  @param {Vector2} size  - Size of box
     *  @return {boolean}      - True if intersecting
     *  @memberof Math */
    export function isIntersecting(start: Vector2, end: Vector2, pos: Vector2, size: Vector2): boolean;
    /** Returns the vector to move circle A by so it no longer overlaps circle B, or undefined
     *  @param {Vector2} posA - Center of circle A
     *  @param {number} radiusA
     *  @param {Vector2} posB - Center of circle B
     *  @param {number} radiusB
     *  @return {Vector2|undefined}
     *  @memberof Math */
    export function collideCircleCircle(posA: Vector2, radiusA: number, posB: Vector2, radiusB: number): Vector2 | undefined;
    /** Returns the vector to move a circle out of an axis aligned box, or undefined
     *  @param {Vector2} pos - Center of the circle
     *  @param {number} radius
     *  @param {Vector2} boxPos - Center of the box
     *  @param {Vector2} boxSize - Full size of the box
     *  @return {Vector2|undefined}
     *  @memberof Math */
    export function collideCircleBox(pos: Vector2, radius: number, boxPos: Vector2, boxSize: Vector2): Vector2 | undefined;
    /** Returns the vector to move box A by so it no longer overlaps box B, the shortest way out, or undefined
     *  - isOverlapping is the yes or no version of this
     *  @param {Vector2} posA - Center of box A
     *  @param {Vector2} sizeA - Full size of box A
     *  @param {Vector2} posB - Center of box B
     *  @param {Vector2} sizeB - Full size of box B
     *  @return {Vector2|undefined}
     *  @memberof Math */
    export function collideBoxBox(posA: Vector2, sizeA: Vector2, posB: Vector2, sizeB: Vector2): Vector2 | undefined;
    /**
     * @callback LineTestFunction - Checks if a position is colliding
     * @param {Vector2} pos
     * @return {unknown} - Truthy where it collides, which ends the cast
     * @memberof Math
     */
    /**
     * Casts a ray and returns position of the first collision found, or undefined if none are found
     * - A ray of no length tests the cell it starts in, and a hit there is its start, with a normal of 0
     * @param {Vector2} posStart
     * @param {Vector2} posEnd
     * @param {LineTestFunction} testFunction - Check if colliding
     * @param {Vector2} [normal] - Optional vector to store the normal
     * @return {Vector2|undefined} - Position of the collision or undefined if none found
     * @memberof Math */
    export function lineTest(posStart: Vector2, posEnd: Vector2, testFunction: LineTestFunction, normal?: Vector2): Vector2 | undefined;
    /** Returns an oscillating wave between 0 and amplitude with frequency of 1 Hz by default
     *  @param {number} [frequency] - Frequency of the wave in Hz
     *  @param {number} [amplitude] - Amplitude (max height) of the wave
     *  @param {number} [t=time]    - Value to use for time of the wave
     *  @param {number} [offset]    - Value to use for time offset of the wave
     *  @param {number} [type]      - Wave type: 0=sine, 1=triangle, 2=square, 3=sawtooth
     *  @return {number}            - Value waving between 0 and amplitude
     *  @memberof Math */
    export function oscillate(frequency?: number, amplitude?: number, t?: number, offset?: number, type?: number): number;
    /** Formats seconds to mm:ss style for display purposes
     *  @param {number} t - time in seconds
     *  @return {string}
     *  @memberof Utilities */
    export function formatTime(t: number): string;
    /** Fetches a JSON file from a URL and returns the parsed JSON object. Must be used with await!
     *  @param {string} url - URL of JSON file
     *  @return {Promise<any>} - The parsed JSON, any shape, as response.json() gives it
     *  @memberof Utilities */
    export function fetchJSON(url: string): Promise<any>;
    /** Save a text file to disk
     *  @param {string} text
     *  @param {string} [filename]
     *  @param {string} [type]
     *  @memberof Utilities */
    export function saveText(text: string, filename?: string, type?: string): void;
    /** Create an offscreen canvas to draw into, and return its 2D context
     *  - The canvas is context.canvas, which is what TextureInfo and the like take
     *  - A browser with no OffscreenCanvas, Safari before 16.4, gets a canvas element that is not on the page
     *  @param {number} width - In pixels
     *  @param {number} [height] - In pixels, defaults to the width for a square
     *  @param {boolean} [willReadFrequently] - Keep it in normal memory, faster when getImageData is called on it often, and
     *    for a picture painted once and made a TextureInfo: the browser can wipe any other canvas when the GPU resets
     *  @return {OffscreenCanvasRenderingContext2D} An HTMLCanvasElement's context where there is no OffscreenCanvas, as
     *    in Safari before 16.4, which has the same drawing calls
     *  @memberof Utilities */
    export function createCanvasContext(width: number, height?: number, willReadFrequently?: boolean): OffscreenCanvasRenderingContext2D;
    /** Save a canvas to disk
     *  @param {HTMLCanvasElement|OffscreenCanvas} canvas
     *  @param {string} [filename]
     *  @param {string} [type]
     *  @memberof Utilities */
    export function saveCanvas(canvas: HTMLCanvasElement | OffscreenCanvas, filename?: string, type?: string): void;
    /** Save a data url to disk
     *  @param {string} url
     *  @param {string} [filename]
     *  @param {number} [revokeTime] - how long before revoking the url
     *  @memberof Utilities */
    export function saveDataURL(url: string, filename?: string, revokeTime?: number): void;
    /** Share content using the native share dialog if available
     *  @param {string} title - title of the share
     *  @param {string} url - url to share
     *  @param {function(): void} [callback] - Called when share is complete
     *  @memberof Utilities */
    export function shareURL(title: string, url: string, callback?: () => void): void;
    /** Read save data from local storage
     *  - The result has the type of defaultSaveData, or any when there is none
     *  - A top level value whose default is a vec2, a vec3 or a Color, a value with a copy method and only numbers,
     *    comes back as a new one, where JSON keeps only its numbers, a number not saved or not finite the default's;
     *    with nothing saved any value with a copy method is a copy of the default, so changing it leaves the default
     *  - A value whose default is a number, at the top level or inside an array or object default, comes back as the
     *    default when what was saved is not a number, as for Infinity, which JSON writes as null
     *  - An array or object default not saved comes back as a copy, a vec2 or a Color in it too, so changing it leaves
     *    the default; a key a nested object default has that the save has not, a setting added since, is the default's,
     *    and a saved array is the array that was saved, shorter or longer than its default
     *  - Inside an array or object a vec2 or a Color comes back as one too, from its saved numbers, and an object or
     *    array default saved as anything that is not one, an older save's number or a null, comes back as the default, so
     *    a value that may be none is best a default of null, but a vec2 or a Color, which over a null default comes back
     *    as plain numbers with no methods, is best its own default with a flag beside it; a value of a
     *    class with no copy method is the default's own when not saved, and as JSON gave it once saved
     *  @template {Object<string, any>} [T=any]
     *  @param {string} saveName - unique name for the game/save
     *  @param {T} [defaultSaveData] - default values, result is {...default, ...loaded} so this must be an object
     *  @return {T}
     *  @memberof Utilities */
    export function readSaveData<T extends {
        [x: string]: any;
    } = any>(saveName: string, defaultSaveData?: T): T;
    /** Write save data to local storage, an object as readSaveData gives it back
     *  @param {string} saveName - unique name for the game/save
     *  @param {object} saveData - object containing data to be saved
     *  @return {boolean} - Whether it was written, false when storage is unavailable or full
     *  @memberof Utilities */
    export function writeSaveData(saveName: string, saveData: object): boolean;
    /** 1D value noise — returns a smooth value in [0, 1] for any real x.
     *  Integer inputs land on deterministic lattice values; non-integer inputs
     *  are interpolated with smoothStep for C1 continuity.
     *  @param {number} x
     *  @return {number}
     *  @memberof Utilities */
    export function noise1D(x: number): number;
    /** 2D value noise — returns a smooth value in [0, 1] for any real (x, y)
     *  @param {number} x
     *  @param {number} y
     *  @return {number}
     *  @memberof Utilities */
    export function noise2D(x: number, y: number): number;
    /** Random global functions
     *  @namespace Random */
    /** Returns a random value between the two values passed in
     *  @param {number} [valueA]
     *  @param {number} [valueB]
     *  @return {number}
     *  @memberof Random */
    export function rand(valueA?: number, valueB?: number): number;
    /** Returns a floored random value between the two values passed in
     *  The upper bound is exclusive. (If 2 is passed in, result will be 0 or 1)
     *  @param {number} valueA
     *  @param {number} [valueB]
     *  @return {number}
     *  @memberof Random */
    export function randInt(valueA: number, valueB?: number): number;
    /** Randomly returns true or false given the chance of true passed in
     *  @param {number} [chance]
     *  @return {boolean}
     *  @memberof Random */
    export function randBool(chance?: number): boolean;
    /** Randomly returns either -1 or 1
     *  @return {number}
     *  @memberof Random */
    export function randSign(): number;
    /** Returns a random Vector2 within a circular shape
     *  @param {number} [radius]
     *  @param {number} [minRadius]
     *  @return {Vector2}
     *  @memberof Random */
    export function randInCircle(radius?: number, minRadius?: number): Vector2;
    /** Returns a random Vector2 with the passed in length
     *  @param {number} [length]
     *  @return {Vector2}
     *  @memberof Random */
    export function randVec2(length?: number): Vector2;
    /** Returns a random color between the two passed in colors, combine components if linear
     *  @param {Color}   [colorA=WHITE]
     *  @param {Color}   [colorB=BLACK]
     *  @param {boolean} [linear]
     *  @return {Color}
     *  @memberof Random */
    export function randColor(colorA?: Color, colorB?: Color, linear?: boolean): Color;
    /** Returns a random element of an array or a Set, each as likely, undefined when it is empty
     *  @template T
     *  @param {Array<T>|Set<T>} items
     *  @return {T|undefined}
     *  @example
     *  const enemy = randPick(['slime', 'bat', 'ghost']);
     *  @memberof Random */
    export function randPick<T>(items: T[] | Set<T>): T | undefined;
    /** Returns a random element of an array or a Set, each picked in proportion to its weight, undefined when none has
     *  any weight
     *  @template T
     *  @param {Array<T>|Set<T>} items
     *  @param {Array<number>} weights - One for each item in order, 0 or more, 0 never picked
     *  @return {T|undefined}
     *  @example
     *  const drop = randWeighted(['coin', 'heart', 'gem'], [10, 3, 1]); // a gem 1 time in 14
     *  @memberof Random */
    export function randWeighted<T>(items: T[] | Set<T>, weights: Array<number>): T | undefined;
    /**
     * Seeded random number generator
     * - Can be used to create a deterministic random number sequence
     * - The seed works as a 32 bit integer, and one that is 0 as an integer
     *   (0, a fraction between -1 and 1, or a multiple of 2**32) uses the default seed
     * @memberof Engine
     * @example
     * let r = new RandomGenerator(123); // random number generator with seed 123
     * let a = r.float();                // random value between 0 and 1
     * let b = r.int(10);                // random integer between 0 and 9
     * r.seed = 123;                     // reset the seed
     * let c = r.float();                // the same value as a
     */
    export class RandomGenerator {
        /** Create a random number generator with the seed passed in
         *  @param {number} [seed] - Starting seed, a whole number, 0 as an integer uses the default seed; a fraction is
         *  cut to a whole number, so Math.random() is always 0, the default, use randInt(1e9) for a seed of chance */
        constructor(seed?: number);
        /** @property {number} - random seed, set it to reseed */
        seed: number;
        /** Returns a seeded random value between the two values passed in
        *  @param {number} [valueA]
        *  @param {number} [valueB]
        *  @return {number} */
        float(valueA?: number, valueB?: number): number;
        /** Returns a floored seeded random value between the two values passed in
        *  @param {number} valueA
        *  @param {number} [valueB]
        *  @return {number} */
        int(valueA: number, valueB?: number): number;
        /** Randomly returns true or false given the chance of true passed in
        *  @param {number} [chance]
        *  @return {boolean} */
        bool(chance?: number): boolean;
        /** Randomly returns either -1 or 1 deterministically
        *  @return {number} */
        sign(): number;
        /** Returns a seeded random value between the two values passed in with a random sign
        *  @param {number} [valueA]
        *  @param {number} [valueB]
        *  @return {number} */
        floatSign(valueA?: number, valueB?: number): number;
        /** Returns a random angle between -PI and PI
        *  @return {number} */
        angle(): number;
        /** Returns a seeded vec2 with each component between the two values passed in
        *  - A point in a square, not a random direction like randVec2, see direction for that
        *  @param {number} [valueA]
        *  @param {number} [valueB]
        *  @return {Vector2} */
        vec2(valueA?: number, valueB?: number): Vector2;
        /** Returns a seeded Vector2 pointing a random way with the length passed in, the twin of randVec2
        *  @param {number} [length]
        *  @return {Vector2} */
        direction(length?: number): Vector2;
        /** Returns a seeded random element of an array or a Set, the twin of randPick
        *  @template T
        *  @param {Array<T>|Set<T>} items
        *  @return {T|undefined} */
        pick<T>(items: T[] | Set<T>): T | undefined;
        /** Returns a seeded random element picked in proportion to its weight, the twin of randWeighted
        *  @template T
        *  @param {Array<T>|Set<T>} items
        *  @param {Array<number>} weights - One for each item in order, 0 or more
        *  @return {T|undefined} */
        weighted<T_1>(items: T_1[] | Set<T_1>, weights: Array<number>): T_1 | undefined;
        /** Returns a random color between the two passed in colors, combine components if linear
        *  @param {Color}   [colorA=WHITE]
        *  @param {Color}   [colorB=BLACK]
        *  @param {boolean} [linear]
        *  @return {Color} */
        randColor(colorA?: Color, colorB?: Color, linear?: boolean): Color;
        /** Returns a new color that has each component randomly adjusted
         * @param {Color} color
         * @param {number} [amount]
         * @param {number} [alphaAmount]
         * @return {Color} */
        mutateColor(color: Color, amount?: number, alphaAmount?: number): Color;
    }
    /**
     * 2D Vector object with vector math library
     * - Most functions return a new vector so they can be chained, the set functions change this one
     * @memberof Engine
     * @example
     * let a = new Vector2(2, 3); // vector with coordinates (2, 3)
     * let b = new Vector2;       // vector with coordinates (0, 0)
     * let c = vec2(4, 2);        // use the vec2 function to make a Vector2
     * let d = a.add(b).scale(5); // operators can be chained
     */
    export class Vector2 {
        /** Create a 2D vector with the x and y passed in, can also be created with vec2()
         *  @param {number} [x] - X axis location
         *  @param {number} [y] - Y axis location */
        constructor(x?: number, y?: number);
        /** @property {number} - X axis location */
        x: number;
        /** @property {number} - Y axis location */
        y: number;
        /** Sets values of this vector and returns self
         *  @param {number} [x] - X axis location
         *  @param {number} [y] - Y axis location
         *  @return {Vector2} */
        set(x?: number, y?: number): Vector2;
        /** Sets this vector from another vector and returns self
         *  @param {Vector2} v - other vector
         *  @return {Vector2} */
        setFrom(v: Vector2): Vector2;
        /** Returns a new vector that is a copy of this
         *  @return {Vector2} */
        copy(): Vector2;
        /** Returns a copy of this vector plus the vector passed in
         *  @param {Vector2} v - other vector
         *  @return {Vector2} */
        add(v: Vector2): Vector2;
        /** Returns a copy of this vector minus the vector passed in
         *  @param {Vector2} v - other vector
         *  @return {Vector2} */
        subtract(v: Vector2): Vector2;
        /** Returns a copy of this vector times the vector passed in
         *  @param {Vector2} v - other vector
         *  @return {Vector2} */
        multiply(v: Vector2): Vector2;
        /** Returns a copy of this vector divided by the vector passed in
         *  @param {Vector2} v - other vector
         *  @return {Vector2} */
        divide(v: Vector2): Vector2;
        /** Returns a copy of this vector scaled by the number passed in
         *  @param {number} s - scale
         *  @return {Vector2} */
        scale(s: number): Vector2;
        /** Returns the length of this vector
         * @return {number} */
        length(): number;
        /** Returns the length of this vector squared
         * @return {number} */
        lengthSquared(): number;
        /** Returns the distance from this vector to vector passed in
         * @param {Vector2} v - other vector
         * @return {number} */
        distance(v: Vector2): number;
        /** Returns the distance squared from this vector to vector passed in
         * @param {Vector2} v - other vector
         * @return {number} */
        distanceSquared(v: Vector2): number;
        /** Returns a new vector in same direction as this one with the length passed in
         * - A zero vector has no direction, so it normalizes to straight up
         * @param {number} [length]
         * @return {Vector2} */
        normalize(length?: number): Vector2;
        /** Returns a new vector clamped to length passed in
         * @param {number} [length]
         * @return {Vector2} */
        clampLength(length?: number): Vector2;
        /** Returns the dot product of this and the vector passed in
         * @param {Vector2} v - other vector
         * @return {number} */
        dot(v: Vector2): number;
        /** Returns the cross product of this and the vector passed in
         * @param {Vector2} v - other vector
         * @return {number} */
        cross(v: Vector2): number;
        /** Returns a copy this vector reflected by the surface normal
         * @param {Vector2} normal - surface normal (should be normalized)
         * @param {number} [restitution] - how much to bounce, 1 is perfect bounce, 0 is no bounce
         * @return {Vector2} */
        reflect(normal: Vector2, restitution?: number): Vector2;
        /** Returns the clockwise angle of this vector, up is angle 0
         * @return {number} */
        angle(): number;
        /** Sets this vector with clockwise angle and length passed in
         * @param {number} [angle]
         * @param {number} [length]
         * @return {Vector2} */
        setAngle(angle?: number, length?: number): Vector2;
        /** Returns copy of this vector rotated by the clockwise angle passed in
         * @param {number} angle
         * @return {Vector2} */
        rotate(angle: number): Vector2;
        /** Sets this vector to point in the specified integer direction (0-3), corresponding to multiples of 90 degree rotation
         * @param {number} direction
         * @param {number} [length]
         * @return {Vector2} */
        setDirection(direction: number, length?: number): Vector2;
        /** Returns the integer direction of this vector, corresponding to multiples of 90 degree rotation (0-3)
         * @return {number} */
        direction(): number;
        /** Returns a copy of this vector with absolute values
         * @return {Vector2} */
        abs(): Vector2;
        /** Returns a copy of this vector with each axis floored
         * @return {Vector2} */
        floor(): Vector2;
        /** Returns a copy of this vector with each axis rounded
         * @return {Vector2} */
        round(): Vector2;
        /** Returns a copy of this vector snapped down to a grid. Note that `grid` is
         *  the number of snap steps per unit (so `grid=2` snaps to halves and
         *  `grid=0.5` snaps to twos), not the cell size.
         *  @param {number} grid - snap steps per unit
         *  @return {Vector2} */
        snap(grid: number): Vector2;
        /** Returns new vec2 with modded values
        *  @param {number} [divisor]
        *  @return {Vector2} */
        mod(divisor?: number): Vector2;
        /** Returns the area this vector covers as a rectangle
         * @return {number} */
        area(): number;
        /** Returns a new vector that is p percent between this and the vector passed in, percent is clamped to 0-1
         * @param {Vector2} v - other vector
         * @param {number}  percent
         * @return {Vector2} */
        lerp(v: Vector2, percent: number): Vector2;
        /** Returns true if this vector is within the bounds of an array size passed in
         * @param {Vector2} arraySize
         * @return {boolean} */
        arrayCheck(arraySize: Vector2): boolean;
        /** Returns this vector expressed as a string
         * @param {number} [digits] - precision to display
         * @return {string} */
        toString(digits?: number): string;
        /** Checks if this is a valid vector
         * @return {boolean} */
        isValid(): boolean;
    }
    /**
     * Color object (red, green, blue, alpha) with some helpful functions
     * @memberof Engine
     * @example
     * let a = new Color;              // white
     * let b = new Color(1, 0, 0);     // red
     * let c = new Color(0, 0, 0, 0);  // transparent black
     * let d = rgb(0, 0, 1);         // blue using rgb color
     * let e = hsl(.3, 1, .5);         // green using hsl color
     */
    export class Color {
        /** Create a color with the rgba components passed in, white by default, each 0 to 1, as rgb takes them
         *  @param {number} [r] - red
         *  @param {number} [g] - green
         *  @param {number} [b] - blue
         *  @param {number} [a] - alpha*/
        constructor(r?: number, g?: number, b?: number, a?: number);
        /** @property {number} - Red */
        r: number;
        /** @property {number} - Green */
        g: number;
        /** @property {number} - Blue */
        b: number;
        /** @property {number} - Alpha */
        a: number;
        /** Sets values of this color and returns self
         *  @param {number} [r] - red
         *  @param {number} [g] - green
         *  @param {number} [b] - blue
         *  @param {number} [a] - alpha
         *  @return {Color} */
        set(r?: number, g?: number, b?: number, a?: number): Color;
        /** Sets this color from another color and returns self
         * @param {Color} c - other color
         * @return {Color} */
        setFrom(c: Color): Color;
        /** Sets the alpha of this color and returns self
         *  @param {number} [a] - alpha
         *  @return {Color} */
        setAlpha(a?: number): Color;
        /** Returns a new color that is a copy of this
         * @return {Color} */
        copy(): Color;
        /** Returns a copy of this color with the alpha set
         *  @param {number} [a] - alpha
         *  @return {Color} */
        withAlpha(a?: number): Color;
        /** Returns a copy of this color plus the color passed in
         * @param {Color} c - other color
         * @return {Color} */
        add(c: Color): Color;
        /** Returns a copy of this color minus the color passed in
         * @param {Color} c - other color
         * @return {Color} */
        subtract(c: Color): Color;
        /** Returns a copy of this color times the color passed in
         * @param {Color} c - other color
         * @return {Color} */
        multiply(c: Color): Color;
        /** Returns a copy of this color divided by the color passed in
         * @param {Color} c - other color
         * @return {Color} */
        divide(c: Color): Color;
        /** Returns a copy of this color scaled by the value passed in, alpha can be scaled separately
         * @param {number} scale
         * @param {number} [alphaScale=scale]
         * @return {Color} */
        scale(scale: number, alphaScale?: number): Color;
        /** Returns a copy of this color clamped to the valid range between 0 and 1
         * @return {Color} */
        clamp(): Color;
        /** Returns a new color that is p percent between this and the color passed in, percent is clamped to 0-1
         * @param {Color}  c - other color
         * @param {number} percent
         * @return {Color} */
        lerp(c: Color, percent: number): Color;
        /** Sets this color given a hue, saturation, lightness, and alpha, each 0 to 1 as hsl takes them
         *  - The hue is not degrees: setHSLA(1/3, 1, .5) is green, and it wraps around, so 120 is red
         * @param {number} [h] - hue, 0 to 1 around the color wheel from red
         * @param {number} [s] - saturation, 0 to 1
         * @param {number} [l] - lightness, 0 to 1
         * @param {number} [a] - alpha, 0 to 1
         * @return {Color} */
        setHSLA(h?: number, s?: number, l?: number, a?: number): Color;
        /** Returns this color expressed in hsla format
         * @return {[number, number, number, number]} - hue, saturation, lightness and alpha */
        HSLA(): [number, number, number, number];
        /** Returns a new color that has each component randomly adjusted
         * @param {number} [amount]
         * @param {number} [alphaAmount]
         * @return {Color} */
        mutate(amount?: number, alphaAmount?: number): Color;
        /** Returns this color expressed as a hex color code
         * @param {boolean} [useAlpha] - if alpha should be included in result
         * @return {string} */
        toString(useAlpha?: boolean): string;
        /** Set this color from a hex code
         * @param {string} hex - html hex code
         * @return {Color} */
        setHex(hex: string): Color;
        /** Returns this color expressed as 32 bit RGBA value
         * @return {number} */
        rgbaInt(): number;
        /** Checks if this is a valid color
         * @return {boolean} */
        isValid(): boolean;
    }
    /**
     * Timer object tracks how long has passed since it was set
     * @memberof Engine
     * @example
     * let a = new Timer;    // creates a timer that is not set
     * a.set(3);             // sets the timer to 3 seconds
     *
     * let b = new Timer(1); // creates a timer with 1 second left
     * b.unset();            // unset the timer
     */
    export class Timer {
        /** Create a timer object set time passed in
         *  @param {number} [timeLeft] - How much time left before the timer is elapsed in seconds (undefined = unset)
         *  @param {boolean} [useRealTime] - Should the timer keep running even when the game is paused? (useful for UI) */
        constructor(timeLeft?: number, useRealTime?: boolean);
        /** @property {boolean} - Runs on real time, so it keeps going while the game is paused, see setUseRealTime */
        useRealTime: boolean;
        /** @type {number|undefined} */
        time: number | undefined;
        /** @type {number|undefined} */
        setTime: number | undefined;
        /** Set the timer with seconds passed in
         *  @param {number} [timeLeft] - How much time left before the timer is elapsed in seconds */
        set(timeLeft?: number): void;
        /** Set if the timer should keep running even when the game is paused
         *  @param {boolean} [useRealTime] */
        setUseRealTime(useRealTime?: boolean): void;
        /** Unset the timer */
        unset(): void;
        /** Returns true if set
         * @return {boolean} */
        isSet(): boolean;
        /** Returns true if set and has not elapsed
         * @return {boolean} */
        active(): boolean;
        /** Returns true if set and elapsed, on the frame it ends though the time it was set at and its seconds round
         *  apart, so a timer of a whole number of frames takes that many
         * @return {boolean} */
        elapsed(): boolean;
        /** Get how long since elapsed, returns 0 if not set (returns negative if currently active), 0 on the frame it
         *  ends, as elapsed() reads it
         * @return {number} */
        get(): number;
        /** Get percentage elapsed based on time it was set to, returns 0 if not set.
         *  Zero-duration timers report 1 (already elapsed).
         * @return {number} */
        getPercent(): number;
        /** Get the time this timer was set to, returns 0 if not set
         * @return {number} */
        getSetTime(): number;
        /** Get the current global time this timer is based on
         * @return {number} */
        getGlobalTime(): number;
        /** Returns this timer expressed as a string
         * @return {string} */
        toString(): string;
        /** Get how long since elapsed, returns 0 if not set (returns negative if currently active)
         * @return {number} */
        valueOf(): number;
    }
    /**
     * Create a 2d vector, can take 1 or 2 scalar values
     * @param {number} [x]
     * @param {number} [y] - if y is undefined, x is used for both
     * @return {Vector2}
     * @example
     * let a = vec2(0, 1); // vector with coordinates (0, 1)
     * a = vec2(5);        // set a to (5, 5)
     * b = vec2();         // set b to (0, 0)
     * @memberof Math */
    export function vec2(x?: number, y?: number): Vector2;
    /**
     * Create a color object with RGBA values, white by default
     *  - Each value is 0 to 1, not 0 to 255: rgb(1, .5, 0) is orange; 2D draws clamp each to 1, while a 3D tint or
     *    light color above 1 is brighter
     * @param {number} [r=1] - red
     * @param {number} [g=1] - green
     * @param {number} [b=1] - blue
     * @param {number} [a=1] - alpha
     * @return {Color}
     * @memberof Math
     */
    export function rgb(r?: number, g?: number, b?: number, a?: number): Color;
    /**
     * Create a color object with HSLA values, white by default
     *  - Each value is 0 to 1, the hue too, not degrees or percents: hsl(1/3, 1, .5) is green, which CSS writes
     *    hsl(120deg 100% 50%); the hue wraps around, so 1 is red again and 1.25 the same as .25
     * @param {number} [h=0] - hue, 0 to 1 around the color wheel from red
     * @param {number} [s=0] - saturation, 0 to 1
     * @param {number} [l=1] - lightness, 0 to 1
     * @param {number} [a=1] - alpha, 0 to 1
     * @return {Color}
     * @memberof Math */
    export function hsl(h?: number, s?: number, l?: number, a?: number): Color;
    /**
     * Check if object is a valid Color, a type guard in TypeScript
     *  - One with a component that is not a number is not valid and reads as not one, and TypeScript takes it as not
     *    one in the else branch too
     * @param {any} c
     * @return {c is Color}
     * @memberof Math */
    export function isColor(c: any): c is Color;
    /**
     * Check if object is a valid Vector2, a type guard in TypeScript
     *  - One with a component that is not a number is not valid and reads as not one, and TypeScript takes it as not
     *    one in the else branch too
     * @param {any} v
     * @return {v is Vector2}
     * @memberof Math */
    export function isVector2(v: any): v is Vector2;
    /**
     * Check if object is a valid number, not NaN or undefined, but it may be infinite
     * @param {any} n
     * @return {boolean}
     * @memberof Math */
    export function isNumber(n: any): boolean;
    /**
     * Check if a value is stringifiable — i.e. it has a toString that returns
     * a string. Use this for ASSERTs and inputs that will be coerced to text;
     * use `typeof x === 'string'` inline if you need strict-string semantics.
     * - Returns true for strings, numbers, and most objects
     * - Returns false for null and undefined
     * @param {any} s
     * @return {boolean}
     * @memberof Math */
    export function isStringLike(s: any): boolean;
    /**
     * Check if object is an array
     * @param {any} a
     * @return {a is Array<any>}
     * @memberof Math */
    export function isArray(a: any): a is any[];
    /** Color - White #ffffff
     *  @type {Color}
     *  @memberof Math */
    export const WHITE: Color;
    /** Color - Clear White #ffffff00 with 0 alpha
     *  @type {Color}
     *  @memberof Math */
    export const CLEAR_WHITE: Color;
    /** Color - Black #000000
     *  @type {Color}
     *  @memberof Math */
    export const BLACK: Color;
    /** Color - Clear Black #00000000 with 0 alpha
     *  @type {Color}
     *  @memberof Math */
    export const CLEAR_BLACK: Color;
    /** Color - Gray #808080
     *  @type {Color}
     *  @memberof Math */
    export const GRAY: Color;
    /** Color - Red #ff0000
     *  @type {Color}
     *  @memberof Math */
    export const RED: Color;
    /** Color - Orange #ff8000
     *  @type {Color}
     *  @memberof Math */
    export const ORANGE: Color;
    /** Color - Yellow #ffff00
     *  @type {Color}
     *  @memberof Math */
    export const YELLOW: Color;
    /** Color - Green #00ff00
     *  @type {Color}
     *  @memberof Math */
    export const GREEN: Color;
    /** Color - Cyan #00ffff
     *  @type {Color}
     *  @memberof Math */
    export const CYAN: Color;
    /** Color - Blue #0000ff
     *  @type {Color}
     *  @memberof Math */
    export const BLUE: Color;
    /** Color - Purple #8000ff
     *  @type {Color}
     *  @memberof Math */
    export const PURPLE: Color;
    /** Color - Magenta #ff00ff
     *  @type {Color}
     *  @memberof Math */
    export const MAGENTA: Color;
    /**
     * Create a tile info object using a grid based system
     * - This can take vecs or floats for easier use and conversion
     * - If an index is passed in, the tile size and index will determine the position
     * @param {Vector2|number} [index] - Index of the tile in 1d or 2d form
     * @param {Vector2|number} [size] - Size of tile in pixels
     * @param {TextureInfo|number} [texture] - Texture index or info to use
     * @param {number} [padding] - How many pixels padding around tiles
     * @param {number} [bleed] - How many pixels smaller to draw tiles
     * @return {TileInfo}
     * @example
     * tile(2)                       // a tile at index 2 using the default tile size of 16
     * tile(5, 8)                    // a tile at index 5 using a tile size of 8
     * tile(1, 16, 3)                // a tile at index 1 of size 16 on texture 3
     * tile(vec2(4,8), vec2(30,10))  // a tile at index (4,8) with a size of (30,10)
     * @memberof Draw */
    export function tile(index?: number | Vector2, size?: number | Vector2, texture?: number | TextureInfo, padding?: number, bleed?: number): TileInfo;
    /**
     * Tile Info - Stores info about how to draw a tile
     * @memberof Draw
     */
    export class TileInfo {
        /** Create a tile info object
         *  @param {Vector2} [pos=vec2()] - Top left corner of tile in pixels
         *  @param {Vector2} [size] - Size of tile in pixels
         *  @param {TextureInfo} [textureInfo] - Texture info to use
         *  @param {number} [padding] - How many pixels padding around all sides of each tile (increases grid size, does not affect tile size)
         *  @param {number} [bleed] - How many pixels smaller to shrink UVS of tiles (does not affect grid size, only UVs)
         *  @param {number} [columns] - How many frames per row for frame(), 0 to keep frames on a single row
         */
        constructor(pos?: Vector2, size?: Vector2, textureInfo?: TextureInfo, padding?: number, bleed?: number, columns?: number);
        /** @property {Vector2} - Top left corner of tile in pixels */
        pos: Vector2;
        /** @property {Vector2} - Size of tile in pixels */
        size: Vector2;
        /** @property {number} - How many pixels padding around tiles */
        padding: number;
        /** @property {TextureInfo} - The texture info for this tile */
        textureInfo: TextureInfo;
        /** @property {Array<TileInfo>|undefined} - A tile set's tiles, each wherever it was packed, as loadTiles makes
         *  them: a tile layer given this tile info draws its tile n from tiles[n] and not from a grid on one sheet
         *  @type {Array<TileInfo>|undefined} */
        tiles: Array<TileInfo> | undefined;
        /** @property {number} - Shrinks tile by this many pixels to prevent neighbors bleeding */
        bleed: number;
        /** @property {number} - How many frames per row for frame(), 0 to keep frames on a single row */
        columns: number;
        /** Returns a copy of this tile offset by a vector
        *  @param {Vector2} offset - Offset to apply in pixels
        *  @return {TileInfo}
        */
        offset(offset: Vector2): TileInfo;
        /** Returns a copy of this tile offset by a number of animation frames
        *  - Frames step along the row and carry on at the start of the next row of the texture, counted as tile() counts,
        *    for a tile on the texture's grid as tile() makes them
        *  - With columns set they wrap down by that many frames from this one instead
        *  @param {number} frame - Offset to apply in animation frames
        *  @return {TileInfo}
        */
        frame(frame: number): TileInfo;
        /** Set how many frames per row this tile uses, so frame() can wrap
        *  @param {number} [columns] - Frames per row, 0 to keep frames on a single row
        *  @return {TileInfo}
        */
        setColumns(columns?: number): TileInfo;
        /**
         * Returns a tile info for an index using this tile's size, texture and padding as reference
         * - the index counts from the texture's origin like tile(), for a sprite packed in a texture sheet use frame()
         * @param {Vector2|number} [index=0]
         * @return {TileInfo}
         */
        index(index?: number | Vector2): TileInfo;
        /**
         * Set this tile to use a full image in a texture info
         * @param {TextureInfo} [textureInfo]
         * @return {TileInfo}
         */
        setFullImage(textureInfo?: TextureInfo): TileInfo;
    }
    /**
     * Texture Info - Stores info about each texture
     * @memberof Draw
     */
    export class TextureInfo {
        /**
         * Create a TextureInfo, called automatically by the engine
         * @param {HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|ImageBitmap} image
         * @param {boolean} [useWebGL] - Should use WebGL if available?
         * @param {boolean|Array<number>} [wrap] - Should the texture wrap (REPEAT) or clamp (CLAMP_TO_EDGE)? Or the WebGL
         *   modes across and down, like [gl.CLAMP_TO_EDGE, gl.MIRRORED_REPEAT], as a glTF sampler gives them
         * @param {boolean} [pixelated] - Hard edged or smooth for this texture alone, undefined follows tilesPixelated
         */
        constructor(image: HTMLImageElement | HTMLCanvasElement | OffscreenCanvas | ImageBitmap, useWebGL?: boolean, wrap?: boolean | number[], pixelated?: boolean);
        /** @property {HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|ImageBitmap} - image source */
        image: OffscreenCanvas | ImageBitmap | HTMLCanvasElement | HTMLImageElement;
        /** @property {Vector2} - size of the image */
        size: Vector2;
        /** @property {Vector2} - inverse of the size, cached for rendering */
        sizeInverse: Vector2;
        /** @property {WebGLTexture|undefined} - WebGL texture
         *  @type {WebGLTexture|undefined} */
        glTexture: WebGLTexture | undefined;
        /** @property {boolean|Array<number>} - true for REPEAT wrap mode, false for CLAMP_TO_EDGE, or the WebGL modes
         *  across and down
         *  @type {boolean|Array<number>} */
        wrap: boolean | Array<number>;
        /** @property {boolean|undefined} - Hard edged or smooth for this texture alone, a soft glow in a pixel art
         *  game or pixel art in a smooth one; undefined follows tilesPixelated
         *  @type {boolean|undefined} */
        pixelated: boolean | undefined;
        /** Creates the WebGL texture, updates if already created */
        createWebGLTexture(): void;
        /** Put new pixels into part of the texture without uploading all of it, for a texture that changes as the game
         *  runs, like an atlas decoded every frame where only a few tiles changed; what was batched with the old pixels
         *  is drawn first
         *  - x and y are image pixels from the top left, as a tile's pos is, and the rectangle must be inside the image
         *  - With WebGL only the texture changes, so a lost context brings back the image as it was: keep the image up to
         *    date too, or put the pixels in again from a plugin's glContextRestored
         *  - Without WebGL the image is what is drawn, so it must be a canvas, and the pixels are written into it
         *  - Call it outside the 3D pass, which may still hold draws that read the old pixels
         *  @param {Uint8Array|Uint8ClampedArray|ImageData|HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|ImageBitmap} pixels -
         *    RGBA bytes, width * height * 4 of them, or an image put in at its own size
         *  @param {number} [x]
         *  @param {number} [y]
         *  @param {number} [width] - Width of a byte array's rectangle, the whole image by default
         *  @param {number} [height] - Height of a byte array's rectangle, the whole image by default */
        updateData(pixels: Uint8Array | Uint8ClampedArray | ImageData | HTMLImageElement | HTMLCanvasElement | OffscreenCanvas | ImageBitmap, x?: number, y?: number, width?: number, height?: number): void;
        /** Destroys the WebGL texture */
        destroyWebGLTexture(): void;
        /** Check if the texture is webgl enabled
         * @return {boolean} */
        hasWebGL(): boolean;
        /** Set the wrap mode for this texture
         *  @param {boolean|Array<number>} [wrap] - true for REPEAT, false for CLAMP_TO_EDGE, or the WebGL modes across
         *    and down */
        setWrap(wrap?: boolean | number[]): void;
        /** Make this texture hard edged or smooth on its own, whatever tilesPixelated says for the rest; a change makes it
         *  again from its image with the new filtering, since a smooth one is stored premultiplied with mipmaps, so
         *  pixels put in with updateData are lost unless the image has them too, as after a lost context
         *  @param {boolean} [pixelated] - undefined follows tilesPixelated again */
        setPixelated(pixelated?: boolean): void;
    }
    /** Load a texture at a specific index after engineInit, the images passed to engineInit load this way
     *  @param {number} textureIndex - Index to store the texture at, an unused one
     *  @param {string} [src] - Image source path
     *  @return {Promise<TextureInfo>} Resolves to the texture info once the image loads, or fails to with a warning
     *  @memberof Draw */
    export function loadTexture(textureIndex: number, src?: string): Promise<TextureInfo>;
    /**
     * @callback SpriteAnimationEndCallback - Called once when a SpriteAnimation's play ends
     * @return {void}
     * @memberof Draw
     */
    /**
     * SpriteAnimation - Steps a tile through its frames over time: looping, once, or there and back
     * - Driven by the engine time like a Timer, so it pauses with the game and needs no update call
     * - Read tileInfo each frame for the frame to draw, from an object's update or before a drawTile
     * - loop, play and pingPong each start over from the first frame; stop holds the current one
     * - play(onEnd) calls onEnd once the play ends, on the first read after it, since there is no update to call it
     * - Frames follow each other along the row and on into the next row of the sheet, as tileInfo.frame counts them
     * - Each frame can show for a time of its own, a list of seconds, as Aseprite times them; atlasAnimation makes one
     * - At a negative speed it plays backward from the last frame, in every mode
     * - SpriteAnimator switches between a character's animations by name
     * @example
     * const walk = new SpriteAnimation(tile(0, 16), 4, .1); // four frames, a tenth of a second each
     * const attack = new SpriteAnimation(tile(4, 16), 3, .05).play(); // once, then holds the last frame
     * const swing = new SpriteAnimation(tile(8, 16), 3, [.3, .05, .2]); // a long wind up, a quick hit
     * // in update: this.tileInfo = (attack.isDone ? walk : attack).tileInfo;
     * @memberof Draw
     */
    export class SpriteAnimation {
        /** Create an animation over a run of frames, looping from the start
         *  @param {TileInfo} tileInfo - The first frame
         *  @param {number} frameCount - How many frames, one or more
         *  @param {number|Array<number>} [frameTime] - Seconds each frame shows for, or a list of them, one a frame */
        constructor(tileInfo: TileInfo, frameCount: number, frameTime?: number | number[]);
        /** @property {TileInfo} - The first frame, the others follow it as tileInfo.frame counts them */
        firstTile: TileInfo;
        /** @property {number} - How many frames */
        frameCount: number;
        /** @property {number|Array<number>} - Seconds each frame shows for, or a list of them, one a frame
         *  @type {number|Array<number>} */
        frameTime: number | Array<number>;
        /** @property {number} - Rate multiplier, 2 plays twice as fast; set it before starting */
        speed: number;
        /** @property {'loop'|'once'|'pingPong'} - How it runs, set by loop, play and pingPong
         *  @type {'loop'|'once'|'pingPong'} */
        mode: 'loop' | 'once' | 'pingPong';
        /** @property {number} - Engine time it started at */
        startTime: number;
        /** @property {number|undefined} - The frame held by stop, undefined while running
         *  @type {number|undefined} */
        heldFrame: number | undefined;
        /** @property {SpriteAnimationEndCallback|undefined} - Called once when a play ends, on the first read after it
         *  @type {SpriteAnimationEndCallback|undefined} */
        onEnd: SpriteAnimationEndCallback | undefined;
        /** Start over from the first frame and repeat forever
         *  @return {SpriteAnimation} */
        loop(): SpriteAnimation;
        /** Start over from the first frame, run through once and hold the last frame, last to first at a negative speed
         *  @param {function():void} [onEnd] - Called once when it ends, on the first read of it after that
         *  @return {SpriteAnimation} */
        play(onEnd?: () => void): SpriteAnimation;
        /** Start over from the first frame and run there and back forever
         *  @return {SpriteAnimation} */
        pingPong(): SpriteAnimation;
        /** Hold the current frame
         *  @return {SpriteAnimation} */
        stop(): SpriteAnimation;
        /** Start over from the first frame in a mode, with no end callback
         *  @param {'loop'|'once'|'pingPong'} [mode] - The current mode when left out
         *  @return {SpriteAnimation} */
        restart(mode?: "once" | "loop" | "pingPong"): SpriteAnimation;
        /** How many frames have gone by since the start, fractional
         *  @return {number} */
        get elapsedFrames(): number;
        /** Seconds to show each frame once, at a speed of 1
         *  @return {number} */
        get duration(): number;
        /** The frame showing now, 0 to frameCount-1
         *  @return {number} */
        get frame(): number;
        /** The tile of the frame showing now
         *  @return {TileInfo} */
        get tileInfo(): TileInfo;
        /** True once a play has shown its last frame for its time, the first read after that calls onEnd
         *  @return {boolean} */
        get isDone(): boolean;
    }
    /**
     * SpriteAnimator - A character's animations by name, like idle, walk and attack, and the one showing now
     * - Each clip is a SpriteAnimation and keeps its own mode, loop, play or pingPong
     * - set starts a clip over only when it changes or a play of it has ended, so it can be called every update
     * - Read tileInfo each frame for the frame to draw, as with a SpriteAnimation
     * @example
     * const hero = new SpriteAnimator({
     *     idle:   new SpriteAnimation(tile(0, 16), 2, .4),
     *     walk:   new SpriteAnimation(tile(2, 16), 4, .1),
     *     attack: new SpriteAnimation(tile(6, 16), 3, .05).play(),
     * });
     * hero.set('attack', ()=> hero.set('idle')); // back to idle when the attack ends
     * // in update: this.tileInfo = hero.tileInfo;
     * @memberof Draw
     */
    export class SpriteAnimator {
        /** Create an animator from its clips, showing the first one
         *  @param {Object<string, SpriteAnimation>} clips - The clips by name */
        constructor(clips: {
            [x: string]: SpriteAnimation;
        });
        /** @property {Object<string, SpriteAnimation>} - The clips by name */
        clips: {
            [x: string]: SpriteAnimation;
        };
        /** @property {string} - The name of the clip showing now */
        name: string;
        /** Show a clip, starting it over in its own mode unless it is showing and has not ended
         *  - On the update a play ends, before anything read it, set calls that play's onEnd and leaves what it did, so
         *    a game setting the clip every update follows its onEnd; to start the same clip again then, on a press,
         *    read isDone first, which calls the onEnd, after which set starts it over, or call clip.play(onEnd)
         *  @param {string} name - The clip's name
         *  @param {function():void} [onEnd] - Called once when a play clip ends, as with SpriteAnimation.play
         *  @return {SpriteAnimator} */
        set(name: string, onEnd?: () => void): SpriteAnimator;
        /** The clip showing now
         *  @return {SpriteAnimation} */
        get clip(): SpriteAnimation;
        /** The clip showing now, once a clip that has ended has called its onEnd: the callback may switch clips, and a
         *  read gives the clip it switched to, not the one that ended
         *  @return {SpriteAnimation}
         *  @ignore */
        get settledClip(): SpriteAnimation;
        /** The tile of the frame showing now
         *  @return {TileInfo} */
        get tileInfo(): TileInfo;
        /** The frame of the clip showing now
         *  @return {number} */
        get frame(): number;
        /** True once the clip showing now is a play that has ended
         *  @return {boolean} */
        get isDone(): boolean;
    }
    /** A value a Shader's snippet reads as a uniform: a number, a boolean, a Vector2, a Vector3, a Color, a Matrix4, or a
     *  list of 2, 3, 4, 9 or 16 numbers
     *  @typedef {number|boolean|Vector2|Color|ArrayLike<number>|{x: number, y: number, z: number}|{m: Float32Array}} ShaderUniform
     *  @memberof Draw */
    /**
     * Shader - A custom fragment shader for objects and draws, 2D or 3D
     * - Write a mainImage function in the post processing style, the renderer wraps it with its own program
     * - It gives the surface color, then the object's color and additive color apply in 2D, and the lighting,
     *   shadows and fog in 3D; set emissive to 1 on a 3D object for the snippet's color to be final
     * - Set it as obj.shader, or use setShader for 2D draws and render3D.shader for 3D draws
     * - Draws that share a Shader share a batch; with no Shader set nothing changes
     * - In 2D it shades textured draws, untextured ones like drawRect draw as they are
     * - A render target, like a tile layer drawn in WebGL, holds premultiplied color, and so does every image when
     *   tilesPixelated is false; there iChannel0 reads premultiplied texels and the snippet's color is taken as
     *   premultiplied too. premultipliedTexture is true there, so a snippet that changes the alpha, or makes a see
     *   through color of its own, scales the rgb with it: `if (premultipliedTexture) c.rgb *= k;`
     * - Compiled once per renderer by the first draw that needs it; a bad snippet throws with the GLSL log in debug
     * - Make each Shader once, at init, and share it; every one made keeps its programs until dispose()
     * - In 3D set cutout to false on a Shader whose surface has no holes, for speed on phones
     * - Names in both renderers: iChannel0 the texture, iTime, iResolution, premultipliedTexture, and localUV, 0 to 1
     *   across the sprite or the mesh's own uv
     * - Names in 3D only: worldPos, worldNormal, cameraPos, sunDirection, sunColor, ambientColor, ambientGroundColor,
     *   lightCount, lights[i], lightColors[i], lightCones[i] (a spotlight's cone: k = clamp(dot(c.xyz, toPixel) - c.w,
     *   0., 1.) is 1 inside it and 0 past its edge, toPixel the unit way from the light, and 1 everywhere for a light
     *   with no cone; the light is faded by k*k*(3.-2.*k), smoothstep, as the engine lights it) and shadow(), the
     *   sun's shadow or render3D.shadowLight's when it is set, and viewProjection, the camera's matrix from the world
     *   to the screen, for a snippet that sets its own depth: vec4 c = viewProjection * vec4(p, 1.); gl_FragDepth =
     *   c.z / c.w * .5 + .5 puts it at world point p; only on the screen, the shadow map and sceneDepth draw the mesh
     *   where it is
     * - In 3D the snippet may also define void mainNormal(inout vec3 n), given the normal facing the camera after the
     *   normal map, in world space, to bend it per pixel for waves or ripples; the lighting, specular, reflection and
     *   fog then all use it, as they use a normal map
     * - In 3D the shadow map is drawn without the Shader's fragment code, cut only by the texture's alpha, so a snippet
     *   that removes parts of a surface still shadows with the whole of it
     * - In 3D a second snippet, the vertex code, may define void mainVertex(inout vec3 pos, inout vec3 normal), given
     *   each vertex's place and normal in world space, an instance's own in a batch, to move it for wind, waves or a
     *   wobble; it runs in the shadow map and the camera's depth too, so a moved vertex casts and hides where it is
     *   drawn. Its names: iTime, iResolution, cameraPos, iChannel0 (texture or texelFetch in the vertex stage), localUV,
     *   modelMatrix, instanceData (the four numbers an InstancedMesh3D's setDataAt gives, the fragment code may read it
     *   too) and vertexColor, the vertex color times the tint, which it may change. The culling sphere is the mesh's
     *   own, so one that moves vertices far may be culled at the screen's edge: set mesh.radius larger after its first
     *   draw, which measures it (kept until the mesh changes), or turn off render3D.frustumCulling
     * - A Shader of vertex code alone, new Shader('', vertexCode), keeps the 3D plugin's own look; in 2D a Shader's
     *   vertex code is not used
     * - Values of the game's own, uniforms, are given by name when it is made and read by name in the snippets, which
     *   need not declare them: new Shader(code, '', {glow: 1, tint: RED}), then shader.setUniform('glow', 2) as often as
     *   needed, with no recompile; each is declared in the snippets that use it, so one may share a name with an input
     *   of the engine's in the other stage, and is sent to a program only when it changed; a name the engine's shader
     *   uses already, like lightColor, or tint in vertex code, a name of i and a capital, kept for the engine's, as
     *   iTime, or a common GLSL built-in function or reserved word, as step, distance, sample or filter, which would
     *   not compile, is refused by an assert in debug builds; a matrix list
     *   is column by column; in 3D set a value outside the 3D pass, it holds for the frame
     * @example
     * const fade = new Shader(`
     * void mainImage(out vec4 c, vec2 uv)
     * {
     *     c = texture(iChannel0, uv);
     *     float fade = .5 + .5*sin(iTime);
     *     c.a *= fade;
     *     if (premultipliedTexture) c.rgb *= fade; // a tile layer, or any image with tilesPixelated false
     * }`);
     * obj.shader = fade;
     * @memberof Draw
     */
    export class Shader {
        /** Create a shader from a fragment snippet that defines void mainImage(out vec4 c, vec2 uv), and in 3D a vertex
         *  snippet that defines void mainVertex(inout vec3 pos, inout vec3 normal)
         *  @param {string} [fragmentCode] - Left out or empty with vertex code, the 3D plugin's own look
         *  @param {string} [vertexCode] - 3D only
         *  @param {Object<string, ShaderUniform>} [uniforms] - Values the snippets read by name, declared for them: a
         *    number is a float, a boolean a bool, a Vector2 a vec2, a Vector3 a vec3, a Color a vec4, and a list of 2, 3,
         *    4, 9 or 16 numbers, or a Matrix4, a vec2, vec3, vec4, mat3 or mat4; change one with setUniform */
        constructor(fragmentCode?: string, vertexCode?: string, uniforms?: {
            [x: string]: ShaderUniform;
        });
        /** @property {string} - The mainImage snippet, empty for a 3D Shader of vertex code alone */
        fragmentCode: string;
        /** @property {string} - The mainVertex snippet, 3D only, empty for none */
        vertexCode: string;
        /** @property {WebGLProgram|undefined} - The 2D program, compiled by the first draw that needs it, read only
         *  @type {WebGLProgram|undefined} */
        program: WebGLProgram | undefined;
        /** @property {WebGLProgram|undefined} - The 3D program, compiled by the 3D plugin the same way, read only
         *  @type {WebGLProgram|undefined} */
        program3D: WebGLProgram | undefined;
        /** @property {WebGLProgram|undefined} - The 3D depth program a Shader with vertex code draws the shadow map
         *  and the camera's depth with, so a vertex it moves casts and hides where it is drawn, read only
         *  @type {WebGLProgram|undefined} */
        shadowProgram3D: WebGLProgram | undefined;
        /** @property {boolean} - In 2D, write what mainImage gives as it is, with the draw's alpha, leaving out the
         *  draw's color and additive color, for data rather than a picture, as the light system's normal pass does;
         *  its output is taken as straight color, not premultiplied, whatever the texture; set it before the shader
         *  first draws, its program is built then */
        noTint: boolean;
        /** @property {boolean} - In 3D, whether an opaque draw drops the pixels mainImage gives an alpha below half
         *  - Leave it true for a surface with holes: a fence, leaves, or one that dissolves by its alpha
         *  - Set it to false for one with none, like ground, walls or a solid character: it looks the same and draws
         *    faster on a phone, whose graphics chip can not skip hidden pixels early in a shader that may drop some
         *  - With it false an alpha below half draws solid; blended draws fade by their alpha either way
         *  - Set it before the shader first draws or is given to buildShaders, its program is built then
         *  - A draw with no Shader needs nothing set, the 3D plugin picks by its texture */
        cutout: boolean;
        /** @type {Object<string, string>} */
        uniformTypes: {
            [x: string]: string;
        };
        /** @type {Object<string, number|Float32Array>} */
        uniformValues: {
            [x: string]: number | Float32Array;
        };
        uniformsVersion: number;
        /** Change a uniform's value: in 2D what was drawn with the shader before it keeps the old value, in 3D the
         *  value holds for the frame, so set it outside the 3D pass
         *  @param {string} name - One of those the shader was made with
         *  @param {ShaderUniform} value - Of the same kind it was made with */
        setUniform(name: string, value: ShaderUniform): void;
        /** Let go of this shader: its compiled programs are freed and it leaves the engine's list of shaders, which
         *  keeps every one made for a lost context, so a scene made again and again, or an editor trying snippets, does
         *  not keep them all; calling it again does nothing, and a draw with it afterwards compiles it again and takes it
         *  back, so only let go of one no object still draws with when it should stay freed */
        dispose(): void;
    }
    /**
     * LittleJS Drawing System
     * - Hybrid rendering with both Canvas2D and WebGL support
     * - Optimized tile sheet sprite rendering using WebGL batching
     * - Primitive drawing for polygons, ellipses, and lines
     * - Tile-based rendering with TileInfo and TextureInfo classes
     * - Text rendering with custom fonts and ImageFont support
     * - Color and additive color blending for effects
     * - Rotation, mirroring, and scaling transformations
     * - Camera system with position, scale, and rotation
     * - Multiple canvas support (main, WebGL, work canvases)
     * - Gradient fills and outlined shapes
     * - Image manipulation and color tinting
     *
     * Rendering Architecture:
     * - glCanvas: WebGL canvas for accelerated sprite batch rendering
     * - mainCanvas: Canvas2D overlay for text, UI, and custom drawing
     * - All draw functions default to WebGL when enabled, can force Canvas2D with useWebGL parameter
     *
     * @namespace Draw
     */
    /** The primary 2D canvas visible to the user
     *  @type {HTMLCanvasElement}
     *  @memberof Draw */
    export let mainCanvas: HTMLCanvasElement;
    /** 2d context for mainCanvas
     *  - Scaled by canvasPixelRatio, so drawing to it is in css pixels
     *  - getImageData and putImageData ignore that scale and work in backing store
     *    pixels, so use workReadCanvas to read pixels back instead of this
     *  @type {CanvasRenderingContext2D}
     *  @memberof Draw */
    export let mainContext: CanvasRenderingContext2D;
    /** The default 2d context to use for drawing, usually mainContext
     *  @type {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D}
     *  @memberof Draw */
    export let drawContext: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
    /** Offscreen canvas that can be used for image processing
     *  @type {OffscreenCanvas}
     *  @memberof Draw */
    export let workCanvas: OffscreenCanvas;
    /** Offscreen canvas that can be used for image processing
     *  @type {OffscreenCanvasRenderingContext2D}
     *  @memberof Draw */
    export let workContext: OffscreenCanvasRenderingContext2D;
    /** Offscreen canvas with willReadFrequently that can be used for image processing
     *  @type {OffscreenCanvas}
     *  @memberof Draw */
    export let workReadCanvas: OffscreenCanvas;
    /** Offscreen canvas with willReadFrequently that can be used for image processing
     *  @type {OffscreenCanvasRenderingContext2D}
     *  @memberof Draw */
    export let workReadContext: OffscreenCanvasRenderingContext2D;
    /** Extra canvas to composite behind the engine canvases when combining canvases
     *  Set by plugins that render to their own canvas below the LittleJS canvases
     *  @type {HTMLCanvasElement}
     *  @memberof Draw */
    export let backgroundCanvas: HTMLCanvasElement;
    /** The size of the main canvas (and other secondary canvases) in css pixels
     *  - This is the screen space coordinate system, matching mousePos
     *  - With canvasPixelRatio set the backing store is larger than this
     *  @type {Vector2}
     *  @memberof Draw */
    export let mainCanvasSize: Vector2;
    /** Array containing texture info for batch rendering system
     *  @type {Array<TextureInfo>}
     *  @memberof Draw */
    export let textureInfos: Array<TextureInfo>;
    /** Keeps track of how many draw calls there were each frame for debugging
     *  @type {number}
     *  @memberof Draw */
    export let drawCount: number;
    /** Keeps track of how many primitives were drawn each frame for debugging
     *  A single draw call can render many primitives (e.g. a WebGL sprite batch).
     *  @type {number}
     *  @memberof Draw */
    export let primitiveCount: number;
    /** Convert from screen to world space coordinates
     *  @param {Vector2} screenPos
     *  @return {Vector2}
     *  @memberof Draw */
    export function screenToWorld(screenPos: Vector2): Vector2;
    /** Convert from world to screen space coordinates
     *  @param {Vector2} worldPos
     *  @return {Vector2}
     *  @memberof Draw */
    export function worldToScreen(worldPos: Vector2): Vector2;
    /** Convert from screen to world space coordinates for a directional vector (no translation)
     *  @param {Vector2} screenDelta
     *  @return {Vector2}
     *  @memberof Draw */
    export function screenToWorldDelta(screenDelta: Vector2): Vector2;
    /** Convert from world to screen space coordinates for a directional vector (no translation)
     *  @param {Vector2} worldDelta
     *  @return {Vector2}
     *  @memberof Draw */
    export function worldToScreenDelta(worldDelta: Vector2): Vector2;
    /** Convert screen space transform to world space
     *  @param {Vector2} screenPos
     *  @param {Vector2} screenSize
     *  @param {number} [screenAngle]
     *  @return {[Vector2, Vector2, number]} - [pos, size, angle]
     *  @memberof Draw */
    export function screenToWorldTransform(screenPos: Vector2, screenSize: Vector2, screenAngle?: number): [Vector2, Vector2, number];
    /** Draw textured tile centered in world space
     *  @param {Vector2}  pos - Center of the tile in world space
     *  @param {Vector2}  [size=vec2(1)] - Size of the tile in world space
     *  @param {TileInfo} [tileInfo] - Tile info to use, untextured if undefined
     *  @param {Color}    [color=WHITE] - Color to modulate with
     *  @param {number}   [angle] - Angle to rotate by
     *  @param {boolean}  [mirror] - Is the image flipped left to right?
     *  @param {Color}    [additiveColor] - Additive color to be applied if any
     *  @param {boolean}  [useWebGL=glEnable] - Use accelerated WebGL rendering?
     *  @param {boolean}  [screenSpace=drawScreenSpace] - Are the pos and size in screen space?
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas 2D context to draw to
     *  @memberof Draw */
    export function drawTile(pos: Vector2, size?: Vector2, tileInfo?: TileInfo, color?: Color, angle?: number, mirror?: boolean, additiveColor?: Color, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw colored rect centered on pos
     *  @param {Vector2} pos
     *  @param {Vector2} [size=vec2(1)]
     *  @param {Color}   [color=WHITE]
     *  @param {number}  [angle]
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawRect(pos: Vector2, size?: Vector2, color?: Color, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw a rect centered on pos with a gradient from top to bottom
     *  @param {Vector2} pos
     *  @param {Vector2} [size=vec2(1)]
     *  @param {Color}   [colorTop=WHITE]
     *  @param {Color}   [colorBottom=CLEAR_WHITE]
     *  @param {number}  [angle]
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawRectGradient(pos: Vector2, size?: Vector2, colorTop?: Color, colorBottom?: Color, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw a texture tiled (wrapped) across a rectangle in world space.
     *  Useful for backgrounds, repeating patterns, and seamless fills.
     *  The whole texture is tiled — sub-region (TileInfo) wrapping is not supported.
     *  @param {Vector2}  pos          - Center of the rect in world space
     *  @param {Vector2}  size         - Size of the rect in world space
     *  @param {Vector2}  wrapCount    - How many times the texture repeats (x, y)
     *  @param {TextureInfo|number} [texture] - TextureInfo or texture index into textureInfos
     *  @param {Color}    [color=WHITE] - Color to modulate with
     *  @param {number}   [angle] - Angle to rotate by
     *  @param {Color}    [additiveColor] - Additive color to be applied if any
     *  @param {boolean}  [useWebGL=glEnable] - Use accelerated WebGL rendering?
     *  @param {boolean}  [screenSpace=drawScreenSpace] - Are pos and size in screen space?
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas 2D context to draw to
     *  @memberof Draw */
    export function drawTextureWrapped(pos: Vector2, size: Vector2, wrapCount: Vector2, texture?: number | TextureInfo, color?: Color, angle?: number, additiveColor?: Color, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw connected lines between a series of points
     *  - WebGL draws one batch of at most about 41,000 vertices, so about 20,000 points; a longer list asserts in debug
     *    builds and draws nothing in release, so draw it in parts, Canvas2D has no such cap
     *  @param {Array<Vector2>} points - In its own space, y up, in screen space too, where drawLine's ends go down
     *  @param {number}  [width]
     *  @param {Color}   [color=WHITE]
     *  @param {boolean} [wrap] - Should the last point connect to the first?
     *  @param {Vector2} [pos=vec2()] - Offset to apply
     *  @param {number}  [angle] - Angle to rotate by
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawLineList(points: Array<Vector2>, width?: number, color?: Color, wrap?: boolean, pos?: Vector2, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw colored line between two points
     *  @param {Vector2} posA
     *  @param {Vector2} posB
     *  @param {number}  [width]
     *  @param {Color}   [color=WHITE]
     *  @param {Vector2} [pos=vec2()] - Offset to apply
     *  @param {number}  [angle] - Angle to rotate by
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawLine(posA: Vector2, posB: Vector2, width?: number, color?: Color, pos?: Vector2, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw colored polygon using passed in points
     *  - WebGL fills a polygon whose edges do not cross, concave or not; a self crossing one, like a star through its
     *    outer points, fills wrong there, so draw it as its simple outline or in parts
     *  - WebGL draws one batch of at most about 41,000 vertices: about 41,000 points convex, 8,000 concave; more asserts
     *    in debug builds and draws nothing in release, so draw it in parts, Canvas2D has no such cap
     *  @param {Array<Vector2>} points - In its own space, y up, in screen space too, where drawLine's ends go down
     *  @param {Color}   [color=WHITE]
     *  @param {number}  [lineWidth]
     *  @param {Color}   [lineColor=BLACK]
     *  @param {Vector2} [pos=vec2()] - Offset to apply
     *  @param {number}  [angle] - Angle to rotate by
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawPoly(points: Array<Vector2>, color?: Color, lineWidth?: number, lineColor?: Color, pos?: Vector2, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw colored regular polygon using passed in number of sides
     *  @param {Vector2} pos
     *  @param {Vector2} [size=vec2(1)]
     *  @param {number}  [sides]
     *  @param {Color}   [color=WHITE]
     *  @param {number}  [lineWidth]
     *  @param {Color}   [lineColor=BLACK]
     *  @param {number}  [angle]
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawRegularPoly(pos: Vector2, size?: Vector2, sides?: number, color?: Color, lineWidth?: number, lineColor?: Color, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw colored ellipse using passed in point
     *  @param {Vector2} pos
     *  @param {Vector2} [size=vec2(1)] - Width and height diameter
     *  @param {Color}   [color=WHITE]
     *  @param {number}  [angle]
     *  @param {number}  [lineWidth]
     *  @param {Color}   [lineColor=BLACK]
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawEllipse(pos: Vector2, size?: Vector2, color?: Color, angle?: number, lineWidth?: number, lineColor?: Color, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw colored circle using passed in point
     *  @param {Vector2} pos
     *  @param {number}  [size] - Diameter
     *  @param {Color}   [color=WHITE]
     *  @param {number}  [lineWidth]
     *  @param {Color}   [lineColor=BLACK]
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawCircle(pos: Vector2, size?: number, color?: Color, lineWidth?: number, lineColor?: Color, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw an ellipse filled with a radial gradient from the center to the rim
     *  - Best when batched with other untextured polys
     *  - If drawing mostly textured sprites, bake the gradient into a texture and use drawTile instead
     *  - Stacking gradients at the exact same position may show a faint vertical artifact
     *  @param {Vector2} pos
     *  @param {Vector2} [size=vec2(1)] - Width and height diameter
     *  @param {Color}   [colorInner=WHITE]
     *  @param {Color}   [colorOuter=CLEAR_WHITE]
     *  @param {number}  [angle]
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawEllipseGradient(pos: Vector2, size?: Vector2, colorInner?: Color, colorOuter?: Color, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw a circle filled with a radial gradient from the center to the rim
     *  - Best when batched with other untextured polys
     *  - If drawing mostly textured sprites, bake the gradient into a texture and use drawTile instead
     *  - Stacking gradients at the exact same position may show a faint vertical artifact
     *  @param {Vector2} pos
     *  @param {number}  [size] - Diameter
     *  @param {Color}   [colorInner=WHITE]
     *  @param {Color}   [colorOuter=CLEAR_WHITE]
     *  @param {boolean} [useWebGL=glEnable]
     *  @param {boolean} [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
     *  @memberof Draw */
    export function drawCircleGradient(pos: Vector2, size?: number, colorInner?: Color, colorOuter?: Color, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /**
     * @callback Canvas2DDrawFunction - A function that draws to a 2D canvas context
     * @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} context
     * @return {void}
     * @memberof Draw
     */
    /** Draw directly to a 2d canvas context in world space.
     *  The Y axis is flipped so world-Y-up coordinates render right-side up
     *  (matches the WebGL path). Callers whose drawing depends on Y direction
     *  (e.g. linear gradients) should flip their own Y endpoints accordingly.
     *  @param {Vector2}  pos
     *  @param {Vector2}  size
     *  @param {number}   [angle]
     *  @param {boolean}  [mirror]
     *  @param {Canvas2DDrawFunction} [drawFunction] - Needed, marked optional only because the ones before it are
     *  @param {boolean}  [screenSpace=drawScreenSpace]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context=drawContext]
     *  @memberof Draw */
    export function drawCanvas2D(pos: Vector2, size: Vector2, angle?: number, mirror?: boolean, drawFunction?: Canvas2DDrawFunction, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw text on main canvas in world space
     *  Automatically splits new lines into rows
     *  @param {string|number}  text
     *  @param {Vector2} pos
     *  @param {number}  [size]
     *  @param {Color}   [color=WHITE]
     *  @param {number}  [lineWidth]
     *  @param {Color}   [lineColor=BLACK]
     *  @param {'left'|'center'|'right'} [textAlign]
     *  @param {string}  [font=fontDefault]
     *  @param {string}  [fontStyle]
     *  @param {number}  [maxWidth]
     *  @param {number}  [angle]
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context=drawContext]
     *  @memberof Draw */
    export function drawText(text: string | number, pos: Vector2, size?: number, color?: Color, lineWidth?: number, lineColor?: Color, textAlign?: "center" | "left" | "right", font?: string, fontStyle?: string, maxWidth?: number, angle?: number, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw text in screen space
     *  Automatically splits new lines into rows
     *  - An icon registered with setTextIcon is drawn where its name is written between colons, ':coin:'
     *  @param {string|number}  text
     *  @param {Vector2} pos
     *  @param {number}  size
     *  @param {Color}   [color=WHITE]
     *  @param {number}  [lineWidth]
     *  @param {Color}   [lineColor=BLACK]
     *  @param {'left'|'center'|'right'} [textAlign]
     *  @param {string}  [font=fontDefault]
     *  @param {string}  [fontStyle]
     *  @param {number}  [maxWidth]
     *  @param {number}  [angle] - Clockwise, like the other screen space draws
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context=drawContext]
     *  @memberof Draw */
    export function drawTextScreen(text: string | number, pos: Vector2, size: number, color?: Color, lineWidth?: number, lineColor?: Color, textAlign?: "center" | "left" | "right", font?: string, fontStyle?: string, maxWidth?: number, angle?: number, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Register a tile to show in text: written between colons in any text drawTextScreen draws, drawText and the UI
     *  system's text included, it is drawn in its place, as tall as the text, 'Gold: :coin: 25'
     *  - Only a registered name is replaced, so other text with colons, like a time of 5:30, stays as it is
     *  - ImageFont text shows them too, each as tall as a character
     *  @param {string} name - Letters, digits, _ and -
     *  @param {TileInfo} [tileInfo] - Left out to take the name off
     *  @example
     *  setTextIcon('coin', tile(5));
     *  drawTextScreen('Gold: :coin: 25', vec2(100, 50), 40);
     *  @memberof Draw */
    export function setTextIcon(name: string, tileInfo?: TileInfo): void;
    /** Enable additive blending
     *  @param {boolean} [additive]
     *  @memberof Draw */
    export function setAdditiveBlendMode(additive?: boolean): void;
    /** Set the Shader that 2D draws use from now on, none for the engine's own
     *  - The object render loop sets each object's own shader, so this is for draws in gameRender and gameRenderPost
     *  @param {Shader} [shader]
     *  @memberof Draw */
    export function setShader(shader?: Shader): void;
    /** Set an extra canvas to composite behind the engine canvases when combining
     *  Plugins that insert their own canvas below the LittleJS canvases should set
     *  this so it appears in screenshots
     *  @param {HTMLCanvasElement} [canvas]
     *  @memberof Draw */
    export function setBackgroundCanvas(canvas?: HTMLCanvasElement): void;
    /** Combines LittleJS canvases onto the main canvas
     *  This is necessary for things like screenshots and video
     *  - Call it right after a frame is drawn, after engineStep or from a plugin's render added last: from gameUpdate or
     *    a UI onClick the canvas is already cleared for the next frame, and from gameRenderPost the post process, the
     *    lights and the UI are not drawn yet
     *  @memberof Draw */
    export function combineCanvases(): void;
    /** Engine font image, 8x8 font provided by the engine
     *  @type {ImageFont}
     *  @memberof Draw */
    export let engineImageFont: ImageFont;
    /**
     * Image Font Object - Draw text by using tiles in an image
     * - 96 characters (from space to tilde) are stored in an image
     * - A 8x8 default engine font is supplied for general use
     * - This system is WebGL enabled for fast text rendering
     * - Fonts can also be colored and scaled along each axis
     *
     * @memberof Draw
     * @example
     * // use built in font
     * const font = engineImageFont;
     *
     * // draw text
     * font.drawTextScreen('LittleJS\nHello World!', vec2(200, 50), 16);
     */
    export class ImageFont {
        /** Create an image font
         *  @param {TileInfo} tileInfo - Tile info of first character in font
         */
        constructor(tileInfo: TileInfo);
        /** @property {TileInfo} - Tile info for the font */
        tileInfo: TileInfo;
        /** Draw text in world space using the image font
         *  - The text stays upright and ignores cameraAngle, each glyph is snapped to whole screen pixels to keep it crisp
         *  @param {string|number} text
         *  @param {Vector2} pos
         *  @param {Vector2|number} [size]
         *  @param {boolean} [center=true] - center each line on pos, and the lines of multi-line text around it
         *  @param {Color} [color=WHITE]
         *  @param {boolean} [useWebGL=glEnable]
         *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
         */
        drawText(text: string | number, pos: Vector2, size?: number | Vector2, center?: boolean, color?: Color, useWebGL?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
        /** Draw text in screen space using the image font
         *  @param {string|number} text
         *  @param {Vector2} pos
         *  @param {Vector2|number} size
         *  @param {boolean} [center] - center each line on pos, and the lines of multi-line text around it
         *  @param {Color} [color=WHITE]
         *  @param {boolean} [useWebGL=glEnable]
         *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
         */
        drawTextScreen(text: string | number, pos: Vector2, size: Vector2 | number, center?: boolean, color?: Color, useWebGL?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
        /** Get where a glyph sits in the texture: counted in the font's own columns when its tile has them, like a font
         *  packed by loadSprite, otherwise along the texture's grid from the font's first tile, the way tile() lays it out
         *  @param {number} index - Glyph number, 0 is the space and the characters follow in ASCII order
         *  @param {Vector2} [pos] - Written into and returned, for a loop that places many
         *  @return {Vector2} */
        getGlyphPos(index: number, pos?: Vector2): Vector2;
    }
    /** Returns true if fullscreen mode is active
     *  @return {boolean}
     *  @memberof Draw */
    export function isFullscreen(): boolean;
    /** Toggle fullscreen mode
     *  @memberof Draw */
    export function toggleFullscreen(): void;
    /** Set the cursor style
     *  @param {string}  [cursorStyle] - CSS cursor style (auto, none, crosshair, etc)
     *  @memberof Draw */
    export function setCursor(cursorStyle?: string): void;
    /** Get the size of the camera window in world space
     *  @return {Vector2}
     *  @memberof Draw */
    export function getCameraSize(): Vector2;
    /** Padding for each side of a rectangle, the sides left out are 0
     *  @typedef {Object} CameraFitSides
     *  @property {number} [top]
     *  @property {number} [right]
     *  @property {number} [bottom]
     *  @property {number} [left]
     *  @memberof Draw */
    /** Fit the camera to a rectangle in world space by setting cameraPos and cameraScale
     *  - worldMargin pads the content rectangle in world units, so the gap scales with the content on resize
     *  - screenInset reserves space in screen pixels on each viewport edge (for example a HUD band) and
     *    re-centers the content away from that edge, so the reserved band stays a fixed pixel size on resize
     *  - worldMargin and screenInset may each be a number for all sides, a Vector2 (x=left/right, y=top/bottom),
     *    or an object with any of {top, right, bottom, left}
     *  @param {Vector2} center - Center of the rectangle in world space
     *  @param {Vector2} size - Size of the rectangle in world space
     *  @param {number|Vector2|CameraFitSides} [worldMargin] - World space padding added around the content rectangle
     *  @param {number|Vector2|CameraFitSides} [screenInset] - Screen space padding in pixels reserved on each viewport edge
     *  @return {number} - The new camera scale
     *  @memberof Draw */
    export function cameraFit(center: Vector2, size: Vector2, worldMargin?: number | Vector2 | CameraFitSides, screenInset?: number | Vector2 | CameraFitSides): number;
    /** Shake the camera, for a hit or an explosion: adds to the shake, which fades on its own by cameraShakeDecay
     *  - The view moves by smooth noise scaled by the shake squared, so a small one is gentle and a big one is wild,
     *    up to cameraShakeDistance and cameraShakeAngle
     *  - It moves only what is drawn, in 2D and in 3D: cameraPos and cameraAngle are the game's own between frames;
     *    move the camera in an update, not while a frame draws, where cameraPos is the shaken one: a new cameraPos set
     *    there is kept, shake and all, and one changed in place is put back after the frame
     *  - It holds while the game is paused or at a time scale of 0
     *  - A direction puts the shake more on one axis, vec2(0, 1) for a heavy landing; each axis fades on its own, so a
     *    shake on one does not change the other's, and the turn adds the most each shake puts on one axis, so it is never
     *    less than either
     *  @param {number} [amount] - How much to add, the shake is at most 1
     *  @param {Vector2} [direction] - How much of it goes to each axis, 0 to 1
     *  @example
     *  cameraShake(.6, vec2(.2, 1)); // a heavy landing, mostly up and down
     *  @memberof Draw */
    export function cameraShake(amount?: number, direction?: Vector2): void;
    /** Check if a box, point, or circle is on screen with a circle test
     *  If size is a Vector2, uses the length as diameter
     *  This can be used to cull offscreen objects from render or update
     *  @param {Vector2} pos - world space position
     *  @param {Vector2|number} [size] - world space size or diameter
     *  @return {boolean}
     *  @memberof Draw */
    export function isOnScreen(pos: Vector2, size?: number | Vector2): boolean;
    /**
     * LittleJS WebGL Interface
     * - WebGL2 rendering engine for high-performance graphics
     * - Batched sprite rendering for drawing thousands of sprites efficiently
     * - Instanced rendering using vertex array objects (VAOs)
     * - Polygon rendering with triangle strip support
     * - Shader system with custom vertex and fragment shaders
     * - Texture management with automatic atlas support
     * - Post-processing effects via framebuffer and shader plugins
     * - Automatic fallback to Canvas2D if WebGL is unavailable
     * - Context loss and restoration handling
     * - Can be disabled with glEnable setting
     * - Advanced users can create custom shaders and render targets
     * @namespace WebGL
     */
    /** The WebGL canvas which appears below the main canvas
     *  @type {HTMLCanvasElement}
     *  @memberof WebGL */
    export let glCanvas: HTMLCanvasElement;
    /** WebGL2 context for `glCanvas`
     *  @type {WebGL2RenderingContext}
     *  @memberof WebGL */
    export let glContext: WebGL2RenderingContext;
    /** Should WebGL be setup with anti-aliasing? must be set before calling engineInit
     *  @type {boolean}
     *  @memberof WebGL */
    export let glAntialias: boolean;
    /** Clear the canvas or render target to canvasClearColor
     *  @memberof WebGL */
    export function glClearCanvas(): void;
    /** Set the WebGL texture, called automatically if using multiple textures
     *  - This may also flush the gl buffer resulting in more draw calls and worse performance
     *  @param {WebGLTexture} texture
     *  @memberof WebGL */
    export function glSetTexture(texture: WebGLTexture): void;
    /** Set the wrap mode on an existing WebGL texture
     *  Flushes the current batch only if the texture is the active one
     *  @param {WebGLTexture} texture
     *  @param {boolean|Array<number>} [wrap] - true for REPEAT, false for CLAMP_TO_EDGE, or the WebGL modes across and
     *    down, like [gl.CLAMP_TO_EDGE, gl.MIRRORED_REPEAT]
     *  @memberof WebGL */
    export function glSetTextureWrap(texture: WebGLTexture, wrap?: boolean | number[]): void;
    /** Compile WebGL shader of the given type, will throw errors if in debug mode
     *  @param {string} source
     *  @param {number} type
     *  @return {WebGLShader|undefined} - undefined with no WebGL
     *  @memberof WebGL */
    export function glCompileShader(source: string, type: number): WebGLShader | undefined;
    /** Create WebGL program with given shaders
     *  @param {string} vsSource
     *  @param {string} fsSource
     *  @return {WebGLProgram|undefined} - undefined with no WebGL
     *  @memberof WebGL */
    export function glCreateProgram(vsSource: string, fsSource: string): WebGLProgram | undefined;
    /** Build the 2D programs of a list of Shaders side by side, instead of each on its first draw, so a game can do it
     *  while it loads and nothing hitches in play; the page keeps running meanwhile. For 3D use render3D.buildShaders
     *  - A draw with one that is still building waits for it
     *  - A browser that can not tell when one is done (KHR_parallel_shader_compile) holds the page till all are
     *  - A shader that does not build rejects the promise in a debug build
     *  @param {Array<Shader>} shaders
     *  @param {function(number): void} [onProgress] - Called with how much is done, 0 to 1
     *  @return {Promise<void>} - Resolves when all are built, at once with no WebGL
     *  @memberof WebGL */
    export function buildShaders(shaders: Array<Shader>, onProgress?: (arg0: number) => void): Promise<void>;
    /** Create WebGL texture from an image and init the texture settings
     *  Restores the active texture when done
     *  @param {HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|ImageBitmap} [image]
     *  @param {boolean|Array<number>} [wrap] - true for REPEAT, false for CLAMP_TO_EDGE, or the WebGL modes across and down
     *  @param {boolean} [pixelated] - Hard edged or smooth, undefined follows tilesPixelated
     *  @return {WebGLTexture|undefined} - undefined with no WebGL
     *  @memberof WebGL */
    export function glCreateTexture(image?: OffscreenCanvas | ImageBitmap | HTMLCanvasElement | HTMLImageElement, wrap?: boolean | number[], pixelated?: boolean): WebGLTexture | undefined;
    /** Deletes a WebGL texture
     *  @param {WebGLTexture} [texture]
     *  @memberof WebGL */
    export function glDeleteTexture(texture?: WebGLTexture): void;
    /** Set WebGL texture data from an image, restores the active texture when done
     *  @param {WebGLTexture} texture
     *  @param {HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|ImageBitmap} image
     *  @param {boolean} [pixelated] - Hard edged or smooth, undefined follows tilesPixelated
     *  @memberof WebGL */
    export function glSetTextureData(texture: WebGLTexture, image: HTMLImageElement | HTMLCanvasElement | OffscreenCanvas | ImageBitmap, pixelated?: boolean): void;
    /** Set part of a WebGL texture's data, its size unchanged, restores the active texture when done
     *  - x and y are texture pixels from the top left, as a tile's pos is
     *  - Uploaded premultiplied or straight as the whole texture was, and its mipmaps are made again the next time
     *    it is drawn from
     *  @param {WebGLTexture} texture
     *  @param {Uint8Array|Uint8ClampedArray|ImageData|HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|ImageBitmap} pixels -
     *    RGBA bytes, width * height * 4 of them, or an image put in at its own size
     *  @param {number} [x]
     *  @param {number} [y]
     *  @param {number} [width] - Width of a byte array's rectangle, which it needs, an image's own is used
     *  @param {number} [height] - Height of a byte array's rectangle, which it needs, an image's own is used
     *  @memberof WebGL */
    export function glSetTextureSubData(texture: WebGLTexture, pixels: Uint8Array | Uint8ClampedArray | ImageData | HTMLImageElement | HTMLCanvasElement | OffscreenCanvas | ImageBitmap, x?: number, y?: number, width?: number, height?: number): void;
    /** Draw all sprites and clear out the buffer, called automatically by the system whenever necessary
     *  @memberof WebGL */
    export function glFlush(): void;
    /** Flush any sprites still in the buffer and copy the WebGL canvas to a 2D context
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} context
     *  @memberof WebGL */
    export function glCopyToContext(context: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Set anti-aliasing for WebGL canvas
     *  Must be called before engineInit
     *  @param {boolean} [antialias]
     *  @memberof WebGL */
    export function glSetAntialias(antialias?: boolean): void;
    /** The largest texture this device makes, in pixels across, 0 until WebGL starts; at least 2048 with WebGL2
     *  @type {number}
     *  @memberof WebGL */
    export let glMaxTextureSize: number;
    /** A texture size this device can make: the size asked for, or the largest it supports when that is smaller
     *  - The engine sizes the textures it makes itself through this, the shadow maps and the like, so a size a device
     *    does not have falls back instead of failing
     *  @param {number} size - Pixels across
     *  @return {number}
     *  @memberof WebGL */
    export function glClampTextureSize(size: number): number;
    /** Add a sprite to the gl draw list, used by all gl draw functions
     *  @param {number} x
     *  @param {number} y
     *  @param {number} sizeX
     *  @param {number} sizeY
     *  @param {number} [angle]
     *  @param {number} [uv0X]
     *  @param {number} [uv0Y]
     *  @param {number} [uv1X]
     *  @param {number} [uv1Y]
     *  @param {number} [rgba] - white is -1
     *  @param {number} [rgbaAdditive] - black is 0
     *  @memberof WebGL */
    export function glDraw(x: number, y: number, sizeX: number, sizeY: number, angle?: number, uv0X?: number, uv0Y?: number, uv1X?: number, uv1Y?: number, rgba?: number, rgbaAdditive?: number): void;
    /** Add an untextured rect to the gl draw list
     *  Zeroes the uvs and rgba so the texture contribution multiplies to 0,
     *  then carries the real color in the additive slot. Works regardless of
     *  which texture is currently bound.
     *  @param {number} x
     *  @param {number} y
     *  @param {number} sizeX
     *  @param {number} sizeY
     *  @param {number} angle
     *  @param {number} rgba - color as 32-bit integer
     *  @memberof WebGL */
    export function glDrawUntextured(x: number, y: number, sizeX: number, sizeY: number, angle: number, rgba: number): void;
    /** Transform and add a polygon to the gl draw list
     *  @param {Array<Vector2>} points - Array of Vector2 points
     *  @param {number} rgba - Color of the polygon as a 32-bit integer
     *  @param {number} x
     *  @param {number} y
     *  @param {number} sx
     *  @param {number} sy
     *  @param {number} angle
     *  @param {boolean} [tristrip] - should tristrip algorithm be used
     *  @memberof WebGL */
    export function glDrawPointsTransform(points: Array<Vector2>, rgba: number, x: number, y: number, sx: number, sy: number, angle: number, tristrip?: boolean): void;
    /** Transform and add a polygon's outline to the gl draw list
     *  @param {Array<Vector2>} points - Array of Vector2 points
     *  @param {number} rgba - Color of the polygon as a 32-bit integer
     *  @param {number} lineWidth - Width of the outline
     *  @param {number} x
     *  @param {number} y
     *  @param {number} sx
     *  @param {number} sy
     *  @param {number} angle
     *  @param {boolean} [wrap] - Should the outline connect the first and last points
     *  @memberof WebGL */
    export function glDrawOutlineTransform(points: Array<Vector2>, rgba: number, lineWidth: number, x: number, y: number, sx: number, sy: number, angle: number, wrap?: boolean): void;
    /** Add a list of points to the gl draw list
     *  @param {Array<Vector2>} points - Array of Vector2 points in tri strip order
     *  @param {number} rgba - Color as a 32-bit integer
     *  @memberof WebGL */
    export function glDrawPoints(points: Array<Vector2>, rgba: number): void;
    /** Add a list of colored points to the gl draw list
     *  @param {Array<Vector2>} points - Array of Vector2 points in tri strip order
     *  @param {Array<number>} pointColors - Array of 32-bit integer colors
     *  @memberof WebGL */
    export function glDrawColoredPoints(points: Array<Vector2>, pointColors: Array<number>): void;
    /** Set the WebGL render target to the given texture or back to the canvas
     *  - What is drawn into a texture is stored premultiplied, and draws of that texture blend it as such
     *  @param {WebGLTexture} [texture] - a texture or undefined to use normal glCanvas
     *  @param {boolean} [clear] - should the render target be cleared, to canvasClearColor, CLEAR_BLACK for a transparent one
     *  @memberof WebGL */
    export function glSetRenderTarget(texture?: WebGLTexture, clear?: boolean): void;
    /** Clear out a rectangle area of the WebGL canvas or render target
     *  - In framebuffer pixels: backing store pixels from the bottom left on the canvas, texture pixels from the top
     *    left in a render target, where draws are flipped so row 0 is the top of the picture
     *  @param {number} x
     *  @param {number} y
     *  @param {number} width
     *  @param {number} height
     *  @memberof WebGL */
    export function glClearRect(x: number, y: number, width: number, height: number): void;
    /** Returns true if device key is down
     *  @param {string|number} key
     *  @param {number} [device] - 0 for the keyboard and mouse, gamepad n is device n + 1
     *  @return {boolean}
     *  @memberof Input */
    export function keyIsDown(key: string | number, device?: number): boolean;
    /** Returns true if device key was pressed this frame
     *  @param {string|number} key
     *  @param {number} [device] - 0 for the keyboard and mouse, gamepad n is device n + 1
     *  @return {boolean}
     *  @memberof Input */
    export function keyWasPressed(key: string | number, device?: number): boolean;
    /** Returns true if device key was released this frame
     *  @param {string|number} key
     *  @param {number} [device] - 0 for the keyboard and mouse, gamepad n is device n + 1
     *  @return {boolean}
     *  @memberof Input */
    export function keyWasReleased(key: string | number, device?: number): boolean;
    /** Returns input vector from arrow keys or WASD if enabled
     *  @param {string} [up]
     *  @param {string} [down]
     *  @param {string} [left]
     *  @param {string} [right]
     *  @return {Vector2}
     *  @memberof Input */
    export function keyDirection(up?: string, down?: string, left?: string, right?: string): Vector2;
    /** Clears all input
     *  @memberof Input */
    export function inputClear(): void;
    /** Clear a key's state, so it stops reading as down, pressed or released this frame; a key still held is not
     *  pressed again until it is let go
     *  @param {string|number} key - A key code like 'Space', or a mouse or gamepad button number
     *  @param {number} [device] - 0 for the keyboard and mouse, gamepad n is device n + 1
     *  @param {boolean} [clearDown] - Clear the held state
     *  @param {boolean} [clearPressed] - Clear the pressed this frame state
     *  @param {boolean} [clearReleased] - Clear the released this frame state
     *  @memberof Input */
    export function inputClearKey(key: string | number, device?: number, clearDown?: boolean, clearPressed?: boolean, clearReleased?: boolean): void;
    /** Returns true if mouse button is down
     *  @param {number} button
     *  @return {boolean}
     *  @memberof Input */
    export function mouseIsDown(button: number): boolean;
    /** Returns true if mouse button was pressed
     *  @param {number} button
     *  @return {boolean}
     *  @memberof Input */
    export function mouseWasPressed(button: number): boolean;
    /** Returns true if mouse button was released
     *  @param {number} button
     *  @return {boolean}
     *  @memberof Input */
    export function mouseWasReleased(button: number): boolean;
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
    /** Mouse pos in world space
     *  @type {Vector2}
     *  @memberof Input */
    export let mousePos: Vector2;
    /** Mouse pos in screen space, in canvas pixels counted as the draws count them: pixel n is n - .5 to n + .5, so
     *  it runs from -.5 to the canvas size less .5, and is a pixel's number when the pointer is over that pixel's middle
     *  @type {Vector2}
     *  @memberof Input */
    export let mousePosScreen: Vector2;
    /** Mouse movement delta in world space
     *  @type {Vector2}
     *  @memberof Input */
    export let mouseDelta: Vector2;
    /** Mouse movement delta in screen space
     *  @type {Vector2}
     *  @memberof Input */
    export let mouseDeltaScreen: Vector2;
    /** Mouse wheel delta this frame
     *  @type {number}
     *  @memberof Input */
    export let mouseWheel: number;
    /** Touch pinch delta this frame, in the mouse wheel's units: two fingers moving apart are negative, as the wheel
     *  turned up is, and moving together positive, 1 for every 50 pixels; a trackpad pinch too while touchPinchWheel
     *  is on; added to mouseWheel while touchPinchWheel is on, so a game that zooms with the wheel zooms with a pinch
     *  @type {number}
     *  @memberof Input */
    export let touchPinch: number;
    /** True if mouse was inside the document window, set to false when mouse leaves
     *  @type {boolean}
     *  @memberof Input */
    export let mouseInWindow: boolean;
    /** True if a gamepad is the most recently used input device.
     *  Equivalent to usingGamepadInput(); derived from lastInputDevice each frame.
     *  @type {boolean}
     *  @memberof Input */
    export let isUsingGamepad: boolean;
    /** The most recently used input device: 'mouse' | 'keyboard' | 'gamepad'.
     *  Sticky: it holds its value while every device is idle, so a mouse-follow
     *  control (e.g. paddle = mousePos) won't snap back the instant the stick/keys
     *  are released. With several devices in play at once (e.g. keyboard to move +
     *  mouse to aim) it tracks whichever was touched last each frame, so it may
     *  alternate — that's intended; use it to pick which control drives a shared
     *  action. Updated every frame by inputUpdate().
     *  @type {'mouse'|'keyboard'|'gamepad'}
     *  @memberof Input */
    export let lastInputDevice: 'mouse' | 'keyboard' | 'gamepad';
    /** Screen-pixel mouse movement per frame that counts as "using the mouse"
     *  (so sub-pixel hand jitter doesn't steal focus from the keyboard/gamepad).
     *  @type {number}
     *  @default
     *  @memberof Input */
    export let inputMouseMoveThreshold: number;
    /** Prevents input continuing to the default browser handling (true by default)
     *  @type {boolean}
     *  @memberof Input */
    export let inputPreventDefault: boolean;
    /** Primary gamepad index, automatically set to first gamepad with input
     *  @type {number}
     *  @memberof Input */
    export let gamepadPrimary: number;
    /** True if a touch device has been detected
     *  @memberof Input */
    export const isTouchDevice: boolean;
    /** Prevents input continuing to the default browser handling
     *  This is useful to disable for html menus so the browser can handle input normally,
     *  the right click menu included; over an html text field that menu always shows
     *  - While on, the mouse's back and forward buttons don't leave the page, a game can read them as mouse 3 and 4
     *  @param {boolean} [preventDefault]
     *  @memberof Input */
    export function setInputPreventDefault(preventDefault?: boolean): void;
    /** Set the screen-pixel mouse movement per frame that counts as using the mouse
     *  @param {number} threshold
     *  @memberof Input */
    export function setInputMouseMoveThreshold(threshold: number): void;
    /** Is the mouse the most recently used input device?
     *  @return {boolean}
     *  @memberof Input */
    export function usingMouseInput(): boolean;
    /** Is the keyboard the most recently used input device?
     *  @return {boolean}
     *  @memberof Input */
    export function usingKeyboardInput(): boolean;
    /** Is a gamepad the most recently used input device?
     *  @return {boolean}
     *  @memberof Input */
    export function usingGamepadInput(): boolean;
    /** Returns true if gamepad button is down
     *  @param {number} button
     *  @param {number} [gamepad]
     *  @return {boolean}
     *  @memberof Input */
    export function gamepadIsDown(button: number, gamepad?: number): boolean;
    /** Returns true if gamepad button was pressed
     *  @param {number} button
     *  @param {number} [gamepad]
     *  @return {boolean}
     *  @memberof Input */
    export function gamepadWasPressed(button: number, gamepad?: number): boolean;
    /** Returns true if gamepad button was released
     *  @param {number} button
     *  @param {number} [gamepad]
     *  @return {boolean}
     *  @memberof Input */
    export function gamepadWasReleased(button: number, gamepad?: number): boolean;
    /** Returns gamepad stick value
     *  @param {number} stick
     *  @param {number} [gamepad]
     *  @return {Vector2} - Where the stick points, y up, length 0 to 1 past the dead zone, zero when there is no such stick
     *  @memberof Input */
    export function gamepadStick(stick: number, gamepad?: number): Vector2;
    /** Returns how many control sticks the passed in gamepad has
     *  @param {number} [gamepad]
     *  @return {number}
     *  @memberof Input */
    export function gamepadStickCount(gamepad?: number): number;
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
    export function touchGamepadButtonPos(button: number): TouchGamepadButtonPos | undefined;
    /** Returns gamepad dpad value
     *  @param {number} [gamepad]
     *  @return {Vector2}
     *  @memberof Input */
    export function gamepadDpad(gamepad?: number): Vector2;
    /** Returns true if passed in gamepad is connected
     *  @param {number} [gamepad]
     *  @return {boolean}
     *  @memberof Input */
    export function gamepadConnected(gamepad?: number): boolean;
    /** Pulse a gamepad's vibration hardware using the dual-rumble effect if it exists
     *  Strong magnitude is usually the left side motor, weak magnitude is usually the right side motor
     *  @param {number} [gamepad] - gamepad index
     *  @param {number} [duration] - effect duration in ms, browsers limit it and the delay to 5 seconds together
     *  @param {number} [strongMagnitude] - strong (left) motor intensity, 0 to 1
     *  @param {number} [weakMagnitude] - weak (right) motor intensity, 0 to 1
     *  @param {number} [startDelay] - delay in ms before the effect starts
     *  @memberof Input */
    export function gamepadVibrate(gamepad?: number, duration?: number, strongMagnitude?: number, weakMagnitude?: number, startDelay?: number): void;
    /** Stop vibration on a gamepad
     *  @param {number} [gamepad] - gamepad index
     *  @memberof Input */
    export function gamepadVibrateStop(gamepad?: number): void;
    /** Pulse the vibration hardware if it exists
     *  @param {number|Array<number>} [pattern] - single value in ms or vibration interval array
     *  @memberof Input */
    export function vibrate(pattern?: number | number[]): void;
    /** Cancel any ongoing vibration
     *  @memberof Input */
    export function vibrateStop(): void;
    /** Request to lock the pointer, for a mouse; a device with only touch refuses it, and a press that came from a
     *  touch does not ask, since a locked pointer stops the touch gamepad taking its fingers
     *  @memberof Input */
    export function pointerLockRequest(): void;
    /** Request to unlock the pointer
     *  @memberof Input */
    export function pointerLockExit(): void;
    /** Check if pointer is locked (true if locked)
     *  @return {boolean}
     *  @memberof Input */
    export function pointerLockIsActive(): boolean;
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
    /** Audio context used by the engine, undefined outside a browser, where the engine runs headless
     *  @type {AudioContext}
     *  @memberof Audio */
    export let audioContext: AudioContext;
    /** Master gain node for all audio to pass through, made at load so effects can connect to it any time
     *  @type {GainNode}
     *  @memberof Audio */
    export let audioMasterGain: GainNode;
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
    export function setAudioMasterEffect(input?: AudioNode | AudioEffectNodes, output?: AudioNode | AudioEffectNodes): void;
    /** Default sample rate used for sounds
     *  @default 44100
     *  @memberof Audio */
    export const audioDefaultSampleRate: 44100;
    /** Check if the audio context is running and available for playback
     *  @return {boolean} - True if the audio context is running, false when there is none
     *  @memberof Audio */
    export function audioIsRunning(): boolean;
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
    export class Sound {
        /** Create a sound object and cache the audio for later use
         *  @param {string|URL|Array<number|undefined>|Array<ZzfxLayer>} [asset] - Filename or URL of an audio file, a zzfx array, or a list of layers to mix into one sound, see zzfxLayers
         *  @param {number} [randomness] - How much to randomize frequency each time sound plays, for zzfx sounds it overrides the array's own randomness, the first layer's for layers, which is used if undefined
         *  @param {number} [range=soundDefaultRange] - World space max range of sound
         *  @param {number} [taper=soundDefaultTaper] - At what percentage of range should it start tapering
         *  @param {SoundLoadCallback} [onloadCallback] - Called once the sound has loaded, or its file failed to, so a
         *    game counting its sounds goes on; isLoaded says which
         */
        constructor(asset?: string | URL | (number | undefined)[] | ZzfxLayer[], randomness?: number, range?: number, taper?: number, onloadCallback?: SoundLoadCallback);
        /** @property {number} - Percentage of this sound currently loaded, sounds
         *  fetched from a url stay at 0 until decoding completes */
        loadedPercent: number;
        set range(arg: number);
        /** World space max range of sound, 0 for no limit; a range that is set is the sound's own, in 3D too
         *  @type {number} */
        get range(): number;
        /** @property {boolean} - No range was given, so it got soundDefaultRange; played in 3D such a sound is heard
         *  to render3D.soundDefaultRange instead, which is further; setting range makes it false */
        rangeIsDefault: boolean;
        /** @property {number} - At what percentage of range should it start tapering */
        taper: number;
        /** @property {number} - How much to randomize frequency each time sound plays
         *  @type {number} */
        randomness: number;
        /** @property {number} - Sample rate for this sound */
        sampleRate: number;
        /** @property {number} - How many samples per channel this sound has */
        sampleLength: number;
        /** @property {AudioBuffer|undefined} - Decoded audio shared by every play of this sound
         *  @type {AudioBuffer|undefined} */
        sampleBuffer: AudioBuffer | undefined;
        /** @ignore
         *  @type {Array<Array<number>|Float32Array>|undefined} */
        _sampleChannels: Array<Array<number> | Float32Array> | undefined;
        /** @property {SoundLoadCallback|undefined} - function to call when sound is loaded
         *  @type {SoundLoadCallback|undefined} */
        onloadCallback: SoundLoadCallback | undefined;
        /** @property {AudioNode|AudioEffectNodes|undefined} - Node or effect to route every play of this sound through instead of the master gain
         *  - Where this sound's audio goes, unlike AudioEffect.output which is an effect's own node, effects chain with connect()
         *  @type {AudioNode|AudioEffectNodes|undefined} */
        output: AudioNode | AudioEffectNodes | undefined;
        /** @param {Array<Array<number>|Float32Array>} sampleChannels */
        set sampleChannels(arg: (number[] | Float32Array)[] | undefined);
        /** Sample data for each channel
         *  Sounds keep their samples in an audio buffer, so reading this rebuilds
         *  the arrays from it and caches them. The copies are safe to hold onto,
         *  playing a sound detaches the buffer's own channel arrays.
         *  @return {Array<Array<number>|Float32Array>|undefined} */
        get sampleChannels(): (number[] | Float32Array)[] | undefined;
        rangeValue: number | undefined;
        /** Move this sound's samples into an audio buffer that every play can share
         *  Does nothing if there is already a buffer or no samples to build one from */
        buildSampleBuffer(): void;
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
        play(pos?: Vector2, volume?: number, pitch?: number, randomnessScale?: number, loop?: boolean, paused?: boolean): SoundInstance | undefined;
        /** Play the sound on a loop, the same as play with loop on; stop or change it through the SoundInstance returned
         *  @param {Vector2} [pos] - World space position to play the sound if any
         *  @param {number}  [volume] - How much to scale volume by
         *  @param {number}  [pitch] - How much to scale pitch by
         *  @param {number}  [randomnessScale] - How much to scale pitch randomness
         *  @param {boolean} [paused] - Should the sound start paused
         *  @return {SoundInstance|undefined} - The sound instance, or undefined if sound is disabled, not loaded, out of range, or running in headless mode */
        playLoop(pos?: Vector2, volume?: number, pitch?: number, randomnessScale?: number, paused?: boolean): SoundInstance | undefined;
        /** Play a music track that loops by default
         *  - Music whose file is still loading returns an instance that starts on its own once it is in, unless paused
         *    or stopped first; only the newest waits, so asking again while it loads does not play it twice
         *  @param {number} [volume] - Volume to play the music at
         *  @param {boolean} [loop] - Should the music loop?
         *  @param {boolean} [paused] - Should the music start paused
         *  @return {SoundInstance|undefined} - The sound instance, or undefined if sound is disabled or running in headless mode
         */
        playMusic(volume?: number, loop?: boolean, paused?: boolean): SoundInstance | undefined;
        /** Play the sound as a musical note with a semitone offset
         *  This can be used to play music with chromatic scales
         *  @param {number}  [semitoneOffset] - How many semitones to offset pitch
         *  @param {Vector2} [pos] - World space position to play the sound if any
         *  @param {number}  [volume=1] - How much to scale volume by
         *  @return {SoundInstance|undefined} - The sound instance, or undefined if sound is disabled, not loaded, out of range, or running in headless mode
         */
        playNote(semitoneOffset?: number, pos?: Vector2, volume?: number): SoundInstance | undefined;
        /** Get how long this sound is in seconds
         *  @return {number} - How long the sound is in seconds (0 if loading)
         */
        getDuration(): number;
        /** Check if sound is loaded, for sounds fetched from a url
         *  @return {boolean} - True if sound is loaded and ready to play
         */
        isLoaded(): boolean;
        /** Loads a sound from a URL and decodes it into sample data
        *  - Startup does not wait for it, so a long song can load this way while the game runs: make the sound with no
        *    file, `new Sound()`, then call this; it rejects if the file can not be loaded, for the game to catch
        *  @param {string} filename
        *  @return {Promise<void>} */
        loadSound(filename: string): Promise<void>;
    }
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
    export class SoundInstance {
        /** Create a sound instance
         *  @param {Sound}    sound    - The sound object
         *  @param {number}   [volume] - How much to scale volume by
         *  @param {number}   [rate]   - The playback rate to use
         *  @param {number}   [pan]    - How much to apply stereo panning
         *  @param {boolean}  [loop]   - Should the sound loop?
         *  @param {boolean}  [paused] - Should the sound start paused? */
        constructor(sound: Sound, volume?: number, rate?: number, pan?: number, loop?: boolean, paused?: boolean);
        /** @property {Sound} - The sound object */
        sound: Sound;
        /** @property {number} - How much to scale volume by */
        volume: number;
        /** @property {number} - The playback rate to use */
        rate: number;
        /** @property {number} - How much to apply stereo panning */
        pan: number;
        /** @property {boolean} - Should the sound loop */
        loop: boolean;
        /** @property {number|undefined} - Where it is in the sound while not playing, in the sound's own seconds, undefined while playing
         *  @type {number|undefined} */
        pausedTime: number | undefined;
        /** @property {number} - Audio context time its place was last taken at, while playing
         *  @type {number|undefined} */
        startTime: number | undefined;
        /** @property {number} - Where it was in the sound at startTime, in the sound's own seconds */
        startOffset: number;
        /** @property {GainNode|undefined} - Gain node for the sound, undefined once it is stopped or paused
         *  @type {GainNode|undefined} */
        gainNode: GainNode | undefined;
        /** @property {StereoPannerNode|undefined} - Stereo panner for the sound, undefined once it is stopped or paused
         *  @type {StereoPannerNode|undefined} */
        pannerNode: StereoPannerNode | undefined;
        /** @property {AudioBufferSourceNode|undefined} - Source node of the audio, undefined while not playing
         *  @type {AudioBufferSourceNode|undefined} */
        source: AudioBufferSourceNode | undefined;
        /** @property {AudioNode|AudioEffectNodes|undefined} - Node or effect to route this instance through, copied from the sound
         *  @type {AudioNode|AudioEffectNodes|undefined} */
        output: AudioNode | AudioEffectNodes | undefined;
        /** @property {AudioEndedCallback|undefined} - Called when this instance plays to its end, not when it is stopped
         *  or paused; it is read when the sound ends, so it can be set at any time
         *  @type {AudioEndedCallback|undefined} */
        onendedCallback: AudioEndedCallback | undefined;
        /** A playback that ends on its own leaves the instance stopped, its time back at 0; the ended event of one
         *  stopped or replaced since is too late to change anything
         *  @private */
        private sourceEnded;
        /** Start playing the sound instance from a place in the sound
         *  @param {number} [offset] - Where to start in the sound, in its own seconds whatever the rate
         */
        start(offset?: number): void;
        /** Set the volume of this sound instance, with an optional fade to it
         *  - A fade ducks music under dialogue or cross fades two tracks without a click
         *  @param {number} volume
         *  @param {number} [fadeTime] - Seconds to fade to the new volume over */
        setVolume(volume: number, fadeTime?: number): void;
        /** Set the stereo pan of this sound instance, while it plays too
         *  - A looping sound can follow its source across the screen this way
         *  @param {number} pan - -1 is left, 0 is center, 1 is right, clamped to that range */
        setPan(pan: number): void;
        /** Set the playback rate of this sound instance, its speed and pitch, while it plays
         *  - A looping sound can follow something smoothly this way, like an engine with the speed
         *  - A rate of 0 freezes the sound in place, and it carries on from there when the rate comes back
         *  @param {number} rate - 1 is normal, 2 is twice as fast and an octave up */
        setRate(rate: number): void;
        /** Stop this sound instance and reset position to the start
         *  @param {number} [fadeTime] - Seconds to fade out over before stopping */
        stop(fadeTime?: number): void;
        /** Pause this sound instance */
        pause(): void;
        /** Resume this sound instance */
        resume(): void;
        /** Check if this instance is currently playing
         *  @return {boolean} - True if playing
         */
        isPlaying(): boolean;
        /** Check if this instance is paused or stopped (not currently playing)
         *  @return {boolean} - True if not playing
         */
        isPaused(): boolean;
        /** Get where it is in the sound, in the sound's own seconds: at a rate of 2 it moves two seconds for each one
         *  that passes, and at 0 it stays put
         *  @return {number} - Seconds into the sound
         */
        getCurrentTime(): number;
        /** Get the length of the sound in its own seconds, the same at any rate; divide by the rate for how long it takes to play
         *  @return {number} - Length in seconds (0 if loading)
         */
        getDuration(): number;
        /** Get source of this sound instance
         *  @return {AudioBufferSourceNode|undefined} - The source, or undefined while not playing
         */
        getSource(): AudioBufferSourceNode | undefined;
    }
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
    export function speak(text: string, volume?: number, rate?: number, pitch?: number, language?: string): SpeechSynthesisUtterance | undefined;
    /** Stop all queued speech
     *  @memberof Audio */
    export function speakStop(): void;
    /** Get frequency of a note on a musical scale
     *  @param {number} semitoneOffset - How many semitones away from the root note
     *  @param {number} [rootFrequency] - Frequency at semitone offset 0
     *  @return {number} - The frequency of the note
     *  @memberof Audio */
    export function getNoteFrequency(semitoneOffset: number, rootFrequency?: number): number;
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
    export function playSamples(sampleChannels: Array<Array<number> | Float32Array>, volume?: number, rate?: number, pan?: number, loop?: boolean, sampleRate?: number, gainNode?: GainNode, offset?: number, onended?: AudioEndedCallback, output?: AudioNode | AudioEffectNodes, pannerNode?: StereoPannerNode): AudioBufferSourceNode | undefined;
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
    export function playAudioBuffer(buffer: AudioBuffer, volume?: number, rate?: number, pan?: number, loop?: boolean, gainNode?: GainNode, offset?: number, onended?: AudioEndedCallback, output?: AudioNode | AudioEffectNodes, pannerNode?: StereoPannerNode): AudioBufferSourceNode | undefined;
    /** Copy arrays of samples into a new audio buffer
     *  @param {Array<Array<number>|Float32Array>} sampleChannels - Array of arrays of samples (for stereo playback)
     *  @param {number} [sampleRate=audioDefaultSampleRate] - Sample rate for the sound
     *  @return {AudioBuffer} - The audio buffer holding the samples
     *  @memberof Audio */
    export function createAudioBuffer(sampleChannels: Array<Array<number> | Float32Array>, sampleRate?: number): AudioBuffer;
    /** Generate and play a ZzFX sound
     *
     *  <a href=https://killedbyapixel.github.io/ZzFX/>Create sounds using the ZzFX Sound Designer.</a>
     *  @param {...(number|undefined)} zzfxSound - ZzFX parameters, ex. [.5,.5]
     *  @return {AudioBufferSourceNode|undefined} - The audio node of the sound played, undefined if play fails
     *  @memberof Audio */
    export function zzfx(...zzfxSound: (number | undefined)[]): AudioBufferSourceNode | undefined;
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
    export function zzfxG(volume?: number, randomness?: number, frequency?: number, attack?: number, sustain?: number, release?: number, shape?: number, shapeCurve?: number, slide?: number, deltaSlide?: number, pitchJump?: number, pitchJumpTime?: number, repeatTime?: number, noise?: number, modulation?: number, bitCrush?: number, delay?: number, sustainVolume?: number, decay?: number, tremolo?: number, filter?: number): Float32Array;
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
    export function zzfxLayers(layers: Array<ZzfxLayer>): Float32Array;
    /**
     * LittleJS Object Base Object Class
     * - Top level object class used by the engine
     * - Automatically adds self to object list
     * - Will be updated and rendered each frame
     * - Renders as a sprite from a tilesheet by default
     * - Can have color and additive color applied
     * - 2D Physics and collision system
     * - Sorted by renderOrder
     * - Objects can have children attached
     * - Parents are updated before children, and set child transform
     * - Call destroy() to get rid of objects
     *
     * The physics system used by objects is simple and fast with some caveats...
     * - Collision uses the axis aligned size, the object's rotation angle is only for rendering
     * - Objects are guaranteed to not intersect tile collision from physics
     * - If an object starts or is moved inside tile collision, it will not collide with tiles until it is out
     * - Collision for objects can be set to be solid to block other objects
     * - Objects may get pushed into overlapping other solid objects, if so they will push away
     * - A static solid (mass 0) moved by its velocity, like a door or an elevator, moves before the other objects and
     *   pushes them out of its way, so what rides it sits on it whatever the order they update in
     * - Solid objects are more performance intensive and should be used sparingly
     * @memberof Engine
     * @example
     * // create an engine object, normally you would first extend the class with your own
     * const pos = vec2(2,3);
     * const object = new EngineObject(pos);
     */
    export class EngineObject {
        /** Create an engine object and adds it to the list of objects
         *  @param {Vector2}  [pos=vec2()] - World space position of the object
         *  @param {Vector2}  [size=vec2(1)] - World space size of the object
         *  @param {TileInfo} [tileInfo] - Tile info to render object (undefined is untextured)
         *  @param {number}   [angle] - Angle the object is rotated by
         *  @param {Color}    [color=WHITE] - Color to apply to tile when rendered
         *  @param {number}   [renderOrder] - Objects sorted by renderOrder before being rendered
         */
        constructor(pos?: Vector2, size?: Vector2, tileInfo?: TileInfo, angle?: number, color?: Color, renderOrder?: number);
        /** @property {Vector2} - World space position of the object, on a child too, where setting it moves the
         *  child there and its localPos follows */
        pos: Vector2;
        /** @property {Vector2} - World space width and height of the object */
        size: Vector2;
        /** @property {Vector2|undefined} - Size of object used for drawing, uses size if not set
         *  @type {Vector2|undefined} */
        drawSize: Vector2 | undefined;
        /** @property {TileInfo|undefined} - Tile info to render object (undefined is untextured)
         *  @type {TileInfo|undefined} */
        tileInfo: TileInfo | undefined;
        /** @property {number} - Angle to rotate the object, in world space on a child too, where setting it turns
         *  the child and its localAngle follows */
        angle: number;
        /** @property {Color} - Color to apply when rendered */
        color: Color;
        /** @property {Color|undefined} - Additive color to apply when rendered
         *  @type {Color|undefined} */
        additiveColor: Color | undefined;
        /** @property {Shader|undefined} - Custom shader to render with, undefined for the engine's own
         *  @type {Shader|undefined} */
        shader: Shader | undefined;
        /** @property {boolean} - Does this object draw into the light system's shadow map; false for a floor layer, a background, a pickup */
        castShadow: boolean;
        /** @property {boolean} - Does this object draw into the light system's background map, which a
         *  DirectionalLight lights only at its edges facing the light; for a background layer, with castShadow false */
        castBackgroundShadow: boolean;
        /** @property {number} - With the light system, how much it lights itself: 0 lit only by the lights, 1 full
         *  brightness in its own colors whatever the lights do, between partly; drawn into the lightmap through
         *  renderEmissive, as 3D's emissive. Exact for solid pixels; a partly transparent one is self lit by its alpha
         *  too, so a half alpha pixel shows at a quarter and a fading emissive sprite fades a little faster */
        emissive: number;
        /** @property {TextureInfo|TileInfo|undefined} - With the light system's normalMaps on, a normal map the
         *  lights shade it by: an image laid out like its tile sheet, read at the same place as whatever tile it
         *  draws, so an animation's frames keep their normals, green up the image as 3D's normalMap has it; a
         *  TileInfo is read as its whole texture, as 3D's is
         *  @type {TextureInfo|TileInfo|undefined} */
        normalMap: TextureInfo | TileInfo | undefined;
        /** @property {boolean} - Should the rendered tile flip along the y axis. Affects rendering and the local→world transform of attached children (a mirrored parent flips its children's localPos.x and localAngle). Does not affect this object's own physics, collision, or localToWorld/worldToLocal. */
        mirror: boolean;
        /** @property {boolean} - Has object been destroyed? */
        destroyed: boolean;
        updatePass: number;
        /** @property {number} - How heavy the object is, static if 0: a static object moves by its velocity but does not
         *  collide on its own, the moving ones collide with it */
        mass: number;
        /** @property {number} - Fraction of velocity kept each frame, 1 keeps all of it, 0 stops at once */
        damping: number;
        /** @property {number} - Fraction of angular velocity kept each frame, 1 keeps all of it, 0 stops at once */
        angleDamping: number;
        /** @property {number} - How bouncy the object is when colliding, 0 to 1; above 1 adds speed off tiles and
         *  static solids, a bumper or a bounce pad, while between two moving bodies it is held to 1 */
        restitution: number;
        /** @property {number} - Fraction of sliding speed kept each frame on the ground, 1 is no friction, 0 stops at
         *  once, the more slippery of the object and its ground is used */
        friction: number;
        /** @property {number} - How much to scale gravity by for this object */
        gravityScale: number;
        /** @property {number} - Objects are sorted by render order */
        renderOrder: number;
        /** @property {Vector2} - Velocity of the object, in world units per frame */
        velocity: Vector2;
        /** @property {number} - Angular velocity of the object, in radians per frame */
        angleVelocity: number;
        /** @property {number} - Track when object was created  */
        spawnTime: number;
        /** @property {Array<EngineObject>} - List of children of this object
         *  @type {Array<EngineObject>} */
        children: Array<EngineObject>;
        /** @property {boolean} - Limit object speed along x and y axis */
        clampSpeed: boolean;
        /** @property {boolean} - Move through the tiles as a point along a ray, so it can not pass through one at
         *  any speed, for small fast things like bullets: its speed is not held to objectMaxSpeed for the tiles,
         *  collideWithTile is asked with this.pos where the ray goes into the tile, and on a hit it stops at the
         *  surface, bounces off it by restitution and goes on with the rest of its move, so it slides along a floor
         *  - Its collision with solid objects is the usual one, so one with a size that collides with them is still held
         *    to objectMaxSpeed; one of no size is not, it never collides with them
         *  - this.pos is set for each tile asked about and put where the move ends after, so a change collideWithTile
         *    makes to it is not kept; move it after the physics, in update
         *  - Once destroyed, as by its own collideWithTile, it is asked about no more tiles that frame, where an object
         *    that is not a bullet still is */
        isBullet: boolean;
        /** @property {EngineObject|undefined} - Object we are standing on, if any
         *  @type {EngineObject|undefined} */
        groundObject: EngineObject | undefined;
        /** @property {Vector2|undefined} - Makes a solid object one way, like a platform jumped up through: up, down,
         *  left or right, the way others pass through it; it blocks only what was wholly on its far side before it
         *  moved, or stood on it, and the rest are not stopped or asked through collideWithObject; with no mass it
         *  moves before the other objects each frame, so a lift works the same at any render order; tiles are made one
         *  way by the layer's setOneWay
         *  @type {Vector2|undefined} */
        oneWay: Vector2 | undefined;
        /** @property {EngineObject|undefined} - Parent of object if in local space
         *  @type {EngineObject|undefined} */
        parent: EngineObject | undefined;
        /** @property {Vector2|undefined} - Position relative to the parent, only while attached to one
         *  @type {Vector2|undefined} */
        localPos: Vector2 | undefined;
        /** @property {number} - Angle relative to the parent, only while attached to one */
        localAngle: number;
        /** @type {Array<number>|undefined} */
        placedTransform: Array<number> | undefined;
        /** @property {boolean} - Object collides with the level, its tile collision layers
         *  @type {boolean} */
        collideLevel: boolean;
        /** @property {boolean} - Object collides with solid objects */
        collideSolidObjects: boolean;
        /** @property {boolean} - Object collides with and blocks other objects */
        isSolid: boolean;
        /** @property {boolean} - Object collides with raycasts */
        collideRaycast: boolean;
        /** @property {boolean} - Object is skipped by engineObjectsDestroy, for things that outlive a level like a camera
         *  - Calling destroy on it still destroys it, and its children go with it either way */
        persistent: boolean;
        /** Update the object transform, called automatically by engine even when paused
         *  - A child is placed from its parent, and a pos or angle set on it since is kept first, made its localPos or
         *    localAngle; the engine does that each frame, call this after setting one to have them right away
         *  @param {boolean} [updateChildren] - Also update the children's transforms */
        updateTransforms(updateChildren?: boolean): void;
        /** Update the object physics, called automatically by engine once each frame. Can be overridden to stop or change how physics works for an object
         *  - With many solids each mover finds those near it through a grid, which follows a solid after its own physics
         *    update: a solid an override moves for another object, a lift carrying a crate, is found there from the next
         *    update on */
        updatePhysics(): void;
        /** @private */
        private updatePhysicsBullet;
        /** @private */
        private updatePhysicsTiles;
        /** Update the object, called automatically by engine once each frame. Does nothing by default */
        update(): void;
        /** Render the object, draws a tile by default, automatically called each frame, sorted by renderOrder */
        render(): void;
        /** Optional hook called during the light system plugin's lightmap pass to draw this object's lightmap contribution. Does nothing by default */
        renderLight(): void;
        /** Draw this object into the light system's shadow map, called during its shadow pass when castShadow is set, and into
         *  its background map when castBackgroundShadow is set and a DirectionalLight is out.
         *  Calls render() by default so the object casts its own shape; override to cast a different one, like a blob at a character's feet so its body stays lit;
         *  screen space WebGL draws in render() are skipped during the pass */
        renderShadow(): void;
        /** Draw this object's shape into the light system's lightmap, called during its light pass when emissive is above
         *  0; what it draws shows in its own colors that much brighter. Calls render() by default so the whole object
         *  glows; override to glow a part, like a robot's eyes */
        renderEmissive(): void;
        /** Draw this object into the light system's normal buffer, called for every object during its normal pass when
         *  normalMaps is on: with its normalMap in place of its textures, or flat, facing the screen, without one. Calls
         *  render() by default; screen space WebGL draws in render() are skipped during the pass */
        renderNormal(): void;
        /** Destroy this object, destroy its children, detach its parent, and mark it for removal
         *  - The children go in their order: one a child's destroy hands to another parent, attach or addChild, stays, when
         *    it comes after that child, one before it is already gone
         *  @param {boolean} [immediate] - true removes attached effects like particle emitters at once, false lets them finish first */
        destroy(immediate?: boolean): void;
        /** Convert from local space to world space
         *  @param {Vector2} pos - local space point
         *  @return {Vector2} */
        localToWorld(pos: Vector2): Vector2;
        /** Convert from world space to local space
         *  @param {Vector2} pos - world space point
         *  @return {Vector2} */
        worldToLocal(pos: Vector2): Vector2;
        /** Convert from local space to world space for a vector (rotation only)
         *  @param {Vector2} vec - local space vector
         *  @return {Vector2} */
        localToWorldVector(vec: Vector2): Vector2;
        /** Convert from world space to local space for a vector (rotation only)
         *  @param {Vector2} vec - world space vector
         *  @return {Vector2} */
        worldToLocalVector(vec: Vector2): Vector2;
        /** Called to check if a tile collision should be resolved. Return true for physics to resolve the collision or false to ignore and resolve it manually
         *  - Called for each solid tile the physics tests, which can be several times a frame for the same tile, and for
         *    positions it only tries, so keep side effects to the calls where isHit is true
         *  - isHit is true when the tile is one the object overlaps where its move put it, the physics' first test, or
         *    one a bullet's ray goes into; a box is asked about the tiles it overlaps until one returns true, so a box
         *    against two tiles at once is asked about one of them; false for the places the physics only tries after
         *    that, and for the game's own tests and raycasts
         *  - this.pos has already moved, so a check on where it came from needs the position saved in update; for a one
         *    way platform the layer's setOneWay does that, and this is not asked about a one way tile it passes through
         *  - For the point of impact, like sparks where a bullet hit, set isBullet: this.pos is then where it meets the
         *    tile, as the platformer's Bullet uses it
         *  @param {number}  tileData - the value of the tile at the position
         *  @param {Vector2} pos - the tile's bottom left corner in world space
         *  @param {boolean} [isHit] - true when it overlaps the tile where it moved to, false for a place only tried
         *  @return {boolean} - true if the collision should be resolved by modifying it's position and velocity */
        collideWithTile(tileData: number, pos: Vector2, isHit?: boolean): boolean;
        /** Called by the engine to check if an object collision should be resolved. Return true for physics to resolve the collision or false to ignore and resolve it manually
         *  - Both objects of a touching pair are asked once a frame, whichever order they update in; an object that
         *    destroys itself here is gone at the end of the frame and is still asked about the pairs left this frame, so a
         *    bullet that should hit one thing checks its own destroyed flag first
         *  - With many solids each mover finds those near it through a grid, which follows the other object after this
         *    returns; a third object moved here is found where it is now from the next update on
         *  @param {EngineObject} object - the object to test against
         *  @param {Vector3} [push] - what it would take to move this object clear, a Vector3 from the 3D plugin, undefined in 2D
         *  @return {boolean} - true if the collision should be resolved by modifying it's position and velocity
         */
        collideWithObject(object: EngineObject, push?: Vector3): boolean;
        /** Get this object's up vector
         *  @param {number} [scale] - length of the vector
         *  @return {Vector2} */
        getUp(scale?: number): Vector2;
        /** Get this object's right vector
         *  @param {number} [scale] - length of the vector
         *  @return {Vector2} */
        getRight(scale?: number): Vector2;
        /** How long since the object was created
         *  @return {number} */
        getAliveTime(): number;
        /** Get the speed of this object
         *  @return {number} */
        getSpeed(): number;
        /** Get the velocity of a point on this object, its velocity and its spin about pos together, per frame like
         *  velocity, so the tip of a spinning blade moves faster than its middle; its length is the point's speed
         *  @param {Vector2} pos - the point in world space
         *  @return {Vector2} */
        getVelocityAtPoint(pos: Vector2): Vector2;
        /** Apply acceleration to this object (adjust velocity, not affected by mass)
         *  - Does nothing on a static object (mass 0), set its velocity instead
         *  @param {Vector2} acceleration */
        applyAcceleration(acceleration: Vector2): void;
        /** Apply angular acceleration to this object
         *  - Does nothing on a static object (mass 0), set its angleVelocity instead
         *  @param {number} acceleration */
        applyAngularAcceleration(acceleration: number): void;
        /** Apply force to this object (adjust velocity, affected by mass)
         *  - Does nothing on a static object (mass 0), set its velocity instead
         *  @param {Vector2} force */
        applyForce(force: Vector2): void;
        /** Get the direction of the mirror
         *  @return {number} -1 if this.mirror is true, or 1 if not mirrored */
        getMirrorSign(): number;
        /** Attaches a child to this with a local transform, returns child for chaining
         *  @template {EngineObject} T
         *  @param {T}       child
         *  @param {Vector2} [localPos=vec2()]
         *  @param {number}  [localAngle]
         *  @return {T} The child object added */
        addChild<T extends EngineObject>(child: T, localPos?: Vector2, localAngle?: number): T;
        /** Attaches a child to this without moving it: the local transform is worked out from where the child is now,
         *  where addChild takes one; a child of something else is moved over, returns child for chaining
         *  @template {EngineObject} T
         *  @param {T} child
         *  @return {T} The child object attached */
        attach<T_1 extends EngineObject>(child: T_1): T_1;
        /** Removes a child from this one, it stays where it is in the world
         *  @param {EngineObject} child */
        removeChild(child: EngineObject): void;
        /** Check if this object's box overlaps another object's box
         *  @param {EngineObject} object
         *  @return {boolean} */
        isOverlappingObject(object: EngineObject): boolean;
        /** Check if overlapping a point or aligned bounding box
         *  @param {Vector2} pos          - Center of box
         *  @param {Vector2} [size=vec2()] - Size of box, uses a point if undefined
         *  @return {boolean} */
        isOverlapping(pos: Vector2, size?: Vector2): boolean;
        /** Set how this object collides
         *  - Each object is resolved in turn, once a frame, so a stack of more than two or three with mass depends on
         *    the order they update in, and may sink or come apart when what it stands on drops; Box2D stacks
         *  @param {boolean} [collideSolidObjects] - Does it collide with solid objects?
         *  @param {boolean} [isSolid]             - Does it collide with and block other objects? (expensive in large numbers)
         *  @param {boolean} [collideLevel]        - Does it collide with the level, its tile collision layers?
         *  @param {boolean} [collideRaycast]      - Does it collide with raycasts? */
        setCollision(collideSolidObjects?: boolean, isSolid?: boolean, collideLevel?: boolean, collideRaycast?: boolean): void;
        /** Returns string containing info about this object for debugging
         *  @return {string} */
        toString(): string;
        /** Render debug info for this object  */
        renderDebugInfo(): void;
    }
    /**
     * LittleJS Tile Layer System
     * - Renders large tile-based levels efficiently using cached canvases
     * - Unlimited tile layers with automatic canvas allocation
     * - Layers support both rendering and collision detection
     * - Direct canvas2d drawing access for custom tile rendering
     * - TileLayer for rendering, TileCollisionLayer for physics
     * - Collision callbacks for tile interactions with objects
     * - Optimized raycast support for tile-based physics
     * - Integration with Box2D physics via the Box2dTileLayer plugin
     * @namespace TileLayers
     */
    /** A Tiled map as Tiled saves it as JSON, what tileLayersLoad and objectLayersLoad take and tileLayersFromLDtk
     *  makes; the fields read are listed, and the rest of the file is kept as it is
     *  @typedef {Object} TiledMap
     *  @property {number} width - Cells across
     *  @property {number} height - Cells up
     *  @property {number} [tilewidth] - A tile's width in pixels
     *  @property {number} [tileheight] - A tile's height in pixels
     *  @property {Array<TiledLayer>} layers - Tile layers, object layers and groups of them, bottom first
     *  @property {Array<TiledTileset>} [tilesets] - The first one's margin, spacing and columns are read
     *  @property {number} [nextlayerid]
     *  @property {number} [nextobjectid]
     *  @property {string} [orientation]
     *  @property {string} [renderorder]
     *  @property {boolean} [infinite]
     *  @property {string} [type]
     *  @property {string|number} [version] - A number in files from Tiled before 1.6
     *  @property {string} [tiledversion]
     *  @property {number} [compressionlevel]
     *  @property {string} [backgroundcolor]
     *  @property {Array<TiledProperty>} [properties]
     *  @memberof TileLayers */
    /** A layer of a Tiled map: a tile layer, an object layer or a group of layers, by its type
     *  @typedef {Object} TiledLayer
     *  @property {string} [type] - 'tilelayer', 'objectgroup', 'group' or 'imagelayer', a tile layer when left out
     *  @property {string} [name]
     *  @property {number} [id]
     *  @property {ArrayLike<number>} [data] - A tile layer's tiles, a list or a typed array, row by row from the top,
     *    each 0 for none or a tile number plus 1, with Tiled's flip flags in its top bits
     *  @property {number} [width] - A tile layer's cells across
     *  @property {number} [height] - A tile layer's cells up
     *  @property {Array<TiledObject>} [objects] - An object layer's objects
     *  @property {Array<TiledLayer>} [layers] - A group's layers
     *  @property {boolean} [visible] - A hidden layer is loaded, its collision too, but not drawn
     *  @property {number} [opacity]
     *  @property {string} [tintcolor] - A hex color
     *  @property {Color} [color] - A layer built in code, its tint when it has no tintcolor
     *  @property {number} [x]
     *  @property {number} [y]
     *  @property {Array<TiledProperty>} [properties]
     *  @memberof TileLayers */
    /** An object of a Tiled object layer, made by the type objectLayersAddType added for its type
     *  @typedef {Object} TiledObject
     *  @property {number} id
     *  @property {string} [type] - Its type, class in files from Tiled 1.9 on
     *  @property {string} [class]
     *  @property {string} [name]
     *  @property {number} x - In pixels from the map's top left
     *  @property {number} y
     *  @property {number} [width]
     *  @property {number} [height]
     *  @property {number} [rotation] - In degrees, clockwise
     *  @property {number} [gid] - A tile object's tile
     *  @property {boolean} [visible]
     *  @property {boolean} [point]
     *  @property {boolean} [ellipse]
     *  @property {Array<{x: number, y: number}>} [polygon]
     *  @property {Array<{x: number, y: number}>} [polyline]
     *  @property {Array<TiledProperty>} [properties]
     *  @memberof TileLayers */
    /** A custom property of a Tiled map, layer or object
     *  @typedef {Object} TiledProperty
     *  @property {string} name
     *  @property {string} [type] - string, int, float, bool, color, file, object, class or list, string when left out
     *  @property {string|number|boolean|ObjectProperties|Array<TiledListItem>} value - a color is a string, an object an
     *  id, a class its members by name and a list its items
     *  @property {string} [propertytype] - A class property's class
     *  @memberof TileLayers */
    /** An item of a Tiled list property, which Tiled 1.12 and on keep with its type, read as its value
     *  @typedef {Object} TiledListItem
     *  @property {string} type - As a property's type
     *  @property {string|number|boolean|ObjectProperties|Array<TiledListItem>} value
     *  @property {string} [propertytype] - A class item's class
     *  @memberof TileLayers */
    /** The properties of an object type, its defaults or the values an object was made with, by name
     *  @typedef {Object<string, any>} ObjectProperties
     *  @memberof TileLayers */
    /** A tileset of a Tiled map
     *  @typedef {Object} TiledTileset
     *  @property {number} [firstgid] - The tile number of its first tile, plus 1
     *  @property {number} [columns]
     *  @property {number} [margin] - Pixels around the edge of the image
     *  @property {number} [spacing] - Pixels between tiles
     *  @property {number} [tilewidth]
     *  @property {number} [tileheight]
     *  @property {number} [tilecount]
     *  @property {string} [image]
     *  @property {number} [imagewidth]
     *  @property {number} [imageheight]
     *  @property {string} [name]
     *  @property {string} [source] - An external tileset file
     *  @memberof TileLayers */
    /** Keep track of all tile layers with collision
     *  @type {Array<TileCollisionLayer>}
     *  @memberof TileLayers */
    export const tileCollisionLayers: Array<TileCollisionLayer>;
    /** Get tile collision data for a given cell in the grid
    *  @param {Vector2} pos
    *  @param {boolean} [solidOnly] - Only check solid layers?
    *  @return {number}
    *  @memberof TileLayers */
    export function tileCollisionGetData(pos: Vector2, solidOnly?: boolean): number;
    /** Check if a tile layer collides with another object
     *  @param {Vector2} pos
     *  @param {Vector2} [size=vec2()]
     *  @param {EngineObject|TileCollisionCallback} [callbackObject] - Callback, engine object, or undefined
     *  @param {boolean} [solidOnly] - Only check solid layers?
     *  @return {TileCollisionLayer|undefined}
     *  @memberof TileLayers */
    export function tileCollisionTest(pos: Vector2, size?: Vector2, callbackObject?: EngineObject | TileCollisionCallback, solidOnly?: boolean): TileCollisionLayer | undefined;
    /**
     *  @callback TileCollisionCallback - Decides whether a tile counts as solid for a collision test or raycast
     *  @param {number} tileData - the value of the tile at the position
     *  @param {Vector2} pos - world space position of tile where the collision occurred
     *  @return {boolean} - true for a hit; a callback that returns nothing lets everything through
     *  @memberof TileLayers
     */
    /** Return the exact position of the boundary of first tile hit, undefined if nothing was hit.
     *  The point will be inside the colliding tile if it hits
     *  @param {Vector2} posStart
     *  @param {Vector2} posEnd
     *  @param {EngineObject|TileCollisionCallback} [callbackObject] - Callback, engine object, or undefined
     *  @param {Vector2} [normal] - Optional normal of the surface hit
     *  @param {boolean} [solidOnly] - Only check solid layers?
     *  @return {Vector2|undefined} - where the ray meets the first tile hit, nudged just inside it, or undefined if no hit
     *  @memberof TileLayers */
    export function tileCollisionRaycast(posStart: Vector2, posEnd: Vector2, callbackObject?: EngineObject | TileCollisionCallback, normal?: Vector2, solidOnly?: boolean): Vector2 | undefined;
    /**
     * Load tile layers from exported data
     * - Tiled maps come in as they are, flipped and turned tiles included, from one tileset image (a second tileset's
     *   tiles continue its numbering), finite maps in the CSV or array layer format; layer offsets and parallax are not read
     * - A tileset kept in the map with a margin or a spacing, a sheet with gaps between its tiles, is read where its
     *   tiles are, whatever padding the tile info has; one in a file of its own (a tsx) is not read, pass a tile info
     *   with its padding
     * - An LDtk level loads through tileLayersFromLDtk, which makes it a map like these
     * - Group layers are flattened in order, each replaced by the layers inside it, so the layer indices
     *   (collisionLayer and the returned array) count that flattened list; a group's tint, opacity and
     *   visibility carry to the layers inside it
     * - An object or image layer keeps its index, with its slot in the returned array left empty
     * - A hidden layer (visible false) is loaded, its collision included, but not drawn; its render
     *   is a no-op, delete that to show it; it casts its solid cells as squares in the light system's shadows
     *   (shadowSquares), it has no tiles drawn to cast them from, as an LDtk map's collision layer
     *  @param {TiledMap} [tileMapData] - Level data from exported data, a 50 by 50 empty level when left out
     *  @param {TileInfo} [tileInfo] - Default tile info (used for size and texture), tile() by default, none when no image is loaded
     *  @param {number}   [renderOrder] - Render order of the top layer
     *  @param {number|string} [collisionLayer] - Layer to use for collision if any, by its index or its name
     *  @param {boolean}  [draw] - Draw the layers now, false leaves them for the game's own redraw or their first render
     *  @return {Array<TileCollisionLayer>} - It throws for a map that is not whole cells, or a layer whose tiles do not
     *    fill it, before it makes any layer
     *  @memberof TileLayers */
    export function tileLayersLoad(tileMapData?: TiledMap, tileInfo?: TileInfo, renderOrder?: number, collisionLayer?: string | number, draw?: boolean): Array<TileCollisionLayer>;
    /**
     * Make a Tiled map of a level of an LDtk project, to load with tileLayersLoad and objectLayersLoad
     * - Each Tiles, AutoLayer and IntGrid layer is a tile layer, the bottom one first as in Tiled; where LDtk stacks
     *   tiles in a cell, an edge over a fill, each tile over another goes in a layer of its own just above, named with
     *   (2), (3) and so on, and a tile LDtk draws see-through goes in one of its own with that opacity, times the
     *   layer's, named with it, like Ground .25
     * - An IntGrid layer is a hidden layer of its values under its own name, for collision, whatever tiles its rules
     *   make, which are layers over it named with tiles, like Collisions tiles; pass the name as collisionLayer, since
     *   the stacked and see-through layers change the indices from level to level:
     *   tileLayersLoad(map, tile(0, 16), 0, 'Collisions')
     * - An Entities layer is an object layer: an entity's name is its type for objectLayersAddType, it is placed at
     *   its middle, and its Int, Float, Bool, String, Color and FilePath fields are its properties (an enum is a string)
     * - The tileset is the first tile layer's, with its padding and spacing; give tileLayersLoad a tile info of its image
     * - The level is in the project file (not saved as separate level files), its layers of one grid size; a layer of
     *   another grid size or another tileset is left out, with a warning in debug builds, and a project with no tileset
     *   keeps its tiles for the tile info the game gives; a project of several worlds has its levels counted in order
     * - Layer offsets are not read
     * - The level editor edits the map this returns, and saves it as a Tiled map
     * @param {Object} ldtk - The LDtk project, its JSON
     * @param {number|string} [level] - Which level, by its index or its identifier
     * @return {TiledMap} - A Tiled map: width, height, tilewidth, tileheight, tilesets and layers
     * @example
     * const map = tileLayersFromLDtk(await fetchJSON('world.ldtk'), 'Level_0');
     * const layers = tileLayersLoad(map, tile(0, 16), 0, 'Collisions'); // its IntGrid layer is solid
     * objectLayersLoad(map);
     * @memberof TileLayers */
    export function tileLayersFromLDtk(ldtk: any, level?: string | number): TiledMap;
    /** Add a type of object, so objectLayersLoad makes one wherever a map's object layer has an object of that type
     *  - The name is the object's type in Tiled (its class in Tiled 1.9); it is a string because minified builds
     *    rename classes
     *  - A class, or any function with a prototype, is made with new make(pos); an arrow function is called as
     *    make(pos, properties), for what is not an object, like a player start, which gets its properties there
     *  - The defaults, and then the properties the object has in Tiled, are set on what it made, when that is an
     *    object of the game's; a position or a Color given back is left out of the list objectLayersLoad gives
     *  - Each object gets a copy of an array or plain object default, and a map's object over one sets the members it
     *    gives; keep defaults to numbers, text, true or false, Colors, vectors, and lists and plain objects of those.
     *    A default that is an instance of a class of the game's own is copied with its copy method, a map setting only
     *    the fields that instance has of its own, and with no copy method every object shares it and no map sets it
     *  - Adding a name again replaces it
     *  @param {string} name - The type the objects have in Tiled
     *  @param {(function(Vector2, ObjectProperties): unknown)|(function(new: unknown, Vector2))} make - A class made
     *  at each object's position, or a function called with it and the object's properties
     *  @param {ObjectProperties} [defaults] - Properties set on each one made, the level editor shows inputs for them
     *  @param {TileInfo} [tileInfo] - An icon for the level editor
     *  @memberof TileLayers
     *  @example
     *  objectLayersAddType('Coin', Coin, {value: 1}, tile(5, 16));
     *  objectLayersAddType('PlayerStart', (pos, properties)=> { start = pos; facing = properties.facing; }, {facing: 1});
     */
    export function objectLayersAddType(name: string, make: ((arg0: Vector2, arg1: ObjectProperties) => unknown) | (new (arg1: Vector2) => unknown), defaults?: {
        [x: string]: any;
    }, tileInfo?: TileInfo): void;
    /** Make the objects in a map's object layers, each from the type added for its name with objectLayersAddType
     *  - An object is made at its position, the world y up as tileLayersLoad places the layers; layer offsets are
     *    not read, and a shape or tile object is made at its position too: Tiled's, the bottom left corner of a tile
     *    object and the top left of a rectangle; its type is its Class in Tiled, not its Name
     *  - Group layers are flattened in order, as tileLayersLoad does
     *  - The object's properties in Tiled are set over the type's defaults: numbers, booleans, strings, and colors,
     *    and for a Vector2 default the string x,y
     *  - A class property, a custom type in Tiled, is merged over its default member by member, since Tiled writes only
     *    the members set on that object, a Color or Vector2 member read from Tiled's text as at the top level; a value
     *    or member of another kind than its default keeps the default, with a warning in debug builds, a default of
     *    null or undefined taking any value, and members named __proto__, constructor or prototype are left out; a list
     *    member is read item by item as the default's item there, its last past its end
     *  - An object whose type was not added is skipped, with a warning in debug builds
     *  - Tiled templates are not read: an object placed from one has its type only in the template's file, so export
     *    the map with Tiled's Detach templates option
     *  @param {TiledMap} tileMapData - The same Tiled map given to tileLayersLoad
     *  @return {Array<any>} - What each object's type made, an object of the game's, so the level can be unloaded by
     *    it; a function that made nothing, or gave back a value of the engine's, as a marker's position, is left out
     *  @memberof TileLayers */
    export function objectLayersLoad(tileMapData: TiledMap): Array<any>;
    /**
     * Tile layer data object stores info about how to draw a tile
     * @memberof TileLayers
     * @example
     * // create tile layer data with tile index 0 and random orientation and color
     * const tileIndex = 0;
     * const direction = randInt(4)
     * const mirror = randBool();
     * const color = randColor();
     * const data = new TileLayerData(tileIndex, direction, mirror, color);
     */
    export class TileLayerData {
        /** Create a tile layer data object, one for each tile in a TileLayer
         *  @param {number}  [tile] - The tile to use, from 0 like tile(); undefined is an empty cell that draws nothing
         *  @param {number}  [direction] - Integer direction of tile, in 90 degree increments
         *  @param {boolean} [mirror] - If the tile is flipped left to right
         *  @param {Color}   [color] - Color of the tile */
        constructor(tile?: number, direction?: number, mirror?: boolean, color?: Color);
        /** @property {number|undefined} - The tile to use, from 0 like tile(); undefined is an empty cell that draws nothing
         *  @type {number|undefined} */
        tile: number | undefined;
        /** @property {number} - Integer direction of tile, in 90 degree increments */
        direction: number;
        /** @property {boolean} - If the tile is flipped left to right */
        mirror: boolean;
        /** @property {Color} - Color of the tile, its own copy, white when none was given */
        color: Color;
        /** Set this tile to clear, it will not be rendered */
        clear(): void;
    }
    /**
     * Canvas Layer - a picture placed in the world, drawn into once and shown as one image
     * - drawRect and drawTile draw into it in world space, where they show in the world, on the GPU into its
     *   WebGL texture, or onto its canvas when WebGL is off or useWebGL is false; drawLayerRect and drawLayerTile
     *   draw in its pixels inside redrawStart/End
     * - A world unit is as many pixels as its canvas has across its size, so a bigger canvas is a sharper picture
     * - A draw turned in the world turns in those pixels, so it keeps its shape only when the canvas has the shape of
     *   the size, as many pixels a unit up as across; on any other layer it comes out skewed, which a debug build warns of
     * - Its pos is its middle, it turns by its angle and flips with mirror
     * - Drawing into its WebGL texture leaves its canvas blank, so drawing on its context only shows on a layer made
     *   with useWebGL=false (or with WebGL off), and updateWebGL copies the canvas into the texture
     * - What it holds on the GPU is lost with the WebGL context, onContextRestored is the place to draw it again
     * @extends EngineObject
     * @memberof TileLayers
     * @example
     * const canvasLayer = new CanvasLayer(vec2(), vec2(200,100), 0, 0, vec2(400,200)); // 2 pixels a unit both ways
     */
    export class CanvasLayer extends EngineObject {
        /** Create a canvas layer object
         *  @param {Vector2}  [pos] - World space position of the layer
         *  @param {Vector2}  [size] - World space size of the layer
         *  @param {number}   [angle] - Angle the layer is rotated by
         *  @param {number}   [renderOrder] - Objects sorted by renderOrder
         *  @param {Vector2}  [canvasSize] - Default size of canvas, can be changed later
         *  @param {boolean}  [useWebGL] - Should this layer use WebGL for rendering
        */
        constructor(pos?: Vector2, size?: Vector2, angle?: number, renderOrder?: number, canvasSize?: Vector2, useWebGL?: boolean);
        /** @property {OffscreenCanvasRenderingContext2D} - The 2D canvas context used by this layer */
        context: OffscreenCanvasRenderingContext2D | undefined;
        /** @property {OffscreenCanvas} - The canvas used by this layer */
        canvas: OffscreenCanvas | undefined;
        /** @property {TextureInfo} - Texture info to use for this object rendering */
        textureInfo: TextureInfo;
        /** @property {boolean} - Is this layer drawing into its WebGL texture, set by redrawStart */
        isUsingWebGL: boolean;
        /** @type {TextureInfo|undefined} */
        scrollTextureInfo: TextureInfo | undefined;
        /** Draw this canvas layer centered in world space
        *  @param {Vector2} pos - Center in world space
        *  @param {Vector2} [size] - Size in world space
        *  @param {Color}   [color] - Color to modulate with
        *  @param {number}  [angle] - Angle to rotate by
        *  @param {boolean} [mirror] - If true the image is flipped left to right
        *  @param {Color}   [additiveColor] - Additive color to be applied if any
        *  @param {boolean} [screenSpace=drawScreenSpace] - If true the pos and size are in screen space
        *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas 2D context to draw to */
        draw(pos: Vector2, size?: Vector2, color?: Color, angle?: number, mirror?: boolean, additiveColor?: Color, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
        /** Create WebGL texture if necessary and copy layer canvas to it */
        updateWebGL(): void;
        /** Check if this layer is using WebGL
         *  @return {boolean} */
        hasWebGL(): boolean;
        /** Called when the WebGL context comes back after it was lost, does nothing by default
         *  - What was drawn into the layer's texture is gone with the context, draw it again here to keep it; a
         *    TileLayer draws its tiles again on its own before this */
        onContextRestored(): void;
        getLayerCorner(): Vector2;
        getLayerDrawSize(): Vector2;
        /** @ignore
         *  @param {Vector2} pos
         *  @return {Vector2} */
        worldToLayer(pos: Vector2): Vector2;
        /** Call to start the redraw process, drawing into the layer until redrawEnd
         *  @param {boolean} [clear] - Should it clear the canvas before drawing */
        redrawStart(clear?: boolean): void;
        /** @type {[CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D, Vector2, Vector2, number, number, Color, Shader|undefined]} */
        savedRenderSettings: [CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D, Vector2, Vector2, number, number, Color, Shader | undefined] | undefined;
        /** @type {[WebGLTexture|undefined, number, number, boolean, WebGLTexture|undefined, boolean]} */
        savedRenderTarget: [WebGLTexture | undefined, number, number, boolean, WebGLTexture | undefined, boolean] | undefined;
        /** Call to end the redraw process */
        redrawEnd(): void;
        /** Draw textured tile in layer space
         *  @param {Vector2}  pos - Position in pixel coordinates
         *  @param {Vector2}  [size=vec2(1)] - Size of the tile
         *  @param {TileInfo} [tileInfo] - Tile info to use, untextured if undefined
         *  @param {Color}    [color=WHITE] - Color to modulate with
         *  @param {number}   [angle] - Angle to rotate by
         *  @param {boolean}  [mirror] - Is the image flipped left to right?
         *  @param {Color}    [additiveColor] - Additive color to be applied if any */
        drawLayerTile(pos: Vector2, size?: Vector2, tileInfo?: TileInfo, color?: Color, angle?: number, mirror?: boolean, additiveColor?: Color): void;
        /** Draw a rectangle in layer space
         *  @param {Vector2} pos
         *  @param {Vector2} size
         *  @param {Color} [color=WHITE] - Color to modulate with
         *  @param {number} [angle] - Angle to rotate by
         */
        drawLayerRect(pos: Vector2, size: Vector2, color?: Color, angle?: number): void;
        /** Draw a tile onto the layer in world space, where it shows in the world, whatever the layer's place, turn and
         *  mirror
         *  - Each call outside redrawStart and redrawEnd switches to the layer and back, a draw of its own; many in one
         *    frame, like a splat for each particle, are drawn between one redrawStart() and redrawEnd()
         *  @param {Vector2}  pos
         *  @param {Vector2}  [size=vec2(1)]
         *  @param {TileInfo} [tileInfo]
         *  @param {Color}    [color=WHITE]
         *  @param {number}   [angle]
         *  @param {boolean}  [mirror] */
        drawTile(pos: Vector2, size?: Vector2, tileInfo?: TileInfo, color?: Color, angle?: number, mirror?: boolean): void;
        skewWarned: boolean | undefined;
        /** Draw a rectangle onto the layer in world space, where it shows in the world
         *  - Like drawTile, many go between one redrawStart() and redrawEnd()
         *  @param {Vector2} pos
         *  @param {Vector2} [size=vec2(1)]
         *  @param {Color}   [color=WHITE]
         *  @param {number}  [angle] */
        drawRect(pos: Vector2, size?: Vector2, color?: Color, angle?: number): void;
        /** Clear a rectangle in layer space
         *  @param {Vector2} pos - position in pixel coordinates
         *  @param {Vector2} size
         */
        clearLayerRect(pos: Vector2, size: Vector2): void;
        /** Move the layer through the world by offset while what is drawn in it stays where it is in the world, for a
         *  picture that follows something across a world bigger than it, like decals around a car
         *  - The offset is snapped to whole pixels of the layer, so the picture never blurs, and the snapped one is
         *    returned
         *  - What scrolls off an edge is gone, and the strip that comes into view is empty for the game to draw
         *  - With WebGL it is one draw on the GPU, into a second texture as big as the layer's, kept from its first
         *    scroll; with WebGL off or useWebGL false the canvas is drawn onto itself, which is slower
         *  - A picture kept on the canvas and copied up with updateWebGL is not moved on a WebGL layer, only its texture
         *  - A TileLayer can not scroll, its grid would draw over the picture
         *  @param {Vector2} offset - World units to move the layer by
         *  @return {Vector2} - The offset it moved by, snapped to its pixels */
        scroll(offset: Vector2): Vector2;
    }
    /**
     * Tile Layer - cached rendering system for tile layers
     * - Tiles are drawn once into a texture, a WebGL render target, or the layer's canvas when WebGL is off
     *   or useWebGL is false, and the layer draws that as one image
     * - It draws itself: whole on its first render if nothing has drawn into it, and the cells setData changed
     *   on the next render; redraw() draws the whole layer now
     * - Some devices like mobile phones are limited to 4k textures, which with 16x16 tiles limits a layer to 256x256
     * - Tile layers are centered on their corner, so normal levels are at (0,0)
     * @extends CanvasLayer
     * @memberof TileLayers
     * @example
     * const tileLayer = new TileLayer(vec2(), vec2(200,100));
     */
    export class TileLayer extends CanvasLayer {
        /** Create a tile layer object
        *  @param {Vector2}  pos - World space position
        *  @param {Vector2}  size - World space size
        *  @param {TileInfo} [tileInfo] - Default tile info for layer (used for size and texture), tile() by default, none when no image is loaded
        *  @param {number}   [renderOrder] - Objects are sorted by renderOrder
        *  @param {boolean}  [useWebGL] - Should this layer use WebGL for rendering
        */
        constructor(pos: Vector2, size: Vector2, tileInfo?: TileInfo, renderOrder?: number, useWebGL?: boolean);
        /** @property {Array<TileLayerData>} - Array of tile data for the layer */
        data: TileLayerData[];
        tilesInWebGL: boolean | undefined;
        drawn: boolean;
        /** @type {Set<number>} */
        dirtyCells: Set<number>;
        /** @property {boolean} - Show this layer's bounds and values when the debug overlay's Debug Tiles is on,
         *  turn it off for layers that only add noise */
        debugShow: boolean;
        /** Draw all the tile data to an offscreen canvas
         *  - This may be slow if not using webgl but only needs to be done once */
        redraw(): void;
        /** Draw the tile at a given position in the tile layer
         *  This can be used to clear out tiles when they are destroyed
         *  Tiles can also be redrawn if inside a redrawStart/End block
         *  @param {Vector2} layerPos
         *  @param {boolean} [clear] - should the old tile be cleared out
         */
        drawTileData(layerPos: Vector2, clear?: boolean): void;
        /** Draw the tile at a given position in the tile layer
         *  This can be used to clear tiles when they are destroyed
         *  For better performance use drawTileData inside a redrawStart/End block
         *  @param {Vector2} layerPos
         *  @param {boolean} [clear] - should the old tile be cleared
         */
        redrawTileData(layerPos: Vector2, clear?: boolean): void;
        /** Set data at a given position in the array
         *  @param {Vector2}       layerPos - Local position in array
         *  @param {TileLayerData} data - Data to set
         *  @param {boolean}       [redraw] - True draws the cell now, false leaves it as drawn, left out draws it
         *                                     on the next render, or now inside the layer's own redraw; when more than
         *                                     half the cells wait the whole layer is drawn again, clearing paint too */
        setData(layerPos: Vector2, data: TileLayerData, redraw?: boolean): void;
        /** Clear data at a given position in the array
         *  @param {Vector2} layerPos - Local position in array
         *  @param {boolean} [redraw] - True draws the cell now, false leaves it as drawn, left out draws it on the
         *                               next render */
        clearData(layerPos: Vector2, redraw?: boolean): void;
        /** Get data at a given position in the array
         *  @param {Vector2} layerPos - Local position in array
         *  @return {TileLayerData|undefined} */
        getData(layerPos: Vector2): TileLayerData | undefined;
        /** Called after this layer is redrawn, does nothing by default */
        onRedraw(): void;
        drawPending(): void;
        redrawIfSwitched(): void;
    }
    /**
     * Tile Collision Layer - a tile layer with collision
     * - adds collision data and functions to TileLayer
     * - there can be multiple tile collision layers
     * - it is an object placed by its corner, and isSolid says its tiles block objects, so an area query,
     *   engineObjectsCollect, tests a box of its size centered on that corner, not where it covers: leave it out of a
     *   test for solid objects
     * - its pos must be whole numbers, so its cells line up with the world grid objects land on
     * @extends TileLayer
     * @memberof TileLayers
     */
    export class TileCollisionLayer extends TileLayer {
        /** @property {Array<number>} - The tile collision grid
         *  @type {Array<number>} */
        collisionData: Array<number>;
        /** @property {boolean} - In the light system's shadow pass, cast only from the cells with collision, drawn
         *  as the layer shows them, so a floor in the same layer stays lit; false casts every tile */
        shadowSolidOnly: boolean;
        /** @property {boolean} - In the shadow pass, cast each cell with collision as a full square, not the shape
         *  its tile draws; tileLayersLoad sets it on a hidden layer, which draws no tiles to cast from */
        shadowSquares: boolean;
        /** @property {Map<number, Vector2>} - The tiles set one way, by tile index, and the way each can be passed
         *  through, see setOneWay
         *  @type {Map<number, Vector2>} */
        oneWayTiles: Map<number, Vector2>;
        /** Make the cells that draw a tile one way, like a platform jumped up through and landed on: an object, a
         *  particle or a ray passes through moving that way, and the tile blocks only what was wholly on its far side
         *  before it moved, the side it is passed toward; turned and mirrored as each cell's tile is, so a platform turned
         *  a quarter is one way to the side
         *  - A moving object is not stopped or asked through collideWithTile until the tile would block it, so a
         *    collideWithTile that returns false lets it drop through
         *  - tileCollisionTest with an object goes by the object's pos, a raycast by its start, and a test with no object
         *    or with a callback finds every one way tile solid
         *  @param {number} tile - The tile index, as tile() and TileLayerData take it
         *  @param {Vector2} [direction] - Up, down, left or right, the way it can be passed through: vec2(0, 1), the
         *    default, is a platform landed on from above; layer.oneWayTiles.delete(tile) makes the tile solid again
         *  @example
         *  layer.setOneWay(5); // tile 5 is a platform, jumped up through and stood on */
        setOneWay(tile: number, direction?: Vector2): void;
        /** Clear and initialize tile collision, the size is the layer's own, the tile data and canvas keep it
        *  @param {Vector2} size - width and height of tile collision 2d grid */
        initCollision(size: Vector2): void;
        /** Set tile collision data for a given cell in the layer
        *  @param {Vector2} layerPos
        *  @param {number}  [data] */
        setCollisionData(layerPos: Vector2, data?: number): void;
        /** Clear tile collision data for a given cell in the layer
        *  @param {Vector2} layerPos */
        clearCollisionData(layerPos: Vector2): void;
        /** Get tile collision data for a given cell in the layer
        *  @param {Vector2} layerPos
        *  @return {number} */
        getCollisionData(layerPos: Vector2): number;
        /** Check if collision with another object should occur
        *  @param {Vector2}      pos
        *  @param {Vector2}      [size=vec2()]
        *  @param {EngineObject|TileCollisionCallback} [callbackObject] - Callback, engine object, or undefined
        *  @return {boolean} */
        collisionTest(pos: Vector2, size?: Vector2, callbackObject?: EngineObject | TileCollisionCallback): boolean;
        /** Return the exact position of the boundary of first tile hit, undefined if nothing was hit.
        *  The point will be inside the colliding tile if it hits (may have a tiny shift)
        *  @param {Vector2} posStart
        *  @param {Vector2} posEnd
        *  @param {EngineObject|TileCollisionCallback} [callbackObject] - Callback, engine object, or undefined
        *  @param {Vector2} [normal] - Optional normal of the surface hit
        *  @return {Vector2|undefined} */
        collisionRaycast(posStart: Vector2, posEnd: Vector2, callbackObject?: EngineObject | TileCollisionCallback, normal?: Vector2): Vector2 | undefined;
    }
    /**
     * LittleJS Particle System
     * - Fast and flexible particle effects system
     * - ParticleEmitter spawns and manages lightweight Particle objects
     * - Particles support color gradients, fading, rotation, and scaling
     * - Physics simulation with velocity, gravity, and damping
     * - Collision detection with tile layers
     * - Additive blending for glowing effects
     * - Cone-based emission with randomization
     * - Particle design tool available for easy emitter creation
     * @namespace Particles
     */
    /**
     *  @callback ParticleCallback - Function that processes a particle
     *  @param {Particle} particle
     *  @return {void}
     *  @memberof Particles
     */
    /**
     *  @callback ParticleCollideCallback - Decides whether a particle stops at a tile, it is a filter rather than a notice
     *  @param {Particle} particle
     *  @param {number} tileData
     *  @param {Vector2} pos
     *  @return {boolean} - true to stop the particle there; a callback that returns nothing lets it pass through
     *  @memberof Particles
     */
    /**
     * Particle Emitter - Spawns particles with the given settings
     * @extends EngineObject
     * @memberof Particles
     * @example
     * // create a particle emitter
     * let pos = vec2(2,3);
     * let particleEmitter = new ParticleEmitter
     * (
     *     pos, 0, 1, 0, 500, PI,      // pos, angle, emitSize, emitTime, emitRate, emitConeAngle
     *     tile(0, 16),                // tileInfo
     *     rgb(1,1,1,1), rgb(0,0,0,1), // colorStartA, colorStartB
     *     rgb(1,1,1,0), rgb(0,0,0,0), // colorEndA, colorEndB
     *     1, .2, .2, .1, .05,  // particleTime, sizeStart, sizeEnd, speed, angleSpeed
     *     .99, 1, 1, PI, .05,  // damping, angleDamping, gravityScale, particleConeAngle, fadeRate
     *     .5, true             // randomness, collideLevel
     * );
     */
    export class ParticleEmitter extends EngineObject {
        /** Create a particle system with the given settings
         *  @param {Vector2} pos - World space position of the emitter
         *  @param {number} [angle] - Angle to emit the particles
         *  @param {number|Vector2}  [emitSize] - World space size of the emitter (float for circle diameter, vec2 for rect)
         *  @param {number} [emitTime] - How long to stay alive (0 is forever)
         *  @param {number} [emitRate] - How many particles per second to spawn, does not emit if 0
         *  @param {number} [emitConeAngle=PI] - Half angle of the cone around the emitter's angle that particles move along, PI is every direction
         *  @param {TileInfo} [tileInfo] - Tile info to render particles (undefined is untextured)
         *  @param {Color} [colorStartA=WHITE] - Color at start of life 1, randomized between start colors
         *  @param {Color} [colorStartB=WHITE] - Color at start of life 2, randomized between start colors
         *  @param {Color} [colorEndA=CLEAR_WHITE] - Color at end of life 1, randomized between end colors
         *  @param {Color} [colorEndB=CLEAR_WHITE] - Color at end of life 2, randomized between end colors
         *  @param {number} [particleTime]      - How long particles live
         *  @param {number} [sizeStart]         - How big are particles at start
         *  @param {number} [sizeEnd]           - How big are particles at end
         *  @param {number} [speed]             - How fast are particles when spawned, in world units per frame (at 60fps, so multiply units/sec by 1/60)
         *  @param {number} [angleSpeed]        - How fast are particles rotating, in radians per frame (at 60fps)
         *  @param {number} [damping]           - How much to dampen particle speed, per-frame velocity multiplier (1 = no damping, .9 = lose 10% speed each frame)
         *  @param {number} [angleDamping]      - How much to dampen particle angular speed, per-frame multiplier (1 = no damping)
         *  @param {number} [gravityScale]      - How much gravity affects particles
         *  @param {number} [particleConeAngle] - Half angle each side of the emitter's angle for a particle's start angle, PI is any angle
         *  @param {number} [fadeRate]          - Fraction of life spent fading: half at fade-in (start), half at fade-out (end). e.g. .2 = 10% fade-in, 80% full opacity, 10% fade-out
         *  @param {number} [randomness]    - Apply extra randomness percent
         *  @param {boolean} [collideLevel] - Do particles collide with the level's tiles, world space emitters only
         *  @param {boolean} [additive]     - Should particles use additive blend
         *  @param {boolean} [randomColorLinear] - Should color be randomized linearly or across each component
         *  @param {number} [renderOrder] - Render order for particles (additive is above other stuff by default)
         *  @param {boolean}  [localSpace] - Should it be in local space of emitter (world space is default)
         */
        constructor(pos: Vector2, angle?: number, emitSize?: number | Vector2, emitTime?: number, emitRate?: number, emitConeAngle?: number, tileInfo?: TileInfo, colorStartA?: Color, colorStartB?: Color, colorEndA?: Color, colorEndB?: Color, particleTime?: number, sizeStart?: number, sizeEnd?: number, speed?: number, angleSpeed?: number, damping?: number, angleDamping?: number, gravityScale?: number, particleConeAngle?: number, fadeRate?: number, randomness?: number, collideLevel?: boolean, additive?: boolean, randomColorLinear?: boolean, renderOrder?: number, localSpace?: boolean);
        /** @property {boolean} - Should particles be emitted in a circle */
        emitCircle: boolean;
        /** @property {Vector2} - World space size of the emitter, x is the diameter when emitCircle is set */
        emitSize: Vector2;
        /** @property {number} - How long to emit for in seconds, 0 is forever; raised while its particles are still
         *  alive, it emits again for the added time */
        emitTime: number;
        /** @property {number} - How many particles per second to spawn, does not emit if 0 */
        emitRate: number;
        /** @property {number} - Half angle of the cone around the emitter's angle that particles move along, PI is every direction */
        emitConeAngle: number;
        /** @property {Color} - Color at start of life 1, randomized between start colors */
        colorStartA: Color;
        /** @property {Color} - Color at start of life 2, randomized between start colors */
        colorStartB: Color;
        /** @property {Color} - Color at end of life 1, randomized between end colors */
        colorEndA: Color;
        /** @property {Color} - Color at end of life 2, randomized between end colors */
        colorEndB: Color;
        /** @property {boolean} - Should color be randomized linearly or across each component */
        randomColorLinear: boolean;
        /** @property {number} - How long particles live */
        particleTime: number;
        /** @property {number} - How big are particles at start */
        sizeStart: number;
        /** @property {number} - How big are particles at end */
        sizeEnd: number;
        /** @property {number} - Particle speed when spawned, in world units per frame (at 60fps) */
        speed: number;
        /** @property {number} - Particle angular speed when spawned, in radians per frame (at 60fps) */
        angleSpeed: number;
        /** @property {number} - Half angle each side of the emitter's angle for a particle's start angle, PI is any angle */
        particleConeAngle: number;
        /** @property {number} - Fraction of life spent fading, split half at start and half at end (e.g. .2 = 10% fade-in + 10% fade-out) */
        fadeRate: number;
        /** @property {number} - Apply extra randomness percent */
        randomness: number;
        /** @property {boolean} - Should particles use additive blend */
        additive: boolean;
        /** @property {boolean} - Should it be in local space of emitter */
        localSpace: boolean;
        /** @property {number} - If non zero the particle is drawn as a trail, stretched in the direction of velocity */
        trailScale: number;
        /** @property {number} - Grows the whole effect as each particle is born: the spawn area, the particles' sizes,
         *  speed and fall, so it looks the same only bigger; 1 is as made, and a particle keeps the scale it was born
         *  with, so a change never moves the ones already out */
        scale: number;
        /** @property {number} - The effect's own fall, added to each particle's velocity y every frame, on top of the
         *  world's gravity times gravityScale; an effect that sets its own looks the same in any game */
        gravity: number;
        /** @property {ParticleCallback|undefined} - Callback when particle is created
         *  @type {ParticleCallback|undefined} */
        particleCreateCallback: ParticleCallback | undefined;
        /** @property {ParticleCallback|undefined} - Callback when particle is destroyed
         *  @type {ParticleCallback|undefined} */
        particleDestroyCallback: ParticleCallback | undefined;
        /** @property {ParticleCollideCallback|undefined} - Callback when particle collides
         *  @type {ParticleCollideCallback|undefined} */
        particleCollideCallback: ParticleCollideCallback | undefined;
        /** @property {ParticleCallback|undefined} - Callback each time a particle updates, after it moves
         *  @type {ParticleCallback|undefined} */
        particleUpdateCallback: ParticleCallback | undefined;
        /** @property {(function(ParticleEmitter): void)|undefined} - Called once with the emitter when it finishes:
         *  done emitting and its last particle gone, or destroyed with none left; not when destroyed immediately,
         *  as engineObjectsDestroy does, which takes its particles with no particleDestroyCallback either
         *  @type {(function(ParticleEmitter): void)|undefined} */
        finishCallback: ((arg0: ParticleEmitter) => void) | undefined;
        /** @property {number} - Percentage of velocity to pass to particles (0-1), the emitter's move since its last
         *  update; a move past twice objectMaxSpeed and four times the one before is a teleport, passing none, so a fast
         *  emitter's first move after standing still, or after a teleport, passes none either */
        velocityInheritance: number;
        /** @property {number} - Particles owed to the emit rate, starts at one so the first comes out at once */
        emitTimeBuffer: number;
        /** @property {number} - Seconds of its emit time it has emitted for, counted by its updates
         *  @type {number} */
        emitElapsed: number;
        /** @property {Array<Particle>} - Array of particles for this emitter
         *  @type {Array<Particle>} */
        particles: Array<Particle>;
        /** @type {Vector2|undefined} */
        previousPos: Vector2 | undefined;
        previousAngle: number;
        emitFrom: Vector2;
        emitBehind: number;
        previousMove: number;
        /** Spawn one particle
         *  @return {Particle} */
        emitParticle(): Particle;
        /** is emitter actively spawning
         *  @return {boolean} */
        isActive(): boolean;
    }
    /**
     * Particle Object - Created automatically by Particle Emitters
     * @memberof Particles
     */
    export class Particle {
        /**
         * Create a particle with the passed in settings
         * Typically this is created automatically by a ParticleEmitter
         * @param {ParticleEmitter} emitter - The emitter that created this particle
         * @param {Vector2} pos             - World or local space position
         * @param {number}  angle           - Angle of the particle
         * @param {Color}   colorStart      - Color at start of life
         * @param {Color}   colorEnd        - Color at end of life
         * @param {number}  lifeTime        - How long to live for
         * @param {number}  sizeStart       - Size at start of life
         * @param {number}  sizeEnd         - Size at end of life
         * @param {Vector2} [velocity]      - Velocity of the particle
         * @param {number}  [angleVelocity] - Angular speed of the particle
         */
        constructor(emitter: ParticleEmitter, pos: Vector2, angle: number, colorStart: Color, colorEnd: Color, lifeTime: number, sizeStart: number, sizeEnd: number, velocity?: Vector2, angleVelocity?: number);
        /** @property {ParticleEmitter} - The emitter this particle came from */
        emitter: ParticleEmitter;
        /** @property {number} - The emitter's scale when it was made, which grows its fall */
        scale: number;
        /** @property {Vector2} - Position, world space or local to the emitter when localSpace is set */
        pos: Vector2;
        /** @property {number} - Angle in radians */
        angle: number;
        /** @property {Vector2} - Current size, updated as it renders */
        size: Vector2;
        /** @property {Color} - Current color, updated as it renders */
        color: Color;
        /** @property {Color} - Color at start of life */
        colorStart: Color;
        /** @property {Color} - Color at end of life */
        colorEnd: Color;
        /** @property {number} - How long this particle lives for */
        lifeTime: number;
        /** @property {number} - Size at start of life */
        sizeStart: number;
        /** @property {number} - Size at end of life */
        sizeEnd: number;
        /** @property {Vector2} - Velocity in world units per frame (at 60fps) */
        velocity: Vector2;
        /** @property {number} - Angular speed in radians per frame (at 60fps) */
        angleVelocity: number;
        /** @property {number} - Engine time it was made at */
        spawnTime: number;
        /** @property {boolean} - If true the tile is flipped along the x axis */
        mirror: boolean;
        /** @property {EngineObject|undefined} - Tile layer it last landed on, undefined in the air
         *  @type {EngineObject|undefined} */
        groundObject: EngineObject | undefined;
        /** @property {boolean} - Has this particle been destroyed */
        destroyed: boolean;
        /** @property {TileInfo|undefined} - The emitter's tile, undefined for an untextured one
         *  @type {TileInfo|undefined} */
        tileInfo: TileInfo | undefined;
        /** Update the particle */
        update(): void;
        /** Destroy this particle, once: a second call does nothing
         */
        destroy(): void;
        /** Render the particle, automatically called each frame */
        render(): void;
    }
    /** List of all medals
     *  @type {Object<number, Medal>}
     *  @memberof Medals */
    export const medals: {
        [x: number]: Medal;
    };
    /** Set to stop medals from being unlockable (like if cheats are enabled)
     *  @type {boolean}
     *  @default
     *  @memberof Settings */
    export let medalsPreventUnlock: boolean;
    /** How long to show medals for in seconds
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let medalDisplayTime: number;
    /** How quickly to slide on/off medals in seconds
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let medalDisplaySlideTime: number;
    /** Size of medal display
     *  @type {Vector2}
     *  @default Vector2(640,80)
     *  @memberof Settings */
    export let medalDisplaySize: Vector2;
    /** Initialize medals with a save name used for storage
     *  - Call this after creating all medals
     *  - Loads which medals are unlocked from the save, and writes the catalog back
     *  - A medal a service like Newgrounds holds is left as it is, see Medal.isLocal
     *  - A medal unlocked before the first call stays unlocked and is saved by it
     *  @param {string} saveName - The localStorage key the medals are kept under, a different one from the game's own
     *  readSaveData and writeSaveData, or each would overwrite the other
     *  @memberof Medals */
    export function medalsInit(saveName: string): void;
    /**
     *  @callback MedalCallbackFunction - Function that processes a medal
     *  @param {Medal} medal
     *  @return {void}
     *  @memberof Medals
     */
    /** Calls a function for each medal
     *  @param {MedalCallbackFunction} callback
     *  @memberof Medals */
    export function medalsForEach(callback: MedalCallbackFunction): void;
    /** Reset all medals to locked and persist the cleared catalog
     *  - A medal a service like Newgrounds holds is left alone, the service has it
     *  @memberof Medals */
    export function medalsReset(): void;
    /** Set how long to show medals for in seconds
     *  @param {number} time
     *  @memberof Settings */
    export function setMedalDisplayTime(time: number): void;
    /** Set how quickly to slide on/off medals in seconds
     *  @param {number} time
     *  @memberof Settings */
    export function setMedalDisplaySlideTime(time: number): void;
    /** Set size of medal display
     *  @param {Vector2} size
     *  @memberof Settings */
    export function setMedalDisplaySize(size: Vector2): void;
    /** Set to stop medals from being unlockable
     *  @param {boolean} preventUnlock
     *  @memberof Settings */
    export function setMedalsPreventUnlock(preventUnlock: boolean): void;
    /**
     * Medal - Tracks an unlockable medal
     * @memberof Medals
     * @example
     * // create a medal
     * const medal_example = new Medal(0, 'Example Medal', 'More info about the medal goes here.', '🎖️');
     *
     * // initialize medals
     * medalsInit('Example Game');
     *
     * // unlock the medal
     * medal_example.unlock();
     */
    export class Medal {
        /** Create a medal and add it to the list of medals
         *  @param {number} id            - The unique identifier of the medal
         *  @param {string} name          - Name of the medal
         *  @param {string} [description] - Description of the medal
         *  @param {string} [icon]        - Icon for the medal
         *  @param {string} [src]         - Image location for the medal
         */
        constructor(id: number, name: string, description?: string, icon?: string, src?: string);
        /** @property {number} - The unique identifier of the medal */
        id: number;
        /** @property {string} - Name of the medal */
        name: string;
        /** @property {string} - Description of the medal */
        description: string;
        /** @property {string} - Icon for the medal */
        icon: string;
        /** @property {boolean} - Is the medal unlocked? */
        unlocked: boolean;
        /** @property {HTMLImageElement|undefined} - Source image for the medal icon, if any
         *  @type {HTMLImageElement|undefined} */
        image: HTMLImageElement | undefined;
        /** Unlocks a medal if not already unlocked
         *  - The promise is optional, for when a game wants to know the outcome
         *  @return {Promise<boolean>} - Whether the medal is unlocked, right away unless a service like Newgrounds has to confirm */
        unlock(): Promise<boolean>;
        /** Whether the local save holds this medal, it is neither loaded nor written while a service like Newgrounds holds it
         *  @return {boolean} */
        isLocal(): boolean;
        /** Render a medal
         *  @param {number} [hidePercent] - How much to slide the medal off screen
         */
        render(hidePercent?: number): void;
        /** Render the icon for a medal
         *  @param {Vector2} pos - Screen space position
         *  @param {number} size - Screen space size
         */
        renderIcon(pos: Vector2, size: number): void;
    }
    /**
     * LittleJS Newgrounds Plugin
     * - NewgroundsMedal extends Medal with Newgrounds API functionality
     * - When logged in, Newgrounds holds the player's NewgroundsMedals: they unlock once the server confirms and the local save leaves them alone
     * - A plain Medal is never touched, so a game can use the plugin for scoreboards alone
     * - Without a session the medal and scoreboard lists still come in, so the medals get their names and icons; unlocking on the server and posting scores need a logged in player
     * - Create the medals as NewgroundsMedals with their ids on Newgrounds, then new NewgroundsPlugin(app_id, cipher); medalsInit is still needed, before or after
     * - Encrypts medal unlocks and posted scores, the calls Newgrounds secures, with the browser's own WebCrypto when the app has a cipher, no library needed
     * - Logs a view when it starts, and provides functions to unlock medals and to post and read scoreboards
     * - Tells the Newgrounds page around the game when a medal unlocks or a score posts, as the official client does
     * - Checks the session every minute when logged in, which keeps it alive, and plays as not logged in once it is lost
     * - Where the browser has AbortSignal.timeout, a request that takes longer than 15 seconds fails like one that could not reach the server
     * - Every call is a fetch, so the functions return promises; await newgrounds.ready for the medals and scoreboards
     * @namespace Newgrounds
     */
    /** Global Newgrounds object
     *  @type {NewgroundsPlugin}
     *  @memberof Newgrounds */
    export let newgrounds: NewgroundsPlugin;
    /**
     * Newgrounds API object
     * @memberof Newgrounds
     */
    export class NewgroundsPlugin {
        /** Create the global newgrounds object
         *  - Logs a view right away, for a guest and a logged in player alike, so a game does not have to
         *  - Create the medals first: they take their name and icon from the server once it answers, and when logged in they are locked here until it does,
         *    so unlock one after await newgrounds.ready, or a medal the player already has pops up again
         *  - Call medalsInit too, before or after: an unlock asserts without it, and it keeps the medals while not logged in
         *  @param {string} app_id   - The Newgrounds App ID
         *  @param {string} [cipher] - The encryption key from the app's settings, AES-128 as Base64; medal unlocks and posted
         *    scores are encrypted with the browser's WebCrypto, which needs a secure page, https or localhost
         *  @example
         *  // create the newgrounds object, replace the app id with your own
         *  const app_id = 'your_app_id_here';
         *  new NewgroundsPlugin(app_id);
         */
        constructor(app_id: string, cipher?: string);
        /** @property {string} - The Newgrounds App ID */
        app_id: string;
        /** @property {string|undefined} - AES-128/Base64 encryption key, if any
         *  @type {string|undefined} */
        cipher: string | undefined;
        /** @type {CryptoKey|undefined} */
        cryptoKey: CryptoKey | undefined;
        /** @property {string} - Hostname sent with the view the plugin logs when it starts */
        host: string;
        /** @property {Array<Object>} - Medals fetched from Newgrounds, empty until ready, with the unlocks only when logged in
         *  @type {Array<Object>} */
        medals: Array<any>;
        /** @property {Array<Object>} - Scoreboards fetched from Newgrounds, empty until ready
         *  @type {Array<Object>} */
        scoreboards: Array<any>;
        /** @type {Map<number, 'failed'|'notSave'>} */
        loadFailures: Map<number, 'failed' | 'notSave'>;
        /** @type {Map<number, Promise<void>>} */
        slotChains: Map<number, Promise<void>>;
        /** @property {{id: number, name: string, url: string, supporter: boolean}|null} - The logged in player once ready, null when not logged in
         *  @type {{id: number, name: string, url: string, supporter: boolean}|null} */
        user: {
            id: number;
            name: string;
            url: string;
            supporter: boolean;
        } | null;
        /** @property {Map<NewgroundsMedal, Promise<boolean>>} - Medals whose unlock is in flight or waiting to be resent, with their request's promise; one the server refused leaves it
         *  @type {Map<NewgroundsMedal, Promise<boolean>>} */
        pendingUnlocks: Map<NewgroundsMedal, Promise<boolean>>;
        /** @property {string|null} - Newgrounds session id from the URL, null when not logged in or once the session is lost
         *  @type {string|null} */
        session_id: string | null;
        /** @property {Promise<NewgroundsPlugin>} - Resolves once the session is checked and the lists are in, empty if the server could not be reached */
        ready: Promise<this>;
        /** Log the view, check the session, fetch the medals and scoreboards, then keep the session alive; the constructor runs it once
         *  @private */
        private init;
        /** Play as not logged in from now on: the NewgroundsMedals come back from the local save, keeping the unlocks the
         *  server confirmed meanwhile, and the unlocks still pending unlock locally; a refused one only if it is earned again
         *  - internal, the medals call it too when the server says the session is gone
         *  @ignore */
        dropSession(): void;
        /** Send the unlocks whose request did not reach the server again, which the session check does every minute
         *  - A request still out is left to answer, and while unlocks are prevented they wait */
        resendUnlocks(): void;
        /** Send a request to unlock a medal by id, the local medal is not changed; NewgroundsMedal.unlock sends this and waits for the answer
         *  @param {number} id - The medal id
         *  @return {Promise<Object>} - The response JSON object, undefined when the call failed */
        unlockMedal(id: number): Promise<any>;
        /** Send message to post score
         *  @param {number} id    - The scoreboard id
         *  @param {number} value - The score value, rounded to a whole number as Wavedash's is
         *  @return {Promise<Object>} - The response JSON object, undefined when the call failed; result.data.success says whether
         *    it posted, which needs a logged in player; an answer that the session is gone makes the game play as not logged
         *    in, and one that timed out may still have posted */
        postScore(id: number, value: number): Promise<any>;
        /** Get scores from a scoreboard
         *  @param {number} id        - The scoreboard id
         *  @param {string|number} [user] - A user's id or name, to load only their scores
         *  @param {boolean} [social] - If true, only the scores of the user and their friends, the logged in player when user is left out
         *  @param {number} [skip]    - Number of scores to skip over
         *  @param {number} [limit]   - Number of scores to include in the list
         *  @param {'D'|'W'|'M'|'Y'|'A'} [period]  - 'D' today, which the server assumes when left out, 'W' this week, 'M' this month, 'Y' this year or 'A' all time
         *  @return {Promise<Object>} - The response JSON object, undefined when the call failed; the scores are in
         *    result.data.scores, each with user.name, value and formatted_value; without a user or social it is the whole board
         */
        getScores(id: number, user?: string | number, social?: boolean, skip?: number, limit?: number, period?: "A" | "D" | "W" | "M" | "Y"): Promise<any>;
        /** Save a value to one of the player's cloud save slots, which needs a logged in player
         *  - Any value JSON can hold; the slots are numbered from 1, as many as the app's Newgrounds settings give it
         *  @param {number} slot - The slot number
         *  @param {*} data - The value to save
         *  @return {Promise<boolean>} - Whether it saved, false when not logged in
         *  @example
         *  newgrounds.cloudSave(1, {level, coins}); */
        cloudSave(slot: number, data: any): Promise<boolean>;
        /** Run a slot's save or load after the last one of that slot is done, so a save then a load reads what was
         *  saved, and two saves land in the order they were made, as Newgrounds answers each call in its own time; one
         *  that takes longer than the request timeout lets the next go, a stalled request where the browser has no
         *  AbortSignal.timeout too, so a save that timed out may still land after a later one
         *  @template T
         *  @param {number} slot
         *  @param {function(): Promise<T>} task
         *  @param {number} [bound] - How long it may take once sent before the next goes, in ms: a load makes two
         *  requests, so it waits twice the request timeout
         *  @return {Promise<T>}
         *  @ignore */
        slotInOrder<T>(slot: number, task: () => Promise<T>, bound?: number): Promise<T>;
        /** Load the value a cloud save slot holds: null when Newgrounds says it holds none, undefined when it could not be
         *  loaded or the player is not logged in, said in the console when logged in
         *  - Do not save over a slot that loaded as undefined, it may hold the player's save; loadFailure(slot) says why
         *    it did: 'notSave' for a file there that is not a save, where a game may offer to start over, 'failed' otherwise
         *  - A saved null loads as null, as an empty slot does
         *  @param {number} slot - The slot number
         *  @return {Promise<*>} - The value saved, null for none, undefined for a load that failed
         *  @example
         *  const save = await newgrounds.cloudLoad(1); */
        cloudLoad(slot: number): Promise<any>;
        /** Why a slot's last cloudLoad gave undefined: 'notSave' when the slot holds a file that is not a save, where a
         *  game may offer to start over, 'failed' when it could not be loaded, as when not logged in, where a game must
         *  not save over it; undefined when it loaded a save or found the slot empty, or was not loaded
         *  @param {number} slot - The slot number
         *  @return {'failed'|'notSave'|undefined} */
        loadFailure(slot: number): 'failed' | 'notSave' | undefined;
        /** A slot's load, its value and why it failed, if it did
         *  @param {number} slot
         *  @return {Promise<{value: *, failure: 'failed'|'notSave'|undefined}>}
         *  @ignore */
        loadSlot(slot: number): Promise<{
            value: any;
            failure: 'failed' | 'notSave' | undefined;
        }>;
        /** Count an event of the game's own on its Newgrounds stats page, like a level finished or a button pressed
         *  @param {string} name - The event's name
         *  @return {Promise<Object>} - The response JSON object, undefined when the call failed */
        logEvent(name: string): Promise<any>;
        /** Encrypt text the way the Newgrounds gateway expects, AES-128 CBC with a random iv in front, as Base64
         *  @param {string} text
         *  @return {Promise<string>} */
        encrypt(text: string): Promise<string>;
        /** Send a message to call a component of the Newgrounds API
         *  @param {string}  component    - Name of the component
         *  @param {Object}  [parameters] - Parameters to use for call
         *  @param {string|null} [session_id] - The session to send, the player's by default
         *  @return {Promise<Object>}     - The response JSON object, undefined when the call failed or took over 15 seconds;
         *    a component's own success and error are in result.data, and a cipher that is not a key gives error 201
         */
        call(component: string, parameters?: any, session_id?: string | null): Promise<any>;
    }
    /**
     * NewgroundsMedal: its id is the medal's id on the Newgrounds API Tools page; when logged in it only unlocks once the server confirms
     * @extends Medal
     * @memberof Newgrounds
     */
    export class NewgroundsMedal extends Medal {
        /** @property {number|undefined} - Difficulty from the server once ready, 1 easy to 5 brutal
         *  @type {number|undefined} */
        difficulty: number | undefined;
        /** @property {number|undefined} - Point value from the server once ready
         *  @type {number|undefined} */
        value: number | undefined;
    }
    /**
     * LittleJS Wavedash Plugin
     * - The Wavedash twin of the Newgrounds plugin: achievements and cloud saves the same shape, so a game can switch
     *   those, leaderboards with their own arguments and results, and stats and presence of Wavedash's own
     * - Wavedash serves the game's page and puts its SDK in window.Wavedash before the game runs, so nothing is bundled;
     *   off Wavedash (local, itch, GitHub Pages) there is none, and every call does nothing
     * - Make the plugin when the game can draw, at the end of gameInit: Wavedash.init is called then, and until it is
     *   Wavedash keeps its loading screen over the game
     * - WavedashMedal is a Medal with the identifier of its Wavedash achievement; on Wavedash an unlock is sent as that
     *   achievement and Wavedash shows its own toast in place of the engine's popup, off it the medal unlocks as any does
     * - Wavedash refuses an achievement until it has loaded the player's, a moment after launch, so refused and earlier
     *   unlocks are sent again every two seconds until it takes them; medals unlocked before, in the save, are sent too
     * - Leaderboards are made from code: give the plugin a table of them, each with how it sorts and shows its scores,
     *   and they are made at once, so each one exists from the first launch
     * - The SDK checks its arguments' types and throws on a wrong one, so every call passes real booleans and whole
     *   numbers and is caught; a game built with its own minifier keeps the SDK's names, see REFERENCE
     * @namespace Wavedash
     */
    /** Global Wavedash plugin object
     *  @type {WavedashPlugin}
     *  @memberof Wavedash */
    export let wavedash: WavedashPlugin;
    /**
     * Wavedash plugin: starts the Wavedash SDK, sends achievements and posts and reads leaderboards
     * @memberof Wavedash
     * @example
     * // at the end of gameInit, with the leaderboards the game posts to
     * new WavedashPlugin({LEVEL_1: {lowerWins: true, display: 'milliseconds'}, HIGH_SCORE: {}});
     * wavedash.postScore('LEVEL_1', timeMs);
     */
    export class WavedashPlugin {
        /** Start the Wavedash SDK when the game is on Wavedash, and make its leaderboards
         *  @param {Object<string, {lowerWins?: boolean, display?: 'number'|'seconds'|'milliseconds'|'ticks'}>} [leaderboards] - The game's leaderboards by
         *    name: lowerWins for times and golf, where a lower score is better, higher wins when left out; display how
         *    Wavedash shows a score, 'number', 'seconds', 'milliseconds' or 'ticks' (60 a second), 'number' when left out
         */
        constructor(leaderboards?: {
            [x: string]: {
                lowerWins?: boolean;
                display?: "number" | "seconds" | "milliseconds" | "ticks";
            };
        });
        /** @property {Object<string, Promise<string|undefined>>} - Each leaderboard's id by its name, once Wavedash
         *  has made or found it, undefined when it could not
         *  @type {Object<string, Promise<string|undefined>>} */
        leaderboards: {
            [x: string]: Promise<string | undefined>;
        };
        /** @type {Object<string, {lowerWins?: boolean, display?: 'number'|'seconds'|'milliseconds'|'ticks'}>} */
        leaderboardSettings: {
            [x: string]: {
                lowerWins?: boolean;
                display?: 'number' | 'seconds' | 'milliseconds' | 'ticks';
            };
        };
        /** @type {Set<string>} */
        achievementsSent: Set<string>;
        /** @type {Object<string, number>} */
        achievementTries: {
            [x: string]: number;
        };
        /** @type {number|undefined} */
        achievementRetry: number | undefined;
        /** @type {Promise<boolean>|undefined} */
        stats: Promise<boolean> | undefined;
        /** @type {Map<string, Promise<*>>} */
        slotQueues: Map<string, Promise<any>>;
        /** @type {Map<string, Set<Promise<*>>>} */
        slotCalls: Map<string, Set<Promise<any>>>;
        /** @type {Map<string, 'failed'|'notSave'>} */
        loadFailures: Map<string, 'failed' | 'notSave'>;
        /** Whether the game is on Wavedash, its SDK on the page
         *  @return {boolean} */
        isActive(): boolean;
        /** Call the SDK, undefined off Wavedash; a call that throws, as on an argument of the wrong type, says so in
         *  the console and gives undefined
         *  @param {string} name - The SDK function
         *  @param {...*} args
         *  @return {*}
         *  @ignore */
        call(name: string, ...args: any[]): any;
        /** A leaderboard's id by its name, made on Wavedash the first time it is asked for, with the settings it was given
         *  @param {string} name
         *  @return {Promise<string|undefined>}
         *  @ignore */
        leaderboard(name: string): Promise<string | undefined>;
        /** Post a score to a leaderboard, Wavedash keeping the player's best; off Wavedash it does nothing
         *  - A leaderboard not in the table given to the plugin is made the first time, higher wins and shown as a number
         *  @param {string} name - The leaderboard's name
         *  @param {number} score - A whole number, milliseconds for a time
         *  @return {Promise<boolean>} - Whether it was posted */
        postScore(name: string, score: number): Promise<boolean>;
        /** Read a leaderboard's entries, undefined off Wavedash or when it could not be read
         *  @param {string} name - The leaderboard's name
         *  @param {number} [offset] - How many entries to skip over
         *  @param {number} [limit] - How many entries to read
         *  @param {boolean} [friendsOnly] - Only the player and their friends
         *  @return {Promise<Array<Object>|undefined>} - The entries, as Wavedash gives them */
        getScores(name: string, offset?: number, limit?: number, friendsOnly?: boolean): Promise<Array<any> | undefined>;
        /** Save a value to one of the player's cloud save slots, kept by Wavedash across devices; off Wavedash it does
         *  nothing
         *  - Any value JSON can hold, stored as the file saves/slot#.json
         *  - Wavedash takes at most 30 saves a minute and 300 an hour from a player, so save at checkpoints, the end of a
         *    level or when asked, not every frame; one over the limit is refused, said in the console
         *  @param {number} slot - The slot number, any whole number the game picks
         *  @param {*} data - The value to save
         *  @return {Promise<boolean>} - Whether it saved
         *  @example
         *  wavedash.cloudSave(1, {level, coins}); */
        cloudSave(slot: number, data: any): Promise<boolean>;
        /** Load the value a cloud save slot holds: null when Wavedash says it holds none, undefined when it could not be
         *  loaded or off Wavedash, said in the console on Wavedash
         *  - Do not save over a slot that loaded as undefined, it may hold the player's save; loadFailure(slot) says why
         *    it did: 'notSave' for a file there that is not a save, where a game may offer to start over, 'failed' otherwise
         *  - A saved null loads as null, as an empty slot does
         *  @param {number} slot - The slot number
         *  @return {Promise<*>} - The value saved, null for none, undefined for a load that failed
         *  @example
         *  const save = await wavedash.cloudLoad(1); */
        cloudLoad(slot: number): Promise<any>;
        /** Why a slot's last cloudLoad gave undefined: 'notSave' when the slot holds a file that is not a save, where a
         *  game may offer to start over, 'failed' when it could not be loaded, as off Wavedash or on a timeout, where a
         *  game must not save over it; undefined when it loaded a save or found the slot empty, or was not loaded
         *  @param {number} slot - The slot number
         *  @return {'failed'|'notSave'|undefined} */
        loadFailure(slot: number): 'failed' | 'notSave' | undefined;
        /** A slot's load, its value and why it failed, if it did
         *  @param {number} slot
         *  @param {function(*): *} track
         *  @return {Promise<{value: *, failure: 'failed'|'notSave'|undefined}>}
         *  @ignore */
        loadSlot(slot: number, track: (arg0: any) => any): Promise<{
            value: any;
            failure: 'failed' | 'notSave' | undefined;
        }>;
        /** Run a slot's save or load after the one before it, as they share the slot's local file; other slots go on
         *  at once, and one that fails does not hold up the next
         *  - A call that timed out may still change the file when Wavedash gets to it, so the next waits for it to be
         *    answered too, and gives up with failed when it is not, leaving the file alone
         *  @param {number} slot
         *  @param {*} failed - What the task gives when it can not run
         *  @param {function(function(*): *): Promise<*>} task - Given track, which keeps a call's answer until it is in
         *  @return {Promise<*>}
         *  @ignore */
        slotQueue(slot: number, failed: any, task: (arg0: (arg0: any) => any) => Promise<any>): Promise<any>;
        /** Set one of the player's stats, as made for the game in the Wavedash developer portal, which can unlock an
         *  achievement set to follow it; Wavedash keeps it about a second later, or at once with storeNow; off Wavedash it
         *  does nothing
         *  @param {string} name - The stat's identifier
         *  @param {number} value
         *  @param {boolean} [storeNow] - Keep it now, as at the end of a game, not a second later
         *  @return {Promise<boolean>} - Whether Wavedash took it */
        setStat(name: string, value: number, storeNow?: boolean): Promise<boolean>;
        /** Read one of the player's stats, 0 for one never set or off Wavedash
         *  @param {string} name - The stat's identifier
         *  @return {Promise<number>} */
        getStat(name: string): Promise<number>;
        /** The player's stats loaded from Wavedash, which they must be before they are read or set, asked for the first
         *  time a stat is
         *  @return {Promise<boolean>} - Whether they loaded
         *  @ignore */
        statsLoaded(): Promise<boolean>;
        /** Set what the player is doing, kept with their presence on Wavedash; off Wavedash it does nothing
         *  @param {string} [status] - One line of what they are doing, like 'In a race'
         *  @param {string} [details] - More about it, like 'Lap 2 of 3'; both left out clears it
         *  @return {Promise<boolean>} - Whether it was set */
        setPresence(status?: string, details?: string): Promise<boolean>;
        /** Send every unlocked WavedashMedal's achievement Wavedash has not taken yet, again every two seconds while it
         *  refuses some, as it does until it has loaded the player's achievements; one refused for about a minute is
         *  taken as an identifier Wavedash does not have, said once in the console, and not sent again this visit; only
         *  the retries count, so many unlocked at once do not use them up
         *  @param {boolean} [retry] - Sent by the retry timer
         *  @ignore */
        sendAchievements(retry?: boolean): void;
    }
    /**
     * WavedashMedal: a medal that is also a Wavedash achievement, unlocked on Wavedash by its identifier
     * @extends Medal
     * @memberof Wavedash
     * @example
     * const medal_finish = new WavedashMedal(0, 'ACH_01_FINISH', 'Finish', 'Finish a level');
     * medal_finish.unlock(); // Wavedash's toast on Wavedash, the engine's popup anywhere else
     */
    export class WavedashMedal extends Medal {
        /** Create a WavedashMedal and add it to the list of medals
         *  @param {number} id            - The unique identifier of the medal, as for any Medal
         *  @param {string} achievement   - The identifier of its Wavedash achievement, as made with the Wavedash CLI
         *  @param {string} name          - Name of the medal
         *  @param {string} [description] - Description of the medal
         *  @param {string} [icon]        - Icon for the medal
         *  @param {string} [src]         - Image location for the medal
         */
        constructor(id: number, achievement: string, name: string, description?: string, icon?: string, src?: string);
        /** @property {string} - The identifier of its Wavedash achievement */
        achievement: string;
    }
    /**
     * LittleJS Post Processing Plugin
     * - Supports shadertoy style post processing shaders
     * - call new PostProcessPlugin() to setup post processing
     * - can be enabled to pass other canvases through a final shader
     * - iResolution is the canvas backing store, so it grows with canvasPixelRatio
     *   like shadertoy does. Effects that use it only for uv (p/iResolution.xy) are
     *   unaffected, but ones that set a feature size from it, like scan lines, get
     *   finer as the ratio rises. Divide by getCanvasPixelRatio() to pin them.
     * @namespace PostProcess
     */
    /** Global Post Process plugin object
     *  @type {PostProcessPlugin}
     *  @memberof PostProcess */
    export let postProcess: PostProcessPlugin;
    /**
     * Post Process Plugin - Applies a full screen shader to the rendered output
     * - Create it after any plugin that draws, since plugins render in the order they are made
     *   and this one shades what is on the canvas when its turn comes
     * - It runs after gameRenderPost, so a HUD drawn there with WebGL is shaded (and bloomed) too;
     *   draw the HUD with useWebGL=false (the main canvas) or from a plugin created after this one
     * @memberof PostProcess
     */
    export class PostProcessPlugin {
        /** Create global post processing shader
        *  @param {string} [shaderCode] - Shadertoy style mainImage code, or an effect alone like postProcessVignette(),
        *                                 which postProcessEffects joins; a pass-through when left out
        *  @param {boolean} [includeMainCanvas] - combine mainCanvas onto glCanvas
        *  @param {boolean} [feedbackTexture] - also pass the shader's own output from the previous frame as iChannel1,
        *                                       for trails and echoes; iChannel0 is still the frame just drawn
        *  @example
        *  // create the post process plugin object
        *  new PostProcessPlugin(shaderCode);
        */
        constructor(shaderCode?: string, includeMainCanvas?: boolean, feedbackTexture?: boolean);
        /** @property {boolean} - Combine mainCanvas onto glCanvas, may be changed while it runs */
        includeMainCanvas: boolean;
        /** @property {boolean} - Pass the shader's own output from the previous frame as iChannel1, may be turned on
         *  while it runs, the feedback texture made then */
        feedback: boolean;
        /** @property {string} - The shadertoy style mainImage code it shades with, see setShaderCode */
        shaderCode: string;
        /** @property {boolean} - Is the pass on? Off, the frame shows as the engine drew it, the shader is kept,
         *  and the feedback texture holds the last frame drawn with it on */
        enabled: boolean;
        /** @property {boolean} - Read the frame with hard edged sampling, so an effect that samples between pixels,
         *  a blur, glow, the CRT curve or chromatic aberration, steps from pixel to pixel as pixel art does; off, the
         *  default, it reads smoothly between them, whatever tilesPixelated is; a frame read at its own pixels, as a
         *  pass-through or a vignette does, looks the same either way */
        pixelated: boolean;
        /** @property {Object<string, PostProcessValue>} - The game's own values for the shader, a uniform each
         *  by its name, a number a float and a list of 2 to 4 numbers a vector, as a Color is its four channels, a
         *  vector its axes and a typed array its numbers, the forms Shader.setUniform takes, set every frame as they
         *  are; an effect setting can be one of these names, so it changes every frame without making the shader
         *  again, all but glow's size, which sets how many samples it takes; adding or removing a name makes the
         *  shader again, and the shader is first made at the first render, so values set right after the plugin are
         *  in it; a name is a GLSL name not starting with an underscore, which the effects keep for their own, nor i
         *  and a capital or gl_, and not c, uv or p, the names mainImage works on
         *  @type {Object<string, PostProcessValue>} */
        values: {
            [x: string]: PostProcessValue;
        };
        valueNames: string;
        /** @property {WebGLProgram|undefined} - Shader for post processing
         *  @type {WebGLProgram|undefined} */
        shader: WebGLProgram | undefined;
        /** @property {WebGLTexture|undefined} - Texture for post processing
         *  @type {WebGLTexture|undefined} */
        texture: WebGLTexture | undefined;
        /** @property {WebGLTexture|undefined} - The previous frame's output, iChannel1, when feedbackTexture is set
         *  @type {WebGLTexture|undefined} */
        feedbackTexture: WebGLTexture | undefined;
        /** @property {WebGLVertexArrayObject|undefined} - Vertex array object
         *  @type {WebGLVertexArrayObject|undefined} */
        vao: WebGLVertexArrayObject | undefined;
        /** Shade with new code from the next frame on, to switch effects while the game runs; the shader is made again
         *  @param {string} [shaderCode] - Shadertoy style mainImage code, postProcessEffects builds it, or an effect
         *  alone; none passes the frame through */
        setShaderCode(shaderCode?: string): void;
    }
    /**
     * Set up post processing with a bloom effect, so bright colors and lights glow
     * @param {number|string} [threshold] - Brightness where the glow starts, 0 is everything and 1 is only pure white
     * @param {number|string} [strength] - How much glow to add
     * @param {number} [size] - How far the glow spreads in pixels
     * @param {boolean} [includeMainCanvas] - Glow the 2D canvas too, off by default so HUD text stays crisp
     *   (a HUD drawn with WebGL in gameRenderPost glows either way, draw it with useWebGL=false)
     * @return {PostProcessPlugin}
     * @memberof PostProcess
     * @example
     * postProcessBloom(); // in gameInit, after any Render3DPlugin
     */
    export function postProcessBloom(threshold?: string | number, strength?: string | number, size?: number, includeMainCanvas?: boolean): PostProcessPlugin;
    /**
     * Shader code for a bloom effect, the bright parts of the image blurred back over it
     * - Pass it to PostProcessPlugin, or edit the string to build an effect on top of it
     * @param {number|string} [threshold] - Brightness where the glow starts, 0 is everything and 1 is only pure white
     * @param {number|string} [strength] - How much glow to add
     * @param {number} [size] - How far the glow spreads in pixels, which also sets how many samples it takes, so a
     *   number and not a value's name
     * @return {string}
     * @memberof PostProcess
     */
    export function postProcessBloomShader(threshold?: string | number, strength?: string | number, size?: number): string;
    /**
     * Join effects into one post process shader, in the order given, for PostProcessPlugin or setShaderCode
     * - Each effect is a piece of shader code on c, the pixel's color, and uv, where it is on the screen from 0 to 1;
     *   your own code is a piece too, a line of GLSL or many, dropped in where you put it
     * - Put the ones that bend the picture or sample it first: postProcessCurve, postProcessChromatic, postProcessGlow
     * @param {...string} effects - The pieces, from the effect functions or your own code
     * @return {string} - Shadertoy style mainImage code
     * @example
     * new PostProcessPlugin(postProcessEffects(
     *     postProcessScanlines(.5), postProcessVignette(), 'c.rgb *= vec3(1, .9, .8);'));
     * @memberof PostProcess
     */
    export function postProcessEffects(...effects: string[]): string;
    /**
     * Bright parts glow, the bloom as an effect to join with others; postProcessBloom sets up bloom on its own
     * @param {number|string} [threshold] - Brightness where the glow starts, 0 is everything and 1 is only pure white
     * @param {number|string} [strength] - How much glow to add
     * @param {number} [size] - How far the glow spreads in pixels, which also sets how many samples it takes, so a
     *   number and not a value's name
     * @return {string}
     * @memberof PostProcess
     */
    export function postProcessGlow(threshold?: string | number, strength?: string | number, size?: number): string;
    /**
     * Scan lines across the screen, like an old TV
     * @param {number|string} [strength] - How dark the lines are, and how bright between them
     * @param {number|string} [spacing] - Pixels from one line to the next
     * @return {string}
     * @memberof PostProcess
     */
    export function postProcessScanlines(strength?: string | number, spacing?: string | number): string;
    /**
     * Static noise over the picture, changing every frame
     * @param {number|string} [strength] - How bright the static is
     * @param {number|string} [size] - Size of a speck in pixels
     * @return {string}
     * @memberof PostProcess
     */
    export function postProcessNoise(strength?: string | number, size?: string | number): string;
    /**
     * Darken toward the edges and corners
     * @param {number|string} [strength] - How dark the corners get, 1 is black
     * @param {number|string} [falloff] - How far in it reaches, low darkens most of the screen, high only the corners
     * @return {string}
     * @memberof PostProcess
     */
    export function postProcessVignette(strength?: string | number, falloff?: string | number): string;
    /**
     * Bend the picture like the bulged glass of an old TV, black past the corners; put it first
     * @param {number|string} [strength] - How much it bends
     * @return {string}
     * @memberof PostProcess
     */
    export function postProcessCurve(strength?: string | number): string;
    /**
     * The mouse bent as postProcessCurve bends the picture, for setMouseScreenTransform, so it points at what is drawn
     * under it at any screen size
     * - Only what is drawn into the curved picture lines up: the WebGL canvas, and the main canvas with
     *   includeMainCanvas on, which takes what is drawn on it by the time the post process runs; a UI on the main
     *   canvas, like UISystemPlugin's, needs includeMainCanvas and its plugin made before the PostProcessPlugin, since
     *   plugins render in the order they were made
     * @param {number} [strength] - The same strength given postProcessCurve
     * @return {MouseScreenTransform}
     * @example
     * new UISystemPlugin; // first, so its UI is drawn by the time the main canvas is curved
     * new PostProcessPlugin(postProcessEffects(postProcessCurve(.1)), true);
     * setMouseScreenTransform(postProcessCurveMouse(.1));
     * @memberof PostProcess
     */
    export function postProcessCurveMouse(strength?: number): MouseScreenTransform;
    /**
     * Split red and blue apart toward the edges, like a cheap lens; put it before what shades the picture
     * @param {number|string} [strength] - How far red and blue each move at the edge, as a part of the screen, so they
     *   end up twice this apart
     * @return {string}
     * @memberof PostProcess
     */
    export function postProcessChromatic(strength?: string | number): string;
    /**
     * Draw lines where the 3D depth jumps, around objects and along their creases; needs render3D.depthTexture on
     * @param {Color} [color] - The lines' color, its alpha how strong they are
     * @param {number|string} [thickness] - How wide the lines are in pixels
     * @param {number|string} [threshold] - How big a jump makes a line, as a part of the distance, lower draws more
     * @return {string}
     * @memberof PostProcess
     */
    export function postProcessOutline(color?: Color, thickness?: string | number, threshold?: string | number): string;
    /**
     * Keep a band across the screen sharp and blur the picture above and below it, as a tilt shift lens does, which
     * makes a scene look like a small model; it reads only the screen, so it works in 2D and 3D; put it first
     * @param {number|string} [focus] - Height of the middle of the sharp band, 0 the bottom of the screen and 1 the top
     * @param {number|string} [size] - Height of the sharp band, as a part of the screen
     * @param {number|string} [blur] - Widest blur in pixels, reached half the screen past the band, at most 32
     * @return {string}
     * @memberof PostProcess
     * @example
     * new PostProcessPlugin(postProcessEffects(postProcessTiltShift(.4, .2, 10), postProcessVignette(.5)));
     */
    export function postProcessTiltShift(focus?: string | number, size?: string | number, blur?: string | number): string;
    /**
     * Keep what is a distance from the camera sharp and blur what is nearer or farther, as a camera lens does; needs
     * render3D.depthTexture on, and blurs 3D only, 2D draws having no depth; put it first
     * - What is in focus stays sharp at its edges: a blur in front of or behind it leaves out what is in focus
     * @param {number|string} [focus] - Distance from the camera, along its view, that is sharpest, in world units
     * @param {number|string} [range] - How deep the sharp part is; the blur grows over as far again past it
     * @param {number|string} [blur] - Widest blur in pixels, at most 32
     * @return {string}
     * @memberof PostProcess
     * @example
     * render3D.depthTexture = true;
     * new PostProcessPlugin(postProcessEffects(postProcessDepthOfField(10, 4, 8)));
     */
    export function postProcessDepthOfField(focus?: string | number, range?: string | number, blur?: string | number): string;
    /**
     * The look of an old TV, as one effect to use alone or join with others: static noise, scan lines, a soft glow and
     * a vignette, and a bulged screen when curve is set; any setting at 0 leaves that part out
     * @param {Object} [settings]
     * @param {number|string} [settings.noise] - Static noise strength
     * @param {number|string} [settings.scanlines] - Scan line strength
     * @param {number|string} [settings.scanlineSpacing] - Pixels from one scan line to the next
     * @param {number|string} [settings.glow] - Soft glow strength
     * @param {number|string} [settings.vignette] - Vignette strength
     * @param {number|string} [settings.curve] - How much the screen bulges, 0 by default for flat
     * @return {string}
     * @example
     * new PostProcessPlugin(postProcessEffects(postProcessTV({scanlines: .4, curve: .1})));
     * @memberof PostProcess
     */
    export function postProcessTV({ noise, scanlines, scanlineSpacing, glow, vignette, curve }?: {
        noise?: string | number;
        scanlines?: string | number;
        scanlineSpacing?: string | number;
        glow?: string | number;
        vignette?: string | number;
        curve?: string | number;
    }): string;
    /**
     * LittleJS Light System Plugin
     * - Adds 2D dynamic lighting to the scene
     * - Lights are first-class EngineObjects (the Light class)
     * - Each Light draws a soft falloff blob of its color into a shared lightmap
     * - Lights accumulate ADDITIVELY in the lightmap (red + blue = magenta)
     * - The lightmap is then MULTIPLIED with the scene during composite, so unlit
     *   areas go to the ambient color and lit areas show the scene tinted by the
     *   accumulated light color
     * - Draw the world at full brightness — the lightmap does the darkening
     * - The pass runs after gameRenderPost, so a HUD drawn there with WebGL is
     *   darkened too; draw the HUD with useWebGL=false (the main canvas) or from
     *   a plugin created after this one
     * - Any EngineObject may override renderLight() to additively contribute to the
     *   lightmap (e.g. lava that lights the floor around it, weapon flashes, glowing crystals)
     * - Set obj.emissive to 1 to show an object at full brightness in its own colors, lit or not, or between 0 and 1 for
     *   partly: it draws its shape into the lightmap through renderEmissive(), which calls render() by default; exact for
     *   solid pixels, a partly transparent one is self lit by its alpha too, so it shows darker
     * - Set lightSystem.shadows for objects to block light: each frame every object draws black into a
     *   shadow map through renderShadow(), which calls render() by default; obj.castShadow = false keeps it
     *   out (a floor TileLayer, a background), a draw's alpha sets how much light it blocks, and
     *   setShadowTransparent lets its color tint the light
     * - Set light.glow for a soft hazy glow over a light, like a lamp at night; it is added over the lit scene after the
     *   lightmap, so it shows in the dark and sits in front of everything there
     * - A DirectionalLight is a sun: one per scene, it lights everything from one direction, foreground casters throw long
     *   shadows and objects with castBackgroundShadow are lit only at their edges facing it
     * - Must be constructed BEFORE PostProcessPlugin so post-process sees lit pixels
     * @namespace LightSystem
     */
    /** Global Light System plugin object
     *  @type {LightSystemPlugin}
     *  @memberof LightSystem */
    export let lightSystem: LightSystemPlugin;
    /**
     * LightSystemPlugin
     * - Owns the offscreen lightmap texture, falloff/composite shaders, and the
     *   per-frame render pass that multiplies the lightmap onto the WebGL scene
     * - The composite is MULTIPLICATIVE: unlit areas get the ambient color, lit
     *   areas show the scene tinted by the accumulated light color. So you should
     *   draw your world at full brightness — the lightmap handles the darkening.
     * @memberof LightSystem
     */
    export class LightSystemPlugin {
        /** Create the global light system plugin
         *  @param {Vector2} [textureSize]  - Size of the lightmap texture (defaults to following mainCanvasSize, which is css pixels, so the lightmap is not scaled by canvasPixelRatio; pass mainCanvasSize.scale(getCanvasPixelRatio()) for a full resolution lightmap)
         *  @param {Color}   [ambientColor] - Color applied to unlit areas of the scene (defaults to BLACK = pitch dark). Set a small RGB like rgb(0.1,0.1,0.15) for a faint "moonlight" baseline so unlit areas aren't fully black.
         *  @example
         *  // simplest usage
         *  new LightSystemPlugin();
         */
        constructor(textureSize?: Vector2, ambientColor?: Color);
        /** @property {boolean} - When false, the render pass is skipped entirely */
        enabled: boolean;
        shadersFailed: boolean;
        /** @property {Color} - Baseline color applied to unlit areas of the scene. Defaults to BLACK (pitch dark). Set to a small RGB for a faint ambient. The lightmap is cleared to this color each frame, then lights add on top, then the result multiplies the scene. */
        ambientColor: Color;
        /** @property {Vector2|undefined} - Size of the lightmap texture, follows mainCanvasSize (css pixels, so it is not scaled by canvasPixelRatio) unless a size was passed; undefined until the system starts when none was; a new size set later makes the lightmap again at it, and turns textureSizeAuto off so the canvas does not set it back
         *  @type {Vector2|undefined} */
        textureSize: Vector2 | undefined;
        /** @property {boolean} - True when no size was passed, so the lightmap follows mainCanvasSize; a textureSize
         *  set later turns it off, and setting it true again follows the canvas again */
        textureSizeAuto: boolean;
        /** @type {Vector2} */
        textureSizeAllocated: Vector2;
        /** @property {WebGLTexture|undefined} - The lightmap texture
         *  @type {WebGLTexture|undefined} */
        texture: WebGLTexture | undefined;
        /** @property {WebGLProgram|undefined} - Shader for drawing per-Light falloff blobs into the lightmap
         *  @type {WebGLProgram|undefined} */
        lightShader: WebGLProgram | undefined;
        /** @property {WebGLProgram|undefined} - Shader for compositing the lightmap over the main scene
         *  @type {WebGLProgram|undefined} */
        compositeShader: WebGLProgram | undefined;
        /** @property {WebGLVertexArrayObject|undefined} - Vertex array object for the light shader
         *  @type {WebGLVertexArrayObject|undefined} */
        lightVAO: WebGLVertexArrayObject | undefined;
        /** @property {WebGLVertexArrayObject|undefined} - Vertex array object for the composite shader
         *  @type {WebGLVertexArrayObject|undefined} */
        compositeVAO: WebGLVertexArrayObject | undefined;
        /** @property {boolean} - Cast shadows: every object draws black into a shadow map once a frame and each light's rays stop at them; off by default and free when off */
        shadows: boolean;
        /** @property {number} - Pixels across the square shadow map, made again when changed */
        shadowMapSize: number;
        /** @property {number} - How many times the larger side of the view the shadow map covers, so casters just off screen still cast in; raise it when lights reach further than a view past the screen */
        shadowMapScale: number;
        /** @property {number} - Pixels across each light's own shadow texture, made again when changed; larger is sharper,
         *  and a gap between casters narrower than about 4*radius/shadowTextureSize world units closes */
        shadowTextureSize: number;
        /** @property {number} - Stretch passes per shadow casting light, fewer is cheaper and shorter shadows */
        shadowPassCount: number;
        /** @property {number} - How much light bleeds into a caster's near side, 0 for hard edged casters, 1 for most;
         *  the bleed reaches further in under a bigger light, so a thin wall under a big one lets some through, lower it
         *  for those */
        shadowSoftness: number;
        /** @property {boolean} - True while the shadow pass runs, read only, so a render() can skip parts that should not cast */
        shadowPass: boolean;
        /** @property {boolean} - True while emissive objects draw into the lightmap, read only, see EngineObject.emissive */
        emissivePass: boolean;
        /** @property {WebGLTexture|undefined} - The shadow map, casters drawn black on white around the camera, read only
         *  @type {WebGLTexture|undefined} */
        shadowMap: WebGLTexture | undefined;
        /** @property {WebGLTexture|undefined} - The background map, objects with castBackgroundShadow drawn black on
         *  white, the shadow map's size and place, made by a directional light when something casts into it and kept while the light is, read only
         *  @type {WebGLTexture|undefined} */
        backgroundMap: WebGLTexture | undefined;
        /** @property {WebGLTexture|undefined} - One of the two textures each light's shadow is built in
         *  @type {WebGLTexture|undefined} */
        shadowTextureA: WebGLTexture | undefined;
        /** @property {WebGLTexture|undefined} - The other
         *  @type {WebGLTexture|undefined} */
        shadowTextureB: WebGLTexture | undefined;
        /** @property {WebGLProgram|undefined} - Copies the shadow map around a light into its texture
         *  @type {WebGLProgram|undefined} */
        shadowCopyShader: WebGLProgram | undefined;
        /** @property {WebGLProgram|undefined} - One stretch pass of a light's shadow texture
         *  @type {WebGLProgram|undefined} */
        shadowStretchShader: WebGLProgram | undefined;
        /** @property {WebGLVertexArrayObject|undefined} - Vertex array object for the copy shader
         *  @type {WebGLVertexArrayObject|undefined} */
        shadowCopyVAO: WebGLVertexArrayObject | undefined;
        /** @property {WebGLVertexArrayObject|undefined} - Vertex array object for the stretch shader
         *  @type {WebGLVertexArrayObject|undefined} */
        shadowStretchVAO: WebGLVertexArrayObject | undefined;
        /** @property {OffscreenCanvasRenderingContext2D|undefined} - Where Canvas2D draws go during the shadow and emissive passes, a 1x1 canvas, so text in a render() is not drawn twice
         *  @type {OffscreenCanvasRenderingContext2D|undefined} */
        shadowContext: OffscreenCanvasRenderingContext2D | undefined;
        /** @property {Vector2} - World position of the shadow map's bottom left corner, set each shadow pass */
        shadowMapOrigin: Vector2;
        /** @property {number} - World size the shadow map covers, set each shadow pass */
        shadowMapWorldSize: number;
        /** @property {DirectionalLight|undefined} - The scene's directional light, a sun, or undefined, read only
         *  @type {DirectionalLight|undefined} */
        directionalLight: DirectionalLight | undefined;
        /** @property {number} - Pixels across the square textures a directional light is built in, covering the
         *  shadow map's area; larger is sharper and slower; a power of two, as shadowMapSize, so their texels line up */
        directionalTextureSize: number;
        /** @property {WebGLTexture|undefined} - The directional light as built this frame, white where it reaches,
         *  over the shadow map's area, read only
         *  @type {WebGLTexture|undefined} */
        directionalTexture: WebGLTexture | undefined;
        /** @type {WebGLTexture|undefined} */
        directionalTextureA: WebGLTexture | undefined;
        /** @type {WebGLTexture|undefined} */
        directionalTextureB: WebGLTexture | undefined;
        directionalTextureSizeAllocated: number;
        backgroundCasters: boolean;
        /** @type {Object<string, WebGLProgram|WebGLVertexArrayObject>} */
        directionalPrograms: {
            [x: string]: WebGLProgram | WebGLVertexArrayObject;
        };
        shadowMapSizeAllocated: number;
        shadowTextureSizeAllocated: number;
        /** @property {boolean} - Shade objects by their normalMap: each frame every object draws into a normal buffer,
         *  its normal map turned with it or flat without one, and the lights shade by it with their height; off by
         *  default and free when off; it about doubles the scene's draw work, and since every surface is shaded, lights
         *  fall off faster than with it off; a textureSize given that is not the canvas's shape skews a turned
         *  sprite's normals a little */
        normalMaps: boolean;
        normalMapsWarned: boolean;
        normalTileWarned: boolean;
        normalMapsChecks: number;
        /** @property {boolean} - True while the normal pass runs, read only, so a render() can skip parts */
        normalPass: boolean;
        /** @property {WebGLTexture|undefined} - The normal buffer, the lightmap's size, each pixel's normal facing the
         *  screen as a color, made while normalMaps is on, read only
         *  @type {WebGLTexture|undefined} */
        normalTexture: WebGLTexture | undefined;
        /** @type {Vector2|undefined} */
        normalTextureSize: Vector2 | undefined;
        /** @type {Shader|undefined} */
        normalShader: Shader | undefined;
        /** Bring the sizes of the textures it makes down to what the device can make: shadowMapSize, shadowTextureSize,
         *  directionalTextureSize and textureSize; called before they are made, so a size too big falls back instead of
         *  failing */
        clampTextureSizes(): void;
        /** Draw a single Light's falloff blob into the currently bound lightmap.
         *  Called by Light.renderLight() during the plugin's render pass.
         *  @param {Light} light */
        drawLight(light: Light): void;
        /** Build a light's shadow texture from the shadow map: the map around the light, its casters stretched
         *  away from the light a little further each pass with light bled into their near sides. Leaves the
         *  result on texture unit 1 and the lightmap bound again. Called by drawLight.
         *  @param {Light} light */
        renderLightShadow(light: Light): void;
        /** In the shadow pass, let the draws that follow keep their color in the shadow map, so light passing
         *  through them is tinted instead of blocked: a stained glass window, colored smoke. Any draw blocks light
         *  by its alpha, so a fading sprite casts a fading shadow; this keeps the color as well. It covers what was drawn
         *  under it in the map as any draw does, so glass drawn after a wall cuts a tinted window in the wall's shadow, and
         *  a wall drawn after the glass covers it. Does nothing outside
         *  the pass, so a render() can call it around those draws unconditionally; set it back to false after them.
         *  @param {boolean} [transparent] */
        setShadowTransparent(transparent?: boolean): void;
    }
    /**
     * A Light is an EngineObject that contributes a soft additive blob of color
     * to the LightSystem plugin's lightmap.
     * - castShadow on a Light means its rays stop at casters when lightSystem.shadows is on, three.js's meaning
     *   for a light; a Light's own render() draws nothing so the object meaning never applies to it
     * - A light inside a caster is blocked entirely, so the object that holds it, its lamp, a torch, the player
     *   carrying it, needs a shadowCore that reaches past it, castShadow = false, or a renderShadow that leaves
     *   the light's spot out
     * - A coneAngle makes it a cone along its up, turned by its angle, and a gel is a picture it shines through; both
     *   are applied over the round light with its shadows, so they cost next to nothing
     * @extends EngineObject
     * @memberof LightSystem
     * @example
     * new Light(vec2(5, 5), 4, rgb(1, 0.5, 0));        // orange light, full soft blob
     * new Light(vec2(0, 0), 8, rgb(1, 1, 1), 2);       // white core with 2-unit soft halo
     * const flashlight = new Light(vec2(), 10);        // a flashlight looking right, its beam 60 degrees across
     * flashlight.coneAngle = PI/6;
     * flashlight.angle = PI/2;
     */
    export class Light extends EngineObject {
        /** Create a light object and add it to the engine object list
         *  @param {Vector2} pos - World space position
         *  @param {number} radius - Total extent of the light in world units
         *  @param {Color} [color] - Color of the light; alpha modulates intensity
         *  @param {number} [fadeRange] - Width of the soft edge in world units (defaults to radius) */
        constructor(pos: Vector2, radius: number, color?: Color, fadeRange?: number);
        /** @property {number} - Total extent of the light in world units */
        radius: number;
        /** @property {number} - Width of the soft edge in world units */
        fadeRange: number;
        /** @property {number} - Radius around the light where casters are left out of its shadow, so the lamp
         *  or torch that holds it, or the player carrying it, does not block it; it has to reach past that object's
         *  corners, about half its diagonal and a little more, or dark rays run out from them */
        shadowCore: number;
        /** @property {number} - Size across of a soft hazy glow drawn over the light, like a lamp at night, 0 for
         *  none; it is added over the lit scene, in front of everything there */
        glow: number;
        /** @property {number} - How fast the glow fades from its middle: 1 by default, .5 a wide haze, 2 a tight
         *  bright core */
        glowFalloff: number;
        /** @type {TileInfo|undefined} */
        glowTileInfo: TileInfo | undefined;
        /** @property {number} - Makes it a cone, like a flashlight or headlight: the angle in radians from its up out
         *  to the edge of the cone, so the beam is twice this across; it looks along getUp(), turned by its angle and
         *  by what it is attached to; 0 for a light that shines every way */
        coneAngle: number;
        /** @property {number} - How much of the cone is its fading edge: 0 a hard edge, .2 by default, the outer
         *  fifth, 1 fading all the way from the middle of the beam */
        coneSoftness: number;
        /** @property {TileInfo|TextureInfo|undefined} - A gel, a picture the light shines through, called a cookie in
         *  some engines: stretched across the light's square, twice its radius, its top the way the light looks,
         *  turned with it, and multiplied into its color, so one light can be a car's headlights and tail lights;
         *  a TileInfo's own tile, or a whole TextureInfo; shadows still fall through it
         *  @type {TileInfo|TextureInfo|undefined} */
        gel: TileInfo | TextureInfo | undefined;
        /** @property {number} - With lightSystem.normalMaps on, how far the light is above the scene in world units,
         *  how steeply it falls on normal mapped surfaces; it changes nothing else */
        height: number;
        /** Draw this light's glow, soft and round, its glow size across and in its color, added over the lit scene;
         *  called by LightSystemPlugin after the lightmap is applied */
        renderGlow(): void;
    }
    /**
     * A DirectionalLight is a sun for the 2D light system: it lights the whole scene from one direction, added into the
     * lightmap with the point lights
     * - One at a time, made after the LightSystemPlugin, lightSystem.directionalLight is the one; a debug build asserts on
     *   a second while the first lives, a release build destroys the first
     * - Its castShadow lets foreground casters, objects with castShadow, throw long shadows across open space, fading out
     *   by shadowLength; a light does not need lightSystem.shadows for that
     * - Objects with castBackgroundShadow, a background layer, are dark to it inside and lit at the edges that face it,
     *   fading in by backgroundDepth
     * @extends EngineObject
     * @memberof LightSystem
     * @example
     * new DirectionalLight(vec2(-1, 1), hsl(.1, .3, 1)); // a warm sun up and to the left, shining down and to the right
     */
    export class DirectionalLight extends EngineObject {
        /** Create the scene's directional light
         *  @param {Vector2} [sunDirection] - Toward the sun, it shines the other way, as render3D.sunDirection
         *  @param {Color} [color] - Color of the light; alpha modulates intensity */
        constructor(sunDirection?: Vector2, color?: Color);
        /** @property {Vector2} - Toward the sun, it shines the other way, as render3D.sunDirection */
        sunDirection: Vector2;
        /** @property {number} - World units a long shadow reaches before it has faded out; a caster casts only from
         *  inside the shadow map, shadowMapScale views across, so past (shadowMapScale - 1) / 2 of a view beyond the
         *  screen it throws none in */
        shadowLength: number;
        /** @property {number} - World units the light gets into a background area from its edges facing it */
        backgroundDepth: number;
        /** @property {number} - With lightSystem.normalMaps on, how far the sun rises for each unit across, how
         *  steeply it falls on normal mapped surfaces: 1 is 45 degrees, 0 flat along the ground, larger nearly
         *  straight down; it changes nothing else */
        height: number;
    }
    /**
     * LittleJS Audio Effects Plugin
     * - Web Audio effects with a wet/dry mix: filter, reverb, delay, distortion, compressor
     * - Route a sound through one with sound.output = effect
     * - Route everything with setAudioMasterEffect(effect)
     * - Chain effects with effect.connect(nextEffect)
     * @namespace AudioEffects
     */
    /**
     * Base class for audio effects, an input and output with a wet/dry mix between them
     * - Sounds connect to input, output goes to the master gain until connect() moves it
     * - Subclasses put their nodes between input and the wet gain with connectEffect
     * @memberof AudioEffects
     * @example
     * const cave = new AudioReverb(3, 2);
     * footstep.output = cave; // every play of this sound is in the cave
     */
    export class AudioEffect {
        /** Create an audio effect
         *  @param {number} [mix] - Wet/dry balance, 0 is fully dry and 1 is fully wet */
        constructor(mix?: number);
        /** @property {number} - Wet/dry balance, 0 is fully dry and 1 is fully wet */
        mix: number;
        /** @property {GainNode} - Connect sounds to this node */
        input: GainNode | undefined;
        /** @property {GainNode} - This node carries the mixed result, send it somewhere with connect(), never by assigning here
         *  - Unlike sound.output, which is where a sound's audio goes and can be set to an effect */
        output: GainNode | undefined;
        /** @property {GainNode} - Level of the unprocessed signal */
        dryGain: GainNode | undefined;
        /** @property {GainNode} - Level of the processed signal */
        wetGain: GainNode | undefined;
        /** Set the wet/dry balance
         *  @param {number} mix - 0 is fully dry and 1 is fully wet
         *  @param {number} [fadeTime] - Seconds to ramp over so the change doesn't click */
        setMix(mix: number, fadeTime?: number): void;
        /** Ramp one of this effect's params, keeping the effect running until the ramp is done
         *  - The browser drops an effect from rendering while nothing plays through it, which
         *    would freeze a ramp partway, so a silent source feeds the input for the ramp's length
         *  @param {AudioParam} param - The param to ramp
         *  @param {number} value - Where to ramp to
         *  @param {number} [fadeTime] - Seconds to ramp over, 0 sets the value at once
         *  @protected */
        protected rampParam(param: AudioParam, value: number, fadeTime?: number): void;
        /** Send this effect's output into another effect or audio node instead of the speakers
         *  @template {AudioEffect|AudioNode} T
         *  @param {T} target - The next effect in the chain, or any audio node
         *  @return {T} - The target, so chains read left to right */
        connect<T extends AudioNode | AudioEffect>(target: T): T;
        /** Stop sending this effect's output anywhere */
        disconnect(): void;
        /** Wire nodes between the input and the wet gain, for subclasses
         *  @param {AudioNode} first - Node the input connects to
         *  @param {AudioNode} [last=first] - Node that connects to the wet gain
         *  @protected */
        protected connectEffect(first: AudioNode, last?: AudioNode): void;
    }
    /**
     * Filter effect, muffle sounds underwater or behind a wall
     * @extends AudioEffect
     * @memberof AudioEffects
     * @example
     * const muffle = new AudioFilter('lowpass', 400);
     * setAudioMasterEffect(muffle);
     * muffle.setFrequency(20000, .5); // sweep back to clear
     */
    export class AudioFilter extends AudioEffect {
        /** Create a filter effect
         *  @param {BiquadFilterType} [type] - lowpass, highpass, bandpass, notch, etc.
         *  @param {number} [frequency] - Cutoff or center frequency in Hz
         *  @param {number} [q] - Resonance at the cutoff, higher is sharper
         *  @param {number} [mix] - Wet/dry balance, 0 is fully dry and 1 is fully wet */
        constructor(type?: BiquadFilterType, frequency?: number, q?: number, mix?: number);
        /** @property {BiquadFilterNode} - The filter node */
        node: BiquadFilterNode | undefined;
        /** Set the cutoff or center frequency
         *  @param {number} frequency - Frequency in Hz
         *  @param {number} [fadeTime] - Seconds to sweep over */
        setFrequency(frequency: number, fadeTime?: number): void;
        /** Set the resonance at the cutoff
         *  @param {number} q - Higher is sharper
         *  @param {number} [fadeTime] - Seconds to ramp over */
        setQ(q: number, fadeTime?: number): void;
    }
    /**
     * Reverb effect, puts sounds in a room, cave, or hall
     * - The impulse response is generated, no audio file needed
     * @extends AudioEffect
     * @memberof AudioEffects
     * @example
     * const hall = new AudioReverb(4, 1.5, .4);
     * footstep.output = hall;
     */
    export class AudioReverb extends AudioEffect {
        /** Create a reverb effect
         *  @param {number} [duration] - Seconds until the reverb tail is silent
         *  @param {number} [decay] - How quickly the tail fades, higher is faster
         *  @param {number} [mix] - Wet/dry balance, 0 is fully dry and 1 is fully wet */
        constructor(duration?: number, decay?: number, mix?: number);
        /** @property {ConvolverNode} - The convolver node */
        node: ConvolverNode | undefined;
        /** Change the room by rebuilding the impulse response
         *  @param {number} duration - Seconds until the reverb tail is silent
         *  @param {number} [decay] - How quickly the tail fades, higher is faster */
        setRoom(duration: number, decay?: number): void;
        /** Build a stereo impulse response of decaying noise
         *  @param {number} duration - Seconds until silence
         *  @param {number} decay - How quickly it fades, higher is faster
         *  @return {AudioBuffer} */
        createImpulse(duration: number, decay: number): AudioBuffer;
    }
    /**
     * Delay effect, echoes that repeat and fade
     * @extends AudioEffect
     * @memberof AudioEffects
     * @example
     * const canyon = new AudioDelay(.4, .5);
     * shout.output = canyon;
     */
    export class AudioDelay extends AudioEffect {
        /** Create a delay effect
         *  @param {number} [time] - Seconds between echoes, up to 5
         *  @param {number} [feedback] - How much of each echo repeats, 0 to .95
         *  @param {number} [mix] - Wet/dry balance, 0 is fully dry and 1 is fully wet */
        constructor(time?: number, feedback?: number, mix?: number);
        /** @property {DelayNode} - The delay node */
        node: DelayNode | undefined;
        /** @property {GainNode} - How much of the delayed signal feeds back in */
        feedbackGain: GainNode | undefined;
        /** Set the time between echoes
         *  - Browsers hold a delay in a feedback loop to at least one render quantum, so 0 is not a bypass
         *  @param {number} time - Seconds, up to 5
         *  @param {number} [fadeTime] - Seconds to ramp over, pitch bends while it moves */
        setTime(time: number, fadeTime?: number): void;
        /** Set how much of each echo repeats, clamped below 1 so it always dies out
         *  @param {number} feedback - 0 to .95
         *  @param {number} [fadeTime] - Seconds to ramp over */
        setFeedback(feedback: number, fadeTime?: number): void;
    }
    /**
     * Distortion effect, overdrive for radios, damaged robots, and engines
     * @extends AudioEffect
     * @memberof AudioEffects
     * @example
     * const radio = new AudioDistortion(.8);
     * voice.output = radio;
     */
    export class AudioDistortion extends AudioEffect {
        /** Create a distortion effect
         *  @param {number} [amount] - How hard to drive the signal, 0 is clean and 1 is crushed
         *  @param {number} [mix] - Wet/dry balance, 0 is fully dry and 1 is fully wet */
        constructor(amount?: number, mix?: number);
        /** @property {number} - How hard the signal is driven, 0 is clean and 1 is crushed */
        amount: number;
        /** @property {WaveShaperNode} - The wave shaper node */
        node: WaveShaperNode | undefined;
        /** Set how hard to drive the signal, rebuilds the shaping curve
         *  @param {number} amount - 0 is clean and 1 is crushed */
        setAmount(amount: number): void;
    }
    /**
     * Compressor effect, evens out loud and quiet so many sounds at once don't clip
     * - Meant for the master bus, it is not on by default
     * @extends AudioEffect
     * @memberof AudioEffects
     * @example
     * const compressor = new AudioCompressor;
     * setAudioMasterEffect(compressor);
     */
    export class AudioCompressor extends AudioEffect {
        /** Create a compressor effect
         *  @param {number} [threshold] - Level in dB above which the signal is reduced
         *  @param {number} [ratio] - How much to reduce it, 12 means 12 dB in becomes 1 dB out
         *  @param {number} [mix] - Wet/dry balance, 0 is fully dry and 1 is fully wet */
        constructor(threshold?: number, ratio?: number, mix?: number);
        /** @property {DynamicsCompressorNode} - The compressor node */
        node: DynamicsCompressorNode | undefined;
        /** Set the level above which the signal is reduced
         *  @param {number} threshold - Level in dB
         *  @param {number} [fadeTime] - Seconds to ramp over */
        setThreshold(threshold: number, fadeTime?: number): void;
        /** Set how much the signal is reduced above the threshold
         *  @param {number} ratio - 1 is no reduction, 20 is a hard limit
         *  @param {number} [fadeTime] - Seconds to ramp over */
        setRatio(ratio: number, fadeTime?: number): void;
    }
    /**
     * LittleJS User Interface Plugin
     * - call new UISystemPlugin() to setup the UI system
     * - Gamepad and keyboard navigation support
     * - Nested Menus
     * - Text
     * - Buttons
     * - Checkboxes
     * - Images
     * - Sliders
     * - Video
     * @namespace UISystem
     */
    /** Global UI system plugin object
     *  @type {UISystemPlugin}
     *  @memberof UISystem */
    export let uiSystem: UISystemPlugin;
    /** Enable UI system debug drawing
     *  0=off, 1=normal, 2=show invisible
     *  @type {number}
     *  @default
     *  @memberof UISystem */
    export let uiDebug: number;
    /** Enable UI system debug drawing
     *  0=off, 1=normal, 2=show invisible
     *  @param {number|boolean} debugMode
     *  @memberof UISystem */
    export function uiSetDebug(debugMode: number | boolean): void;
    /**
     * @callback DragAndDropCallback - Callback for drag and drop events
     * @param {DragEvent} event - The drag event
     * @return {void}
     * @memberof UISystem
     */
    /**
     * UI System Global Object
     * @memberof UISystem
     */
    export class UISystemPlugin {
        /** Create the global UI system object
         *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context]
         *  @example
         *  // create the ui plugin object
         *  new UISystemPlugin;
         */
        constructor(context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D);
        /** @property {boolean} - Activate when mouse is pressed down instead of clicked */
        activateOnPress: boolean;
        /** @property {Color} - Default fill color for UI elements */
        defaultColor: Color;
        /** @property {Color} - Default outline color for UI elements */
        defaultLineColor: Color;
        /** @property {Color} - Default text color for UI elements */
        defaultTextColor: Color;
        /** @property {Color} - Default button color for UI elements */
        defaultButtonColor: Color;
        /** @property {Color} - Default hover color for UI elements */
        defaultHoverColor: Color;
        /** @property {Color} - Default color for disabled UI elements */
        defaultDisabledColor: Color;
        /** @property {Color|undefined} - Uses a gradient fill combined with color
         *  @type {Color|undefined} */
        defaultGradientColor: Color | undefined;
        /** @property {number} - Default line width for UI elements */
        defaultLineWidth: number;
        /** @property {number} - Default rounded rect corner radius for UI elements */
        defaultCornerRadius: number;
        /** @property {number} - Default scale to use for fitting text to object */
        defaultTextFitScale: number;
        /** @property {string} - Default font for UI elements */
        defaultFont: string;
        /** @property {Sound|undefined} - Default sound when interactive UI element is pressed
         *  @type {Sound|undefined} */
        defaultSoundPress: Sound | undefined;
        /** @property {Sound|undefined} - Default sound when interactive UI element is released
         *  @type {Sound|undefined} */
        defaultSoundRelease: Sound | undefined;
        /** @property {Sound|undefined} - Default sound when interactive UI element is clicked
         *  @type {Sound|undefined} */
        defaultSoundClick: Sound | undefined;
        /** @property {Color} - Color for shadow */
        defaultShadowColor: Color;
        /** @property {number} - Size of shadow blur */
        defaultShadowBlur: number;
        /** @property {Vector2} - Offset of shadow blur */
        defaultShadowOffset: Vector2;
        /** @property {TileSlice|undefined} - Style to draw UI elements with in place of their rectangle, tinted by
         *  their color, undefined for rectangles; needs the drawUtilities plugin
         *  @type {TileSlice|undefined} */
        defaultSlice: TileSlice | undefined;
        /** @property {TileSlice|undefined} - Style to draw slider handles with, undefined for the slider's own slice
         *  @type {TileSlice|undefined} */
        defaultHandleSlice: TileSlice | undefined;
        /** @property {number} - If set ui coords will be renormalized to this canvas height */
        nativeHeight: number;
        /** @property {UIObject|undefined} - Object currently selected by navigation (gamepad or keyboard)
         *  @type {UIObject|undefined} */
        navigationObject: UIObject | undefined;
        /** @property {Timer} - Cool down timer for navigation inputs */
        navigationTimer: Timer;
        /** @property {number} - Time between navigation inputs in seconds */
        navigationDelay: number;
        /** @property {number} - Which way keys and gamepads move the selection: 0 horizontal, 1 vertical, 2 both */
        navigationDirection: number;
        /** @property {boolean} - True if user last used navigation instead of mouse */
        navigationMode: boolean;
        /** @property {Array<UIObject>} - List of all UI elements
         *  @type {Array<UIObject>} */
        uiObjects: Array<UIObject>;
        /** @property {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} - Context to render UI elements to */
        uiContext: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
        /** @property {UIObject|undefined} - Object user is currently interacting with
         *  @type {UIObject|undefined} */
        activeObject: UIObject | undefined;
        /** @property {UIObject|undefined} - Top most object user is over
         *  @type {UIObject|undefined} */
        hoverObject: UIObject | undefined;
        /** @property {UIObject|undefined} - Hover object at start of update
         *  @type {UIObject|undefined} */
        lastHoverObject: UIObject | undefined;
        /** @type {Array<boolean>} */
        pressesOverUI: Array<boolean>;
        /** @property {UIObject|undefined} - Current confirm menu being shown
         *  @type {UIObject|undefined} */
        confirmDialog: UIObject | undefined;
        /** @private
         *  @type {UIObject|undefined} */
        private _keyInputObject;
        /** @private
         *  @type {Array<Array<any>>|undefined} */
        private _dragListeners;
        /** @private */
        private _onKeyDown;
        set keyInputObject(arg: UIObject | undefined);
        /** Object to send keyboard input to (typically a UITextInput), which keeps the keys from the game while set.
         *  The keyboard listeners are only attached while this is set,
         *  so games that never use text input pay no event-handling cost.
         *  To end typing in a field, call its stopEditing(), which also fires its onChange and release sound
         *  @type {UIObject|undefined} */
        get keyInputObject(): UIObject | undefined;
        /** Draw a rectangle to the UI context
        *  @param {Vector2} pos
        *  @param {Vector2} size
        *  @param {Color}   [color]
        *  @param {number}  [lineWidth]
        *  @param {Color}   [lineColor]
        *  @param {number}  [cornerRadius]
        *  @param {Color}   [gradientColor]
        *  @param {Color}   [shadowColor]
        *  @param {number}  [shadowBlur]
        *  @param {Vector2} [shadowOffset] */
        drawRect(pos: Vector2, size: Vector2, color?: Color, lineWidth?: number, lineColor?: Color, cornerRadius?: number, gradientColor?: Color, shadowColor?: Color, shadowBlur?: number, shadowOffset?: Vector2): void;
        /** Draw a TileSlice to the UI context, in place of a rectangle
        *  @param {TileSlice} slice
        *  @param {Vector2}   pos
        *  @param {Vector2}   size
        *  @param {Color}     [color] */
        drawSlice(slice: TileSlice, pos: Vector2, size: Vector2, color?: Color): void;
        /** Draw a line to the UI context
        *  @param {Vector2} posA
        *  @param {Vector2} posB
        *  @param {number}  [lineWidth=uiSystem.defaultLineWidth]
        *  @param {Color}   [lineColor=uiSystem.defaultLineColor] */
        drawLine(posA: Vector2, posB: Vector2, lineWidth?: number, lineColor?: Color): void;
        /** Draw a tile to the UI context
        *  @param {Vector2}  pos
        *  @param {Vector2}  size
        *  @param {TileInfo} tileInfo
        *  @param {Color}    [color=uiSystem.defaultColor]
        *  @param {number}   [angle]
        *  @param {boolean}  [mirror]
        *  @param {Color}    [shadowColor]
        *  @param {number}   [shadowBlur]
        *  @param {Vector2}  [shadowOffset] */
        drawTile(pos: Vector2, size: Vector2, tileInfo: TileInfo, color?: Color, angle?: number, mirror?: boolean, shadowColor?: Color, shadowBlur?: number, shadowOffset?: Vector2): void;
        /** Draw text to the UI context
        *  @param {string}  text
        *  @param {Vector2} pos
        *  @param {Vector2} size
        *  @param {Color}   [color=uiSystem.defaultColor]
        *  @param {number}  [lineWidth=uiSystem.defaultLineWidth]
        *  @param {Color}   [lineColor=uiSystem.defaultLineColor]
        *  @param {'left'|'center'|'right'} [align]
        *  @param {string}  [font=uiSystem.defaultFont]
        *  @param {string}  [fontStyle]
        *  @param {boolean} [applyMaxWidth]
        *  @param {Vector2} [textShadow]
        *  @param {Color}   [shadowColor]
        *  @param {number}  [shadowBlur]
        *  @param {Vector2} [shadowOffset] */
        drawText(text: string, pos: Vector2, size: Vector2, color?: Color, lineWidth?: number, lineColor?: Color, align?: "center" | "left" | "right", font?: string, fontStyle?: string, applyMaxWidth?: boolean, textShadow?: Vector2, shadowColor?: Color, shadowBlur?: number, shadowOffset?: Vector2): void;
        /** Setup drag and drop event handlers
        *  Automatically prevents defaults and calls the given functions
        *  @param {DragAndDropCallback} [onDrop] - when a file is dropped
        *  @param {DragAndDropCallback} [onDragEnter] - when a file is dragged onto the window
        *  @param {DragAndDropCallback} [onDragLeave] - when a file is dragged off the window
        *  @param {DragAndDropCallback} [onDragOver] - continuously when dragging over */
        setupDragAndDrop(onDrop?: DragAndDropCallback, onDragEnter?: DragAndDropCallback, onDragLeave?: DragAndDropCallback, onDragOver?: DragAndDropCallback): void;
        /** Convert a screen space position to native UI position
         *  @param {Vector2} pos
         *  @return {Vector2} */
        screenToNative(pos: Vector2): Vector2;
        /** Destroy and remove all objects */
        destroyObjects(): void;
        /** Get all navigable UI objects sorted by navigationIndex
         *  @return {Array<UIObject>} */
        getNavigableObjects(): Array<UIObject>;
        /** Check if a mouse button's press held now began over the UI, a button or a plain panel, till that button is
         *  let go, the frame of the release included, so a drag begun on the UI does not drag the world under it, as the 3D camera controls check it
         *  - The UI sets it when it updates, after gameUpdate: on the frame of the press, gameUpdate reads
         *    isMouseOverUI() instead, and gameUpdatePost and the objects read this
         *  @param {number} [button] - 0 left, 1 middle, 2 right
         *  @return {boolean} */
        isPressOverUI(button?: number): boolean;
        /** Check if the mouse is over a visible UI object that can be hovered, or anywhere while the
         *  confirm dialog is open, so a game can leave world clicks on the UI alone, on touch too.
         *  The UI uses up a click before objects update and gameUpdatePost, so read world clicks there,
         *  or check this in gameUpdate, which runs first. Positions are from the last UI update; false while a level
         *  editor is open, which has the mouse.
         *  @return {boolean} */
        isMouseOverUI(): boolean;
        /** Get navigation direction from gamepad or keyboard, a stick by its main axis only, once pushed past half
         *  @return {number} */
        getNavigationDirection(): number;
        /** Get other axis navigation direction from gamepad or keyboard
         *  @return {number} */
        getNavigationOtherDirection(): number;
        /** Get if navigation button was pressed from gamepad or keyboard
         *  @return {boolean} */
        getNavigationWasPressed(): boolean;
        /** Show a confirmation dialog with Yes/No buttons
         *  Centers the dialog on the screen with darkened background
         *  @param {string} [text] - The message to display
         *  @param {Function} [yesCallback] - Called when Yes is clicked
         *  @param {Function} [noCallback] - Called when No is clicked, or the exit key or gamepad B closes it
         *  @param {Vector2} [size] - Size of the confirmation dialog, the title and buttons are placed by it
         *  @param {string} [exitKey] - Key that closes the menu as No, gamepad B (button 1) does too
         *  @return {UIObject} The confirmation menu object
         */
        showConfirmDialog(text?: string, yesCallback?: Function, noCallback?: Function, size?: Vector2, exitKey?: string): UIObject;
    }
    /**
     * UI Object - Base level object for all UI elements
     * @memberof UISystem */
    export class UIObject {
        /** Create a UIObject
         *  @param {Vector2}  [pos=vec2()]
         *  @param {Vector2}  [size=vec2()]
         */
        constructor(pos?: Vector2, size?: Vector2);
        /** @property {Vector2} - Position you set: an offset from this object's
         *  anchor point (the parent box, or the canvas for roots). This is the
         *  input that controls placement — set this, not nativePos. */
        localPos: Vector2;
        /** @property {Vector2} - Resolved position in native UI space, recomputed
         *  every frame from localPos + anchor (and nativeHeight, if set). This is a
         *  derived output used for drawing and hit-testing; assigning to it has no
         *  effect since it is overwritten each frame. Set localPos instead. */
        nativePos: Vector2;
        /** @property {Vector2} - Screen space size of the object */
        size: Vector2;
        /** @property {Color} - Color of the object */
        color: Color;
        /** @property {Color|undefined} - Color of the object when active, uses hoverColor if undefined
         *  @type {Color|undefined} */
        activeColor: Color | undefined;
        /** @property {string|undefined} - Text for this ui object
         *  @type {string|undefined} */
        text: string | undefined;
        /** @property {Color} - Color when disabled */
        disabledColor: Color;
        /** @property {boolean} - Is this object disabled? */
        disabled: boolean;
        /** @property {Color} - Color for text */
        textColor: Color;
        /** @property {Color} - Color used when hovering over the object */
        hoverColor: Color;
        /** @property {Color} - Color for line drawing */
        lineColor: Color;
        /** @property {Color|undefined} - Uses a gradient fill combined with color
         *  @type {Color|undefined} */
        gradientColor: Color | undefined;
        /** @property {number} - Width for line drawing */
        lineWidth: number;
        /** @property {number} - Corner radius for rounded rects */
        cornerRadius: number;
        /** @property {TileSlice|undefined} - Style to draw with in place of the rectangle, tinted by the color for its
         *  state; its art has the frame, so the outline, corner radius and shadow are not drawn
         *  @type {TileSlice|undefined} */
        slice: TileSlice | undefined;
        /** @property {string} - Font for this object */
        font: string;
        /** @property {string|undefined} - Font style for this object or undefined
         *  @type {string|undefined} */
        fontStyle: string | undefined;
        /** @property {number|undefined} - Override for text width
         *  @type {number|undefined} */
        textWidth: number | undefined;
        /** @property {number|undefined} - Override for text height
         *  @type {number|undefined} */
        textHeight: number | undefined;
        /** @property {number} - Scale text to fit in the object */
        textFitScale: number;
        /** @property {Vector2|undefined} - How much to offset the text shadow or undefined.
         *  UIText draws it in its shadowColor, which is clear by default, so set that too;
         *  the blurred shadow then shows as well unless shadowBlur and shadowOffset are zero.
         *  The other widgets draw it in black
         *  @type {Vector2|undefined} */
        textShadow: Vector2 | undefined;
        /** @property {Color} - Color for text line drawing  */
        textLineColor: Color;
        /** @property {number} - Width for text line drawing */
        textLineWidth: number;
        /** @property {boolean} - Should this object be drawn */
        visible: boolean;
        uiUpdatePass: number;
        /** @property {Array<UIObject>} - A list of this object's children
         *  @type {Array<UIObject>} */
        children: Array<UIObject>;
        /** @property {UIObject|undefined} - This object's parent, position is in parent space
         *  @type {UIObject|undefined} */
        parent: UIObject | undefined;
        /** @property {number} - Added size to make small buttons easier to touch on mobile devices */
        extraTouchSize: number;
        /** @property {Sound|undefined} - Sound when interactive element is pressed
         *  @type {Sound|undefined} */
        soundPress: Sound | undefined;
        /** @property {Sound|undefined} - Sound when interactive element is released
         *  @type {Sound|undefined} */
        soundRelease: Sound | undefined;
        /** @property {Sound|undefined} - Sound when interactive element is clicked
         *  @type {Sound|undefined} */
        soundClick: Sound | undefined;
        /** @property {boolean} - Is this element interactive */
        interactive: boolean;
        /** @property {boolean} - Activate when dragged over with mouse held down */
        dragActivate: boolean;
        /** @property {boolean} - True if this can be a hover object */
        canBeHover: boolean;
        /** @property {Color} - Color for shadow */
        shadowColor: Color;
        /** @property {number} - Size of shadow blur */
        shadowBlur: number;
        /** @property {Vector2} - Offset of shadow blur */
        shadowOffset: Vector2;
        /** @property {number|undefined} - Optional navigation order index, lower values are selected first
         *  @type {number|undefined} */
        navigationIndex: number | undefined;
        /** @property {boolean} - Should this be auto selected by navigation? Must also have valid navigation index. */
        navigationAutoSelect: boolean;
        /** @property {Vector2} - Where on parent (or canvas if no parent) this object is anchored.
         *  Components in [-1, 1]: (0,0)=center, (-1,-1)=top-left, (1,1)=bottom-right.
         *  Also acts as self-pivot — e.g. (1,-1) puts your top-right corner at the anchor point. */
        anchor: Vector2;
        /** @property {'left'|'center'|'right'} - Horizontal text alignment: left, center, or right
         *  @type {'left'|'center'|'right'} */
        align: 'left' | 'center' | 'right';
        /** @property {boolean} - Has this object been destroyed? */
        destroyed: boolean;
        /** Add a child UIObject to this object, returns child for chaining
         *  @param {UIObject} child
         *  @return {UIObject} The child object added */
        addChild(child: UIObject): UIObject;
        /** Remove a child UIObject from this object
         *  @param {UIObject} child */
        removeChild(child: UIObject): void;
        /** Destroy this object, destroy its children, detach its parent, and mark it for removal */
        destroy(): void;
        /** Check if the mouse is overlapping this ui object
         *  @return {boolean} - True if overlapping */
        isMouseOverlapping(): boolean;
        /** Update the object, called automatically by plugin once each frame
         *  @return {void} */
        update(): void;
        /** Render the object, called automatically by plugin once each frame */
        render(): void;
        /** Get the size for text with overrides and scale
         *  @return {Vector2} */
        getTextSize(): Vector2;
        /** Get where the text is drawn, the center, or the edge of the text area its align puts it against
         *  @param {Vector2} textSize - From getTextSize
         *  @return {Vector2} */
        getTextPos(textSize: Vector2): Vector2;
        /** Called when the navigation button is pressed on this object */
        navigatePressed(): void;
        /** Is the mouse hovering over this element
         *  @return {boolean} */
        isHoverObject(): boolean;
        /** Is the mouse held onto this element
         *  @return {boolean} */
        isActiveObject(): boolean;
        /** Is the gamepad or keyboard navigation object
         *  @return {boolean} */
        isNavigationObject(): boolean;
        /** Is this object in keyboard input mode
         *  @return {boolean} */
        isKeyInputObject(): boolean;
        /** Can it be interacted with, it and every parent visible and enabled
         *  @return {boolean} */
        isInteractive(): boolean;
        /** Returns string containing info about this object for debugging
         *  @return {string} */
        toString(): string;
        /** Called if uiDebug is enabled
         *  @param {boolean} [visible] */
        renderDebug(visible?: boolean): void;
        /** Internal function called when object is clicked
         *  @param {boolean} [playSound] */
        click(playSound?: boolean): void;
        /** Called each frame before object updates */
        onUpdate(): void;
        /** Called each frame before object renders */
        onRender(): void;
        /** Called when the mouse enters the object */
        onEnter(): void;
        /** Called when the mouse leaves the object */
        onLeave(): void;
        /** Called when the mouse is pressed while over the object */
        onPress(): void;
        /** Called when a press on it ends, wherever the mouse is let go, or when it is disabled or hidden while held, or
         *  an edit takes the press; onClick is the one for a press let go over it */
        onRelease(): void;
        /** Called when user clicks on this object */
        onClick(): void;
        /** Called when the state of this object changes */
        onChange(): void;
        /** Called with each key while this is the keyInputObject
         *  @param {KeyboardEvent} e */
        onKeyDown(e: KeyboardEvent): void;
    }
    /**
     * UIText - A UI object that displays text
     * @extends UIObject
     * @memberof UISystem
     */
    export class UIText extends UIObject {
        /** Create a UIText object
         *  @param {Vector2} [pos]
         *  @param {Vector2} [size]
         *  @param {string}  [text]
         *  @param {'left'|'center'|'right'} [align]
         *  @param {string}  [font=uiSystem.defaultFont]
         */
        constructor(pos?: Vector2, size?: Vector2, text?: string, align?: "center" | "left" | "right", font?: string);
        /** @property {string} - The text shown */
        text: string;
    }
    /**
     * UITextInput - An editable text input field
     * - A simple text entry field that supports basic editing
     * - Suitable for short text input like names or numbers
     * - Reads a physical keyboard: no on-screen keyboard opens on touch devices, and IME composition and paste do not type,
     *   use an HTML input element for those
     * @extends UIObject
     * @memberof UISystem
     */
    export class UITextInput extends UIObject {
        /** Create a UITextInput object
         *  @param {Vector2} [pos]
         *  @param {Vector2} [size]
         *  @param {string}  [text]
         */
        constructor(pos?: Vector2, size?: Vector2, text?: string);
        /** @property {number} - Max length of input in characters as a reader counts them (0 = no limit) */
        maxLength: number;
        /** @property {string} - The text typed in it */
        text: string;
        /** Stop editing the text */
        stopEditing(): void;
    }
    /**
     * UITile - A UI object that displays a tile image
     * @extends UIObject
     * @memberof UISystem
     */
    export class UITile extends UIObject {
        /** Create a UITile object
         *  @param {Vector2}  pos
         *  @param {Vector2}  size
         *  @param {TileInfo} tileInfo
         *  @param {Color}    [color=WHITE]
         *  @param {number}   [angle]
         *  @param {boolean}  [mirror]
         */
        constructor(pos: Vector2, size: Vector2, tileInfo: TileInfo, color?: Color, angle?: number, mirror?: boolean);
        /** @property {TileInfo} - Tile image to use */
        tileInfo: TileInfo;
        /** @property {number} - Angle to rotate in radians */
        angle: number;
        /** @property {boolean} - Should it be mirrored? */
        mirror: boolean;
    }
    /**
     * UIButton - A UI object that acts as a button
     * @extends UIObject
     * @memberof UISystem
     */
    export class UIButton extends UIObject {
        /** Create a UIButton object
         *  @param {Vector2} [pos]
         *  @param {Vector2} [size]
         *  @param {string}  [text]
         *  @param {Color}   [color=uiSystem.defaultButtonColor]
         */
        constructor(pos?: Vector2, size?: Vector2, text?: string, color?: Color);
        /** @property {Vector2} - Text offset for the button */
        textOffset: Vector2;
        /** @property {string} - The label shown on the button */
        text: string;
    }
    /**
     * UICheckbox - A UI object that acts as a checkbox
     * @extends UIObject
     * @memberof UISystem
     */
    export class UICheckbox extends UIObject {
        /** Create a UICheckbox object
         *  @param {Vector2} [pos]
         *  @param {Vector2} [size]
         *  @param {boolean} [checked]
         *  @param {string}  [text]
         *  @param {Color}   [color=uiSystem.defaultButtonColor]
         */
        constructor(pos?: Vector2, size?: Vector2, checked?: boolean, text?: string, color?: Color);
        /** @property {boolean} - Is the checkbox currently checked? */
        checked: boolean;
        /** @property {string} - The label shown beside the box */
        text: string;
    }
    /**
     * UISlider - A UI object that acts as a slider or scrollbar
     * @extends UIObject
     * @memberof UISystem
     */
    export class UISlider extends UIObject {
        /** Create a UISlider object
         *  @param {Vector2} [pos]
         *  @param {Vector2} [size]
         *  @param {number}  [value]
         *  @param {string}  [text]
         *  @param {Color}   [color=uiSystem.defaultButtonColor]
         *  @param {Color}   [handleColor=WHITE]
         */
        constructor(pos?: Vector2, size?: Vector2, value?: number, text?: string, color?: Color, handleColor?: Color);
        /** @property {number} - Current percentage value of this slider 0-1 */
        value: number;
        /** @property {Color} - Color for the handle part of the slider */
        handleColor: Color;
        /** @property {TileSlice|undefined} - Style to draw the handle, or the fill, with; undefined for the slider's own
         *  slice, or a rectangle when it has none
         *  @type {TileSlice|undefined} */
        handleSlice: TileSlice | undefined;
        /** @property {boolean} - Should it fill up like a progress bar? */
        fillMode: boolean;
        /** @property {string} - The label shown on the slider */
        text: string;
        /** Draw the handle, or the fill of a fill mode slider, with the handle slice, the slider's own, or a rectangle
         *  @param {Vector2} pos
         *  @param {Vector2} size
         *  @param {Color}   color */
        drawHandle(pos: Vector2, size: Vector2, color: Color): void;
    }
    /**
     * UIVideo - A UI object that plays video
     * @extends UIObject
     * @example
     * // Create a video player UI object, in the middle of the canvas
     * const video = new UIVideo(vec2(), vec2(320, 240), 'video.mp4', true);
     * video.play();
     * @memberof UISystem
     */
    export class UIVideo extends UIObject {
        /** Create a video player UI object
         *  @param {Vector2} pos
         *  @param {Vector2} size
         *  @param {string} src - Video file path or URL
         *  @param {boolean} [autoplay] - Start playing immediately?
         *  @param {boolean} [loop] - Loop the video?
         *  @param {number} [volume] - Volume percent scaled by global volume (0-1)
         */
        constructor(pos: Vector2, size: Vector2, src: string, autoplay?: boolean, loop?: boolean, volume?: number);
        /** @property {number} - The video volume */
        volume: number;
        /** @property {HTMLVideoElement} - The video player */
        video: HTMLVideoElement;
        /** @private */
        private _soundEnabled;
        /** Play or resume the video; on a page hidden now it waits, as one paused by the page does, and plays when the
         *  page shows
         *  @return {Promise<boolean>} Resolves true once playback starts, false if the browser refused it or it waits */
        play(): Promise<boolean>;
        /** Pause the video, it stays paused when a hidden page shows again */
        pause(): void;
        /** Stop and reset the video, it stays stopped when a hidden page shows again */
        stop(): void;
        /** Check if video is currently loading
         *  @return {boolean} */
        isLoading(): boolean;
        /** Check if video is currently paused
         *  @return {boolean} */
        isPaused(): boolean;
        /** Check if video is currently playing
         *  @return {boolean} */
        isPlaying(): boolean;
        /** Check if video has ended playing
         *  @return {boolean} */
        hasEnded(): boolean;
        /** Set volume (0-1)
         *  @param {number} volume - Volume level (0-1) */
        setVolume(volume: number): void;
        /** Set playback speed
         *  @param {number} rate - Playback rate multiplier */
        setPlaybackRate(rate: number): void;
        /** Get current time in seconds
         *  @return {number} Current playback time */
        getCurrentTime(): number;
        /** Get duration in seconds
         *  @return {number} Total video duration */
        getDuration(): number;
        /** Get the native video dimensions
         *  @return {Vector2} Video dimensions (may be 0,0 if metadata not loaded) */
        getVideoSize(): Vector2;
        /** Seek to time in seconds
         *  @param {number} time - Time in seconds to seek to */
        setTime(time: number): void;
    }
    /**
     * UILayout - A container that auto-arranges children in a vertical list, horizontal list, or grid
     * - Set columns to 1 for a vertical list (default)
     * - Set columns to children.length for a horizontal list
     * - Set columns to N (1 < N < children.length) for a grid with N columns
     * - Per-child sizing: each row's height = max child.size.y in that row, each column's width = max child.size.x in that column
     * - Children are positioned centered in their cell
     * - Container auto-sizes to fit children plus padding
     * - Hidden children take no cell, call relayout after showing or hiding one
     * @extends UIObject
     * @memberof UISystem
     */
    export class UILayout extends UIObject {
        /** Create a UILayout container that auto-arranges children
         *  @param {Vector2} [pos]
         *  @param {number}  [columns]     - Number of columns (1 = vertical list)
         *  @param {number}  [gap]        - Space between children
         *  @param {number}  [padding]    - Space between container border and children
         *  @param {boolean} [transparent] - If true, draws no background, outline, or shadow
         */
        constructor(pos?: Vector2, columns?: number, gap?: number, padding?: number, transparent?: boolean);
        /** @property {number} - Number of columns in the layout */
        columns: number;
        /** @property {number} - Space between children */
        gap: number;
        /** @property {number} - Space between container border and children */
        padding: number;
        /** Recompute child positions and container size based on per-child sizes.
         *  Called automatically by addChild and removeChild. Call manually if you
         *  mutate a child's size, show or hide one, or change columns, gap, or padding. */
        relayout(): void;
    }
    /**
     * LittleJS Box2D Physics Plugin
     * - Box2dObject extends EngineObject with Box2D physics
     * - Call box2dInit() to enable
     * - You will also need to include box2d.wasm.js
     * - Uses a super fast web assembly port of Box2D v2.3.1
     * - More info: https://github.com/kripken/box2d.js
     * - Functions to create polygon, circle, and edge shapes
     * - Contact begin and end callbacks
     * - Wraps b2Vec2 type to/from Vector2
     * - Raycasting and querying
     * - Box2dTileLayer for grid based collision
     * - Every type of joint
     * - Debug physics drawing
     * - Box2D works per second: its velocities and accelerations are in units per second, and it reads the engine's
     *   gravity as units per second squared, where an EngineObject's are per frame
     * @namespace Box2D
     */
    /** Global Box2d Plugin object
     *  @type {Box2dPlugin}
     *  @memberof Box2D */
    export let box2d: Box2dPlugin;
    /** Enable Box2D debug drawing
     *  @type {boolean}
     *  @default
     *  @memberof Box2D */
    export let box2dDebug: boolean;
    /** Enable Box2D debug drawing
     *  @param {boolean} enable
     *  @memberof Box2D */
    export function box2dSetDebug(enable: boolean): void;
    /** Box2d Init - Call with await to init box2d
     *  @example
     *  await box2dInit();
     *  @return {Promise<Box2dPlugin>}
     *  @memberof Box2D */
    export function box2dInit(): Promise<Box2dPlugin>;
    /**
     * Box2D Global Object
     * - Wraps Box2d world and provides global functions
     * @memberof Box2D
     */
    export class Box2dPlugin {
        /** Create the global Box2D plugin object, box2dInit does this
         *  @param {Box2dModule} instance */
        constructor(instance: Box2dModule);
        /** @property {Box2dModule} - The Box2d instance
         *  @type {Box2dModule} */
        instance: Box2dModule;
        /** @property {b2World} - The Box2d world
         *  @type {b2World} */
        world: b2World;
        /** @property {Array<Box2dObject>} - List of all Box2d objects, a destroyed one stays until the next step
         *  with its body undefined
         *  @type {Array<Box2dObject>} */
        objects: Array<Box2dObject>;
        /** @property {number} - Velocity iterations per update*/
        velocityIterations: number;
        /** @property {number} - Position iterations per update*/
        positionIterations: number;
        /** @property {number} - Static, zero mass, zero velocity, may be manually moved
         *  @type {number} */
        bodyTypeStatic: number;
        /** @property {number} - Kinematic, zero mass, non-zero velocity set by user, moved by solver
         *  @type {number} */
        bodyTypeKinematic: number;
        /** @property {number} - Dynamic, positive mass, non-zero velocity determined by forces, moved by solver
         *  @type {number} */
        bodyTypeDynamic: number;
        /** Step the physics world simulation
         *  @param {number} [frames] */
        step(frames?: number): void;
        /** raycast and return a list of all the results, nearest first
         *  @param {Vector2} start
         *  @param {Vector2} end
         *  @param {boolean} [includeSensors] - Also hit sensors, trigger zones are passed through by default
         *  @return {Array<Box2dRaycastResult>} */
        raycastAll(start: Vector2, end: Vector2, includeSensors?: boolean): Array<Box2dRaycastResult>;
        /** raycast and return the first result
         *  @param {Vector2} start
         *  @param {Vector2} end
         *  @param {boolean} [includeSensors] - Also hit sensors, trigger zones are passed through by default
         *  @return {Box2dRaycastResult|undefined} */
        raycast(start: Vector2, end: Vector2, includeSensors?: boolean): Box2dRaycastResult | undefined;
        /** Every object whose shapes' bounding boxes overlap a box, not the shapes themselves, so near the corner of a
         *  turned box or a circle it finds one the box does not touch; use pointCast or a raycast for exact
         *  @param {Vector2} pos
         *  @param {Vector2} size
         *  @param {boolean} [includeSensors] - Also find sensors, trigger zones are passed through by default
         *  @return {Array<Box2dObject>} */
        boxCastAll(pos: Vector2, size: Vector2, includeSensors?: boolean): Array<Box2dObject>;
        /** The first object whose shapes' bounding boxes overlap a box, not the shapes themselves, so near the corner of
         *  a turned box or a circle it finds one the box does not touch; use pointCast or a raycast for exact
         *  @param {Vector2} pos
         *  @param {Vector2} size
         *  @param {boolean} [includeSensors] - Also find sensors, trigger zones are passed through by default
         *  @return {Box2dObject|undefined} */
        boxCast(pos: Vector2, size: Vector2, includeSensors?: boolean): Box2dObject | undefined;
        /** circle cast and return all the objects whose position is within the circle, wherever their shapes are
         *  @param {Vector2} pos
         *  @param {number} diameter
         *  @param {boolean} [includeSensors] - Also find objects whose shapes are all sensors, like trigger zones
         *  @return {Array<Box2dObject>} */
        circleCastAll(pos: Vector2, diameter: number, includeSensors?: boolean): Array<Box2dObject>;
        /** circle cast and return the object whose position is nearest, of those within the circle
         *  @param {Vector2} pos
         *  @param {number} diameter
         *  @param {boolean} [includeSensors] - Also find objects whose shapes are all sensors, like trigger zones
         *  @return {Box2dObject|undefined} */
        circleCast(pos: Vector2, diameter: number, includeSensors?: boolean): Box2dObject | undefined;
        /** point cast and return the first object
         *  @param {Vector2} pos
         *  @param {boolean} [dynamicOnly]
         *  @param {boolean} [includeSensors] - Also find sensors, so a pickup radius does not grab its object from afar
         *  @return {Box2dObject|undefined} */
        pointCast(pos: Vector2, dynamicOnly?: boolean, includeSensors?: boolean): Box2dObject | undefined;
        /** draws a fixture
         *  @param {b2Fixture} fixture
         *  @param {Vector2} pos
         *  @param {number} angle
         *  @param {Color} [color]
         *  @param {Color} [lineColor]
         *  @param {number} [lineWidth]
         *  @param {boolean} [useWebGL=glEnable]
         *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] */
        drawFixture(fixture: b2Fixture, pos: Vector2, angle: number, color?: Color, lineColor?: Color, lineWidth?: number, useWebGL?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
        /** converts a box2d vec2 to a Vector2
         *  @param {b2Vec2} v
         *  @return {Vector2} */
        vec2From(v: b2Vec2): Vector2;
        /** converts a box2d vec2 pointer to a Vector2
         *  @param {number} vp
         *  @return {Vector2} */
        vec2FromPointer(vp: number): Vector2;
        /** converts a Vector2 to a new box2d vec2, which stays until destroyed with box2d.instance.destroy;
         *  the plugin itself passes Box2D reused ones, since Box2D copies every vector it is given
         *  @param {Vector2} v
         *  @return {b2Vec2} - A Box2D vector */
        vec2dTo(v: Vector2): b2Vec2;
        /** checks if a box2d object is null
         *  @param {Object} o
         *  @return {boolean} */
        isNull(o: any): boolean;
        /** casts a box2d object to a shape type
         *  @param {b2Shape} o
         *  @return {b2Shape} - The shape as its own Box2D type */
        castShapeObject(o: b2Shape): b2Shape;
        /** casts a box2d object to a joint type
         *  @param {b2Joint} o
         *  @return {b2Joint} - The joint as its own Box2D type */
        castJointObject(o: b2Joint): b2Joint;
    }
    /**
     * Box2D Object - extend with your own custom physics objects
     * - A LittleJS object with Box2D physics, dynamic by default
     * - Provides interface for Box2D body and fixture functions
     * - Each object can have multiple fixtures and joints
     * - Angular values are clockwise like angle: angular velocity, torque, joint angles, limits and motor speeds
     * - Box2D moves the body, so the EngineObject physics fields do nothing on it: velocity, angleVelocity, damping,
     *   angleDamping, mass, friction, restitution and gravityScale; use setLinearVelocity, setAngularVelocity,
     *   setLinearDamping, setAngularDamping, setMass, the friction and restitution of its shapes and setGravityScale.
     *   A debug build warns once when one of them is set
     * - oneWay makes it one way as in 2D, like a platform jumped up through: up, down, left or right, the way others pass
     *   through, turning with the body; it blocks only what first touches it from its far side, and what it lets pass
     *   gets no beginContact or endContact, though a sensor does
     * - surfaceSpeed makes it a conveyor belt, and preSolve changes a contact before it is solved
     * @extends EngineObject
     * @memberof Box2D
     */
    export class Box2dObject extends EngineObject {
        /** Create a LittleJS object with Box2d physics
         *  @param {Vector2}  [pos]
         *  @param {Vector2}  [size]
         *  @param {TileInfo} [tileInfo]
         *  @param {number}   [angle]
         *  @param {Color}    [color]
         *  @param {number}   [bodyType]
         *  @param {number}   [renderOrder] */
        constructor(pos?: Vector2, size?: Vector2, tileInfo?: TileInfo, angle?: number, color?: Color, bodyType?: number, renderOrder?: number);
        /** @property {b2Body} - The Box2d body, undefined once it is destroyed
         *  @type {b2Body} */
        body: b2Body;
        /** @property {Color} - Line color used for default box2d drawing */
        lineColor: Color;
        /** @property {number} - Line width used for default box2d drawing */
        lineWidth: number;
        /** @property {Array<Array<Vector2>>} - List of all edges for default box2d drawing
         *  @type {Array<Array<Vector2>>} */
        edgeLists: Array<Array<Vector2>>;
        /** @property {Array<Array<Vector2>>} - List of all edge loops for default box2d drawing
         *  @type {Array<Array<Vector2>>} */
        edgeLoops: Array<Array<Vector2>>;
        /** @type {Map<number, Array<Vector2>>} */
        edgeListFixtures: Map<number, Array<Vector2>>;
        /** @property {number} - How fast its surface moves, clockwise around it, in world units per second, like a
         *  conveyor belt: what touches it is carried along by friction, to the right across its top when positive;
         *  set it with setSurfaceSpeed, which wakes what rests on it */
        surfaceSpeed: number;
        /** Draw all this object's fixtures
         *  @param {Color}   [color]
         *  @param {Color}   [lineColor]
         *  @param {number}  [lineWidth]
         *  @param {boolean} [useWebGL=glEnable]
         *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] */
        drawFixtures(color?: Color, lineColor?: Color, lineWidth?: number, useWebGL?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
        /** Called when a contact begins, while the world steps: a destroy, and a setter that moves a body or changes
         *  its type or mass, waits until the step is done, and creating objects, fixtures or joints must wait until after
         *  the step
         *  - The fixtures say which shapes touched, the same objects addBox and the others returned, so a small sensor
         *    under a player's feet can tell standing on the ground from touching a wall
         *  - impactSpeed is how fast they were closing along the contact normal, spin included, in world units per
         *    second, measured before the solver pushed them apart; 0 for a sensor
         *  - contact has where they touched, the normal toward this object and the impulse of the hit, which counts
         *    their mass and how it is spread: a stick heavy at its ends hits harder than one heavy in the middle,
         *    spinning at the same speed
         *  @param {Box2dObject} otherObject
         *  @param {b2Fixture} [fixture] - This object's fixture that touched
         *  @param {b2Fixture} [otherFixture] - The other object's fixture that touched
         *  @param {number} [impactSpeed] - How fast they were closing as they touched
         *  @param {Box2dContact} [contact] - Where they touched and how hard they hit */
        beginContact(otherObject: Box2dObject, fixture?: b2Fixture, otherFixture?: b2Fixture, impactSpeed?: number, contact?: Box2dContact): void;
        /** Called when a contact ends, while the world steps or a body is destroyed: a destroy, and a setter that
         *  moves a body or changes its type or mass, waits until the step is done, and creating objects, fixtures or
         *  joints must wait until after the step
         *  @param {Box2dObject} otherObject
         *  @param {b2Fixture} [fixture] - This object's fixture that touched
         *  @param {b2Fixture} [otherFixture] - The other object's fixture that touched */
        endContact(otherObject: Box2dObject, fixture?: b2Fixture, otherFixture?: b2Fixture): void;
        /** Called before Box2D solves a contact, each step while they touch, for an object that overrides it, while the
         *  world steps as beginContact is; change the contact to change how they collide
         *  - enabled false lets them pass through each other until they stop touching, like a platform dropped through
         *  - friction and restitution are kept while they touch, surfaceSpeed is for this step, like a patch of a belt
         *  - A sleeping body's contacts are not solved, so wake it with setAwake for this to be called, as for a player
         *    standing still on a platform it drops through
         *  @param {Box2dObject} otherObject
         *  @param {b2Fixture} [fixture] - This object's fixture that touches
         *  @param {b2Fixture} [otherFixture] - The other object's fixture that touches
         *  @param {Box2dPreSolveContact} [contact] - Where they touch and how they collide
         *  @example
         *  // drop down through a one way platform
         *  player.preSolve = (other, fixture, otherFixture, contact)=>
         *  {
         *      if (other.oneWay && keyIsDown('ArrowDown'))
         *          contact.enabled = false;
         *  } */
        preSolve(otherObject: Box2dObject, fixture?: b2Fixture, otherFixture?: b2Fixture, contact?: Box2dPreSolveContact): void;
        /** Add a shape fixture to the body
         *  @param {b2Shape} shape
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {b2Fixture} - The fixture made, Box2D's own */
        addShape(shape: b2Shape, density?: number, friction?: number, restitution?: number, isSensor?: boolean): b2Fixture;
        /** Add a box shape to the body
         *  @param {Vector2} [size]
         *  @param {Vector2} [offset]
         *  @param {number}  [angle] - LittleJS convention (clockwise positive).
         *      Negated internally to match Box2D's CCW-positive convention so the
         *      fixture aligns with the same angle passed to drawRect/drawTile.
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {b2Fixture|undefined} - The fixture made, Box2D's own, undefined for a shape too small to make */
        addBox(size?: Vector2, offset?: Vector2, angle?: number, density?: number, friction?: number, restitution?: number, isSensor?: boolean): b2Fixture | undefined;
        /** Add a polygon shape to the body, the convex hull of its points; Box2D takes 3 to 8 points,
         *  not all in a line, and no fixture is made from any other; points closer than .001 count as one
         *  @param {Array<Vector2>} points
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {b2Fixture|undefined} - The fixture made, Box2D's own, undefined for a shape too small to make */
        addPoly(points: Array<Vector2>, density?: number, friction?: number, restitution?: number, isSensor?: boolean): b2Fixture | undefined;
        /** Add a regular polygon shape to the body
         *  @param {number}  [diameter]
         *  @param {number}  [sides] - 3 to 8, the most Box2D polygons have
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {b2Fixture|undefined} - The fixture made, Box2D's own, undefined for a shape too small to make */
        addRegularPoly(diameter?: number, sides?: number, density?: number, friction?: number, restitution?: number, isSensor?: boolean): b2Fixture | undefined;
        /** Add a random polygon shape to the body
         *  @param {number}  [diameter]
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {b2Fixture|undefined} - The fixture made, Box2D's own, undefined for a shape too small to make */
        addRandomPoly(diameter?: number, density?: number, friction?: number, restitution?: number, isSensor?: boolean): b2Fixture | undefined;
        /** Add a circle shape to the body
         *  @param {number}  [diameter]
         *  @param {Vector2} [offset]
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {b2Fixture|undefined} - The fixture made, Box2D's own, undefined for a circle too big to make */
        addCircle(diameter?: number, offset?: Vector2, density?: number, friction?: number, restitution?: number, isSensor?: boolean): b2Fixture | undefined;
        /** Add an edge shape to the body
         *  @param {Vector2} point1
         *  @param {Vector2} point2
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {b2Fixture} - The fixture made, Box2D's own */
        addEdge(point1: Vector2, point2: Vector2, density?: number, friction?: number, restitution?: number, isSensor?: boolean): b2Fixture;
        /** Add an edge list to the body
         *  @param {Array<Vector2>} points
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {Array<b2Fixture>} - The fixtures made, Box2D's own */
        addEdgeList(points: Array<Vector2>, density?: number, friction?: number, restitution?: number, isSensor?: boolean): Array<b2Fixture>;
        /** Add an edge loop to the body, an edge loop connects the end points
         *  @param {Array<Vector2>} points
         *  @param {number}  [density]
         *  @param {number}  [friction]
         *  @param {number}  [restitution]
         *  @param {boolean} [isSensor]
         *  @return {Array<b2Fixture>} - The fixtures made, Box2D's own */
        addEdgeLoop(points: Array<Vector2>, density?: number, friction?: number, restitution?: number, isSensor?: boolean): Array<b2Fixture>;
        /** Destroy a fixture from the body, from a contact callback once the step is done
         *  @param {b2Fixture} fixture */
        destroyFixture(fixture: b2Fixture): void;
        /** Destroy all fixtures from the body, from a contact callback once the step is done */
        destroyAllFixtures(): void;
        /** Gets the center of mass in world space
         *  @return {Vector2} */
        getCenterOfMass(): Vector2;
        /** Gets the linear velocity
         *  @return {Vector2} */
        getLinearVelocity(): Vector2;
        /** Gets the angular velocity, clockwise like angle
         *  @return {number} */
        getAngularVelocity(): number;
        /** Gets the mass
         *  @return {number} */
        getMass(): number;
        /** Gets the rotational inertia about the center of mass
         *  @return {number} */
        getInertia(): number;
        /** Check if this object is awake
         *  @return {boolean} */
        getIsAwake(): boolean;
        /** Gets the physics body type
         *  @return {number} */
        getBodyType(): number;
        /** Sets the position and angle, from a contact callback the body moves once the step is done
         *  @param {Vector2} pos
         *  @param {number} [angle] - Left out, the angle it has when the move happens, as setPosition keeps */
        setTransform(pos: Vector2, angle?: number): void;
        /** Sets the position, from a contact callback the body moves once the step is done, keeping the angle it has then
         *  @param {Vector2} pos */
        setPosition(pos: Vector2): void;
        /** Sets the angle, from a contact callback the body turns once the step is done, keeping the position it has then
         *  @param {number} angle */
        setAngle(angle: number): void;
        /** Sets the linear velocity
         *  @param {Vector2} velocity */
        setLinearVelocity(velocity: Vector2): void;
        /** Sets the angular velocity, clockwise like angle
         *  @param {number} angularVelocity */
        setAngularVelocity(angularVelocity: number): void;
        /** Sets the linear damping, Box2D's: a rate, 0 none and larger slows it faster, with no upper limit, where the
         *  damping of an EngineObject is the fraction it keeps each frame and does nothing on a Box2dObject
         *  @param {number} damping */
        setLinearDamping(damping: number): void;
        /** Sets the angular damping, Box2D's: a rate, 0 none and larger slows its turning faster, with no upper limit;
         *  angleDamping does nothing on a Box2dObject
         *  @param {number} damping */
        setAngularDamping(damping: number): void;
        /** Sets the gravity scale
         *  @param {number} [scale] */
        setGravityScale(scale?: number): void;
        /** Sets how fast its surface moves, clockwise around it, like a conveyor belt, see surfaceSpeed
         *  @param {number} speed - World units per second */
        setSurfaceSpeed(speed: number): void;
        /** Should be like a bullet for continuous collision detection?
         *  @param {boolean} [isBullet] */
        setBullet(isBullet?: boolean): void;
        /** Set the sleep state of the body
         *  @param {boolean} [isAwake] */
        setAwake(isAwake?: boolean): void;
        /** Set the physics body type, from a contact callback it changes once the step is done
         *  @param {number} type */
        setBodyType(type: number): void;
        /** Set whether the body is allowed to sleep
         *  @param {boolean} [isAllowed] */
        setSleepingAllowed(isAllowed?: boolean): void;
        /** Set whether the body can rotate
         *  @param {boolean} [isFixed] */
        setFixedRotation(isFixed?: boolean): void;
        /** Set the center of mass of the body, local to it
         *  @param {Vector2} center */
        setCenterOfMass(center: Vector2): void;
        /** Set the mass of the body
         *  @param {number} mass */
        setMass(mass: number): void;
        /** Set the moment of inertia of the body, about its center of mass
         *  @param {number} momentOfInertia */
        setMomentOfInertia(momentOfInertia: number): void;
        /** Reset the mass, center of mass, and moment, from a contact callback once the step is done */
        resetMassData(): void;
        /** Set the mass data of the body, from a contact callback once the step is done;
         *  a mass of 0 or less becomes 1, use setBodyType for a static body; call it after adding fixtures and after
         *  setFixedRotation, both of which put the mass back to what the fixtures give
         *  @param {Vector2} [localCenter]
         *  @param {number}  [mass]
         *  @param {number}  [momentOfInertia] - About the center of mass */
        setMassData(localCenter?: Vector2, mass?: number, momentOfInertia?: number): void;
        /** Set the collision filter data for the fixtures this body has now, a fixture added later has the default
         *  filter, category 1 colliding with everything
         *  @param {number} [categoryBits]
         *  @param {number} [ignoreCategoryBits]
         *  @param {number} [groupIndex] */
        setFilterData(categoryBits?: number, ignoreCategoryBits?: number, groupIndex?: number): void;
        /** Set if this body is a sensor
         *  @param {boolean} [isSensor] */
        setSensor(isSensor?: boolean): void;
        /** Apply force to this object
         *  @param {Vector2} force
         *  @param {Vector2} [pos] */
        applyForce(force: Vector2, pos?: Vector2): void;
        /** Apply acceleration to this object (changes velocity by acceleration,
         *  mass-independent like EngineObject.applyAcceleration, but in units per second).
         *  Use applyImpulse if you want the mass-dependent velocity change
         *  Δv = impulse / mass, or applyForce for a Newton-style sustained force.
         *  @param {Vector2} acceleration
         *  @param {Vector2} [pos] */
        applyAcceleration(acceleration: Vector2, pos?: Vector2): void;
        /** Apply an instantaneous linear impulse. Changes velocity immediately by
         *  impulse / mass (so heavier bodies move less for the same impulse).
         *  @param {Vector2} impulse
         *  @param {Vector2} [pos] */
        applyImpulse(impulse: Vector2, pos?: Vector2): void;
        /** Apply torque to this object, clockwise like angle
         *  @param {number} torque */
        applyTorque(torque: number): void;
        /** Apply an instantaneous angular impulse. Changes angular velocity by
         *  impulse / inertia immediately, clockwise like angle.
         *  @param {number} impulse */
        applyAngularImpulse(impulse: number): void;
        /** Check if this object has any fixtures
         *  @return {boolean} */
        hasFixtures(): boolean;
        /** Get list of fixtures for this object
         *  @return {Array<b2Fixture>} */
        getFixtureList(): Array<b2Fixture>;
        /** Check if this object has any joints
         *  @return {boolean} */
        hasJoints(): boolean;
        /** Get list of joints for this object, the Box2dJoint for each one made through LittleJS,
         *  and the Box2D joint, cast to its type, for any made on the world directly
         *  @return {Array<Box2dJoint|b2Joint>} */
        getJointList(): Array<Box2dJoint | b2Joint>;
    }
    /**
     * Box2D Static Object - Box2d with a static physics body
     * @extends Box2dObject
     * @memberof Box2D
     */
    export class Box2dStaticObject extends Box2dObject {
        /** Create a LittleJS object with Box2d physics
         *  @param {Vector2}  [pos]
         *  @param {Vector2}  [size]
         *  @param {TileInfo} [tileInfo]
         *  @param {number}   [angle]
         *  @param {Color}    [color]
         *  @param {number}   [renderOrder] */
        constructor(pos?: Vector2, size?: Vector2, tileInfo?: TileInfo, angle?: number, color?: Color, renderOrder?: number);
    }
    /**
     * Box2D Kinematic Object - Box2d with a kinematic physics body
     * @extends Box2dObject
     * @memberof Box2D
     */
    export class Box2dKinematicObject extends Box2dObject {
        /** Create a LittleJS object with Box2d physics
         *  @param {Vector2}  [pos]
         *  @param {Vector2}  [size]
         *  @param {TileInfo} [tileInfo]
         *  @param {number}   [angle]
         *  @param {Color}    [color]
         *  @param {number}   [renderOrder] */
        constructor(pos?: Vector2, size?: Vector2, tileInfo?: TileInfo, angle?: number, color?: Color, renderOrder?: number);
    }
    /**
     * Box2d Tile Layer
     * - adds Box2d support to tile layers
     * - creates static box2d fixtures for solid tiles, call buildCollision to rebuild them after the tiles change
     * - every cell with collision is a box solid from all sides, a one way tile (setOneWay) included
     * @extends Box2dStaticObject
     * @memberof Box2D
     */
    export class Box2dTileLayer extends Box2dStaticObject {
        /** Create a Box2d tile layer object
        *  @param {TileCollisionLayer} tileLayer - Tile layer for this object */
        constructor(tileLayer: TileCollisionLayer);
        /** @property {TileCollisionLayer} - The tile layer */
        tileLayer: TileCollisionLayer;
        /** Create box2d collision fixtures for solid tiles
        *  - Called from a contact callback, a tile that breaks when hit, it is done once the step is done, as Box2D
        *    makes no fixtures inside its step
        *  @param {number} [friction]
        *  @param {number} [restitution] */
        buildCollision(friction?: number, restitution?: number): undefined;
    }
    /**
     * Box2D Raycast Result
     * - Holds results from a box2d raycast queries
     * - Automatically created by box2d raycast functions
     * @memberof Box2D
     */
    export class Box2dRaycastResult {
        /** Create a raycast result
         *  @param {b2Fixture} fixture
         *  @param {Vector2} point
         *  @param {Vector2} normal
         *  @param {number}  fraction */
        constructor(fixture: b2Fixture, point: Vector2, normal: Vector2, fraction: number);
        /** @property {Box2dObject} - The box2d object
         *  @type {Box2dObject} */
        object: Box2dObject;
        /** @property {b2Fixture} - The fixture that was hit
         *  @type {b2Fixture} */
        fixture: b2Fixture;
        /** @property {Vector2} - The hit point */
        point: Vector2;
        /** @property {Vector2} - The hit normal */
        normal: Vector2;
        /** @property {number} - Distance fraction at the point of intersection */
        fraction: number;
    }
    /**
     * Box2D Joint
     * - Base class for Box2D joints
     * - A joint is used to connect objects together
     * - Angular values are clockwise like angle: joint angles and speeds, limits, motor speeds and torques
     * @memberof Box2D
     */
    export class Box2dJoint {
        /** Create a box2d joint, the base class is not intended to be used directly
         *  @param {b2JointDef} jointDef - Freed once the joint is made, Box2D copies it */
        constructor(jointDef: b2JointDef);
        /** @property {b2Joint} - The Box2d joint, 0 once it is destroyed, as it is when either object is
         *  @type {b2Joint} */
        box2dJoint: b2Joint;
        /** Destroy this joint */
        destroy(): void;
        /** Get the first object attached to this joint
         *  @return {Box2dObject} */
        getObjectA(): Box2dObject;
        /** Get the second object attached to this joint
         *  @return {Box2dObject} */
        getObjectB(): Box2dObject;
        /** Get the first anchor for this joint in world coordinates
         *  @return {Vector2} */
        getAnchorA(): Vector2;
        /** Get the second anchor for this joint in world coordinates
         *  @return {Vector2} */
        getAnchorB(): Vector2;
        /** Get the reaction force on bodyB at the joint anchor over the last step
         *  @param {number} [time] - The step length in seconds, the world steps by timeDelta
         *  @return {Vector2} */
        getReactionForce(time?: number): Vector2;
        /** Get the reaction torque on bodyB in N*m over the last step, clockwise like angle
         *  @param {number} [time] - The step length in seconds, the world steps by timeDelta
         *  @return {number} */
        getReactionTorque(time?: number): number;
        /** Check if the connected bodies should collide
         *  @return {boolean} */
        getCollideConnected(): boolean;
        /** Check if either connected body is active
         *  @return {boolean} */
        isActive(): boolean;
        /** Check if the joint is gone, destroyed or taken along with one of its objects; its other methods can not be used then
         *  @return {boolean} */
        isDestroyed(): boolean;
    }
    /**
     * Box2D Target Joint, also known as a mouse joint
     * - Used to make a point on a object track a specific world point target
     * - This a soft constraint with a max force
     * - This allows the constraint to stretch and without applying huge forces
     * - The object must be dynamic, and stay dynamic while the joint holds it, Box2D stops for good on one with no mass
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dTargetJoint extends Box2dJoint {
        /** Create a target joint
         *  @param {Box2dObject} object
         *  @param {Box2dObject} fixedObject
         *  @param {Vector2} worldPos */
        constructor(object: Box2dObject, fixedObject: Box2dObject, worldPos: Vector2);
        /** Set the target point in world coordinates
         *  @param {Vector2} pos */
        setTarget(pos: Vector2): void;
        /** Get the target point in world coordinates
         *  @return {Vector2} */
        getTarget(): Vector2;
        /** Sets the maximum force in Newtons
         *  @param {number} force */
        setMaxForce(force: number): void;
        /** Gets the maximum force in Newtons
         *  @return {number} */
        getMaxForce(): number;
        /** Sets the joint frequency in Hertz, above 0, Box2D stops for good on 0
         *  @param {number} hz */
        setFrequency(hz: number): void;
        /** Gets the joint frequency in Hertz
         *  @return {number} */
        getFrequency(): number;
    }
    /**
     * Box2D Distance Joint
     * - Constrains two points on two objects to remain at a fixed distance
     * - You can view this as a massless, rigid rod
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dDistanceJoint extends Box2dJoint {
        /** Create a distance joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB
         *  @param {Vector2} [anchorA] - World position, objectA's position if not given
         *  @param {Vector2} [anchorB] - World position, objectB's position if not given
         *  @param {boolean} [collide] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, anchorA?: Vector2, anchorB?: Vector2, collide?: boolean);
        /** Get the local anchor point relative to objectA's origin
         *  @return {Vector2} */
        getLocalAnchorA(): Vector2;
        /** Get the local anchor point relative to objectB's origin
         *  @return {Vector2} */
        getLocalAnchorB(): Vector2;
        /** Set the length of the joint
         *  @param {number} length */
        setLength(length: number): void;
        /** Get the length of the joint
         *  @return {number} */
        getLength(): number;
        /** Set the frequency in Hertz
         *  @param {number} hz */
        setFrequency(hz: number): void;
        /** Get the frequency in Hertz
         *  @return {number} */
        getFrequency(): number;
        /** Set how much the spring is damped, 0 for none and 1 to stop it bouncing
         *  @param {number} ratio */
        setDampingRatio(ratio: number): void;
        /** Get how much the spring is damped, 0 for none and 1 to stop it bouncing
         *  @return {number} */
        getDampingRatio(): number;
    }
    /**
     * Box2D Pin Joint
     * - Pins two objects together at a point, where they still turn freely, like a nail through two boards
     * - A revolute joint at that point, so it holds exactly and its limits and motor work too
     * - new Box2dPinJoint(objectA, objectB, pos, collide): the point defaults to objectA's position, where a revolute
     *   joint's anchor defaults to objectB's
     * @extends Box2dRevoluteJoint
     * @memberof Box2D
     */
    export class Box2dPinJoint extends Box2dRevoluteJoint {
    }
    /**
     * Box2D Rope Joint
     * - Enforces a maximum distance between two points on two objects
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dRopeJoint extends Box2dJoint {
        /** Create a rope joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB
         *  @param {Vector2} [anchorA] - World position, objectA's position if not given
         *  @param {Vector2} [anchorB] - World position, objectB's position if not given
         *  @param {number} [extraLength]
         *  @param {boolean} [collide] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, anchorA?: Vector2, anchorB?: Vector2, extraLength?: number, collide?: boolean);
        /** Get the local anchor point relative to objectA's origin
         *  @return {Vector2} */
        getLocalAnchorA(): Vector2;
        /** Get the local anchor point relative to objectB's origin
         *  @return {Vector2} */
        getLocalAnchorB(): Vector2;
        /** Set the max length of the joint
         *  @param {number} length */
        setMaxLength(length: number): void;
        /** Get the max length of the joint
         *  @return {number} */
        getMaxLength(): number;
    }
    /**
     * Box2D Revolute Joint
     * - Constrains two objects to share a point while they are free to rotate around the point
     * - The relative rotation about the shared point is the joint angle
     * - You can limit the relative rotation with a joint limit
     * - You can use a motor to drive the relative rotation about the shared point
     * - A maximum motor torque is provided so that infinite forces are not generated
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dRevoluteJoint extends Box2dJoint {
        /** Create a revolute joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB
         *  @param {Vector2} [anchor] - World position, objectB's position if not given
         *  @param {boolean} [collide] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, anchor?: Vector2, collide?: boolean);
        /** Get the local anchor point relative to objectA's origin
         *  @return {Vector2} */
        getLocalAnchorA(): Vector2;
        /** Get the local anchor point relative to objectB's origin
         *  @return {Vector2} */
        getLocalAnchorB(): Vector2;
        /** Get the reference angle, objectB angle minus objectA angle in the reference state
         *  @return {number} */
        getReferenceAngle(): number;
        /** Get the current joint angle, clockwise like angle
         *  @return {number} */
        getJointAngle(): number;
        /** Get the current joint angle speed in radians per second, clockwise like angle
         *  @return {number} */
        getJointSpeed(): number;
        /** Is the joint limit enabled?
         *  @return {boolean} */
        isLimitEnabled(): boolean;
        /** Enable/disable the joint limit
         *  @param {boolean} [enable] */
        enableLimit(enable?: boolean): void;
        /** Get the lower joint limit, clockwise like angle
         *  @return {number} */
        getLowerLimit(): number;
        /** Get the upper joint limit, clockwise like angle
         *  @return {number} */
        getUpperLimit(): number;
        /** Set the joint limits, clockwise like angle
         *  @param {number} min
         *  @param {number} max */
        setLimits(min: number, max: number): void;
        /** Is the joint motor enabled?
         *  @return {boolean} */
        isMotorEnabled(): boolean;
        /** Enable/disable the joint motor
         *  @param {boolean} [enable] */
        enableMotor(enable?: boolean): void;
        /** Set the motor speed, clockwise like angle
         *  @param {number} speed */
        setMotorSpeed(speed: number): void;
        /** Get the motor speed, clockwise like angle
         *  @return {number} */
        getMotorSpeed(): number;
        /** Set the max motor torque, a magnitude
         *  @param {number} torque */
        setMaxMotorTorque(torque: number): void;
        /** Get the most torque the motor can apply, a magnitude
         *  @return {number} */
        getMaxMotorTorque(): number;
        /** Get the motor torque over the last step, clockwise like angle
         *  @param {number} [time] - The step length in seconds, the world steps by timeDelta
         *  @return {number} */
        getMotorTorque(time?: number): number;
    }
    /**
     * Box2D Gear Joint
     * - A gear joint is used to connect two joints together
     * - Either joint can be a revolute or prismatic joint
     * - You specify a gear ratio to bind the motions together
     * - joint1's angle or translation plus ratio times joint2's stays constant, angles clockwise like angle
     * - It is destroyed along with either joint, or an object either joint is on
     * - It turns objectB of each joint, so make each with its fixed or carrying object first, and a dynamic objectB
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dGearJoint extends Box2dJoint {
        /** Create a gear joint
         *  @param {Box2dObject} objectA - objectB of joint1, Box2D joins that one whatever is passed
         *  @param {Box2dObject} objectB - objectB of joint2, Box2D joins that one whatever is passed
         *  @param {Box2dJoint} joint1
         *  @param {Box2dJoint} joint2
         *  @param {number} [ratio] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, joint1: Box2dJoint, joint2: Box2dJoint, ratio?: number);
        /** @property {Box2dJoint} - The first joint geared, a revolute or prismatic joint */
        joint1: Box2dJoint;
        /** @property {Box2dJoint} - The second joint geared, a revolute or prismatic joint */
        joint2: Box2dJoint;
        ratioSign: number;
        /** Get the first joint
         *  @return {Box2dJoint} */
        getJoint1(): Box2dJoint;
        /** Get the second joint
         *  @return {Box2dJoint} */
        getJoint2(): Box2dJoint;
        /** Set the gear ratio
         *  @param {number} ratio */
        setRatio(ratio: number): void;
        /** Get the gear ratio
         *  @return {number} */
        getRatio(): number;
    }
    /**
     * Box2D Prismatic Joint
     * - Provides one degree of freedom: translation along an axis fixed in objectA
     * - Relative rotation is prevented
     * - You can use a joint limit to restrict the range of motion
     * - You can use a joint motor to drive the motion or to model joint friction
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dPrismaticJoint extends Box2dJoint {
        /** Create a prismatic joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB
         *  @param {Vector2} [anchor] - World position, objectB's position if not given
         *  @param {Vector2} [worldAxis]
         *  @param {boolean} [collide] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, anchor?: Vector2, worldAxis?: Vector2, collide?: boolean);
        /** Get the local anchor point relative to objectA's origin
         *  @return {Vector2} */
        getLocalAnchorA(): Vector2;
        /** Get the local anchor point relative to objectB's origin
         *  @return {Vector2} */
        getLocalAnchorB(): Vector2;
        /** Get the local joint axis relative to bodyA
         *  @return {Vector2} */
        getLocalAxisA(): Vector2;
        /** Get the reference angle, objectB angle minus objectA angle in the reference state
         *  @return {number} */
        getReferenceAngle(): number;
        /** Get the current joint translation
         *  @return {number} */
        getJointTranslation(): number;
        /** Get the current joint translation speed
         *  @return {number} */
        getJointSpeed(): number;
        /** Is the joint limit enabled?
         *  @return {boolean} */
        isLimitEnabled(): boolean;
        /** Enable/disable the joint limit
         *  @param {boolean} [enable] */
        enableLimit(enable?: boolean): void;
        /** Get the lower joint limit
         *  @return {number} */
        getLowerLimit(): number;
        /** Get the upper joint limit
         *  @return {number} */
        getUpperLimit(): number;
        /** Set the joint limits
         *  @param {number} min
         *  @param {number} max */
        setLimits(min: number, max: number): void;
        /** Is the motor enabled?
         *  @return {boolean} */
        isMotorEnabled(): boolean;
        /** Enable/disable the joint motor
         *  @param {boolean} [enable] */
        enableMotor(enable?: boolean): void;
        /** Set the speed the motor drives the bodies apart along the axis, in meters per second
         *  @param {number} speed */
        setMotorSpeed(speed: number): void;
        /** Get the speed the motor drives the bodies apart along the axis, in meters per second
         *  @return {number} */
        getMotorSpeed(): number;
        /** Set the maximum motor force
         *  @param {number} force */
        setMaxMotorForce(force: number): void;
        /** Get the maximum motor force
         *  @return {number} */
        getMaxMotorForce(): number;
        /** Get the motor force over the last step
         *  @param {number} [time] - The step length in seconds, the world steps by timeDelta
         *  @return {number} */
        getMotorForce(time?: number): number;
    }
    /**
     * Box2D Wheel Joint
     * - Provides two degrees of freedom: translation along an axis fixed in objectA and rotation
     * - You can use a joint motor to drive the motion or to model joint friction
     * - This joint is designed for vehicle suspensions
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dWheelJoint extends Box2dJoint {
        /** Create a wheel joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB
         *  @param {Vector2} [anchor] - World position, objectB's position if not given
         *  @param {Vector2} [worldAxis]
         *  @param {boolean} [collide] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, anchor?: Vector2, worldAxis?: Vector2, collide?: boolean);
        /** Get the local anchor point relative to objectA's origin
         *  @return {Vector2} */
        getLocalAnchorA(): Vector2;
        /** Get the local anchor point relative to objectB's origin
         *  @return {Vector2} */
        getLocalAnchorB(): Vector2;
        /** Get the local joint axis relative to bodyA
         *  @return {Vector2} */
        getLocalAxisA(): Vector2;
        /** Get the current joint translation
         *  @return {number} */
        getJointTranslation(): number;
        /** Get the current joint rotation speed in radians per second, clockwise like angle,
         *  which is what this version of Box2D measures for a wheel joint
         *  @return {number} */
        getJointSpeed(): number;
        /** Is the joint motor enabled?
         *  @return {boolean} */
        isMotorEnabled(): boolean;
        /** Enable/disable the joint motor
         *  @param {boolean} [enable] */
        enableMotor(enable?: boolean): void;
        /** Set the motor speed, the wheel's turn in radians per second, clockwise like angle
         *  @param {number} speed */
        setMotorSpeed(speed: number): void;
        /** Get the motor speed, clockwise like angle
         *  @return {number} */
        getMotorSpeed(): number;
        /** Set the maximum motor torque, a magnitude
         *  @param {number} torque */
        setMaxMotorTorque(torque: number): void;
        /** Get the most torque the wheel's motor can apply, a magnitude
         *  @return {number} */
        getMaxMotorTorque(): number;
        /** Get the motor torque over the last step, clockwise like angle
         *  @param {number} [time] - The step length in seconds, the world steps by timeDelta
         *  @return {number} */
        getMotorTorque(time?: number): number;
        /** Set the spring frequency in Hertz
         *  @param {number} hz */
        setSpringFrequencyHz(hz: number): void;
        /** Get the spring frequency in Hertz
         *  @return {number} */
        getSpringFrequencyHz(): number;
        /** Set how much the suspension spring is damped, 0 for none and 1 to stop it bouncing
         *  @param {number} ratio */
        setSpringDampingRatio(ratio: number): void;
        /** Get how much the suspension spring is damped, 0 for none and 1 to stop it bouncing
         *  @return {number} */
        getSpringDampingRatio(): number;
    }
    /**
     * Box2D Weld Joint
     * - Glues two objects together
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dWeldJoint extends Box2dJoint {
        /** Create a weld joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB
         *  @param {Vector2} [anchor] - World position, objectB's position if not given
         *  @param {boolean} [collide] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, anchor?: Vector2, collide?: boolean);
        referenceAngle: number;
        /** Get the local anchor point relative to objectA's origin
         *  @return {Vector2} */
        getLocalAnchorA(): Vector2;
        /** Get the local anchor point relative to objectB's origin
         *  @return {Vector2} */
        getLocalAnchorB(): Vector2;
        /** Get the reference angle, objectB angle minus objectA angle in the reference state
         *  @return {number} */
        getReferenceAngle(): number;
        /** Set the frequency in Hertz
         *  @param {number} hz */
        setFrequency(hz: number): void;
        /** Get the frequency in Hertz
         *  @return {number} */
        getFrequency(): number;
        /** Set how much the weld's spring is damped, 0 for none and 1 to stop it bouncing
         *  @param {number} ratio */
        setDampingRatio(ratio: number): void;
        /** Get how much the weld's spring is damped, 0 for none and 1 to stop it bouncing
         *  @return {number} */
        getDampingRatio(): number;
    }
    /**
     * Box2D Friction Joint
     * - Used to apply top-down friction
     * - Provides 2D translational friction and angular friction
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dFrictionJoint extends Box2dJoint {
        /** Create a friction joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB
         *  @param {Vector2} [anchor] - World position, objectB's position if not given
         *  @param {boolean} [collide] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, anchor?: Vector2, collide?: boolean);
        /** Get the local anchor point relative to objectA's origin
         *  @return {Vector2} */
        getLocalAnchorA(): Vector2;
        /** Get the local anchor point relative to objectB's origin
         *  @return {Vector2} */
        getLocalAnchorB(): Vector2;
        /** Set the maximum friction force
         *  @param {number} force */
        setMaxForce(force: number): void;
        /** Get the maximum friction force
         *  @return {number} */
        getMaxForce(): number;
        /** Set the maximum friction torque
         *  @param {number} torque */
        setMaxTorque(torque: number): void;
        /** Get the maximum friction torque
         *  @return {number} */
        getMaxTorque(): number;
    }
    /**
     * Box2D Pulley Joint
     * - Connects to two objects and two fixed ground points
     * - The pulley supports a ratio such that: length1 + ratio * length2 <= constant
     * - The force transmitted is scaled by the ratio
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dPulleyJoint extends Box2dJoint {
        /** Create a pulley joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB
         *  @param {Vector2} groundAnchorA
         *  @param {Vector2} groundAnchorB
         *  @param {Vector2} [anchorA] - World position, objectA's position if not given
         *  @param {Vector2} [anchorB] - World position, objectB's position if not given
         *  @param {number}  [ratio]
         *  @param {boolean} [collide] */
        constructor(objectA: Box2dObject, objectB: Box2dObject, groundAnchorA: Vector2, groundAnchorB: Vector2, anchorA?: Vector2, anchorB?: Vector2, ratio?: number, collide?: boolean);
        /** Get the first ground anchor
         *  @return {Vector2} */
        getGroundAnchorA(): Vector2;
        /** Get the second ground anchor
         *  @return {Vector2} */
        getGroundAnchorB(): Vector2;
        /** Get the rest length of the segment attached to objectA, set at creation
         *  @return {number} */
        getLengthA(): number;
        /** Get the rest length of the segment attached to objectB, set at creation
         *  @return {number} */
        getLengthB(): number;
        /** Get the pulley ratio
         *  @return {number} */
        getRatio(): number;
        /** Get the current length of the segment attached to objectA
         *  @return {number} */
        getCurrentLengthA(): number;
        /** Get the current length of the segment attached to objectB
         *  @return {number} */
        getCurrentLengthB(): number;
    }
    /**
     * Box2D Motor Joint
     * - Controls the relative motion between two objects
     * - Typical usage is to control the movement of a object with respect to the ground
     * @extends Box2dJoint
     * @memberof Box2D
     */
    export class Box2dMotorJoint extends Box2dJoint {
        /** Create a motor joint
         *  @param {Box2dObject} objectA
         *  @param {Box2dObject} objectB */
        constructor(objectA: Box2dObject, objectB: Box2dObject);
        /** Set the target linear offset, in frame A, in meters
         *  @param {Vector2} offset */
        setLinearOffset(offset: Vector2): void;
        /** Get the target linear offset, in frame A, in meters
         *  @return {Vector2} */
        getLinearOffset(): Vector2;
        /** Set the target angular offset, objectB angle minus objectA angle, clockwise like angle
         *  @param {number} offset */
        setAngularOffset(offset: number): void;
        /** Get the target angular offset, objectB angle minus objectA angle, clockwise like angle
         *  @return {number} */
        getAngularOffset(): number;
        /** Set the maximum force
         *  @param {number} force */
        setMaxForce(force: number): void;
        /** Get the maximum force
         *  @return {number} */
        getMaxForce(): number;
        /** Set the maximum torque
         *  @param {number} torque */
        setMaxTorque(torque: number): void;
        /** Get the maximum torque
         *  @return {number} */
        getMaxTorque(): number;
        /** Set the position correction factor in the range [0,1]
         *  @param {number} factor */
        setCorrectionFactor(factor: number): void;
        /** Get the position correction factor in the range [0,1]
         *  @return {number} */
        getCorrectionFactor(): number;
    }
    /** Draw a scalable nine-slice UI element in world space
     *  Color and additive color apply in WebGL and Canvas2D (with canvasColorTiles)
     *  The nine-slice samples a 3x3 block of tiles from the tilesheet, it does not
     *  subdivide a single tile. Pass the top-left tile of that block as startTile;
     *  the other 8 tiles (edges, corners, and center) are taken automatically from
     *  the 3x3 grid of tiles extending right and down from it. borderSize only sets
     *  the rendered thickness of the edges and corners, not how the texture is cut.
     *  @param {Vector2} pos - World space position
     *  @param {Vector2} size - World space size
     *  @param {TileInfo} startTile - Top-left tile of the 3x3 block to sample the nine-slice from
     *  @param {Color} [color] - Color to modulate with
     *  @param {number} [borderSize] - Rendered thickness of the border sections, 1 in world space and 32 pixels in
     *    screen space by default
     *  @param {Color} [additiveColor] - Additive color
     *  @param {number} [extraSpace] - Extra spacing adjustment, .05 in world space and 2 pixels in screen space by
     *    default
     *  @param {number} [angle] - Angle to rotate by
     *  @param {boolean} [useWebGL=glEnable] - Use WebGL for rendering
     *  @param {boolean} [screenSpace=drawScreenSpace] - Use screen space coordinates
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas context to use
     *  @memberof DrawUtilities */
    export function drawNineSlice(pos: Vector2, size: Vector2, startTile: TileInfo, color?: Color, borderSize?: number, additiveColor?: Color, extraSpace?: number, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /**
     * LittleJS Drawing Utilities Plugin
     * - Extra drawing functions for LittleJS
     * - Nine slice and three slice drawing, and TileSlice to keep one as a style, like a UI skin
     * @namespace DrawUtilities
     */
    /** Draw a scalable nine-slice UI element in screen space, drawNineSlice with screenSpace set
     *  - Draws with the 2D context by default, on top of what WebGL drew, like drawTextScreen
     *  - With no angle its pieces land on whole pixels and meet exactly, so pixel art lines up and extraSpace is not used
     *  @param {Vector2} pos - Screen space position
     *  @param {Vector2} size - Screen space size
     *  @param {TileInfo} startTile - Top-left tile of the 3x3 block to sample (see drawNineSlice)
     *  @param {Color} [color=WHITE] - Color to modulate with
     *  @param {number} [borderSize] - Rendered thickness of the border sections
     *  @param {Color} [additiveColor] - Additive color
     *  @param {number} [extraSpace] - Extra spacing adjustment
     *  @param {number} [angle] - Angle to rotate by
     *  @param {boolean} [useWebGL] - Use WebGL for rendering
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas context to use
     *  @memberof DrawUtilities */
    export function drawNineSliceScreen(pos: Vector2, size: Vector2, startTile: TileInfo, color?: Color, borderSize?: number, additiveColor?: Color, extraSpace?: number, angle?: number, useWebGL?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw a scalable three-slice UI element in world space
     *  Color and additive color apply in WebGL and Canvas2D (with canvasColorTiles)
     *  The three-slice samples 3 consecutive tiles from the tilesheet, it does not
     *  subdivide a single tile. Pass the first tile as startTile; the three tiles
     *  are used in order as corner, side, and center, then rotated and mirrored to
     *  build all four edges and corners. borderSize only sets the rendered thickness.
     *  @param {Vector2} pos - World space position
     *  @param {Vector2} size - World space size
     *  @param {TileInfo} startTile - First of 3 consecutive tiles (corner, side, center) for the three-slice
     *  @param {Color} [color] - Color to modulate with
     *  @param {number} [borderSize] - Rendered thickness of the border sections, 1 in world space and 32 pixels in
     *    screen space by default
     *  @param {Color} [additiveColor] - Additive color
     *  @param {number} [extraSpace] - Extra spacing adjustment, .05 in world space and 2 pixels in screen space by
     *    default
     *  @param {number} [angle] - Angle to rotate by
     *  @param {boolean} [useWebGL=glEnable] - Use WebGL for rendering
     *  @param {boolean} [screenSpace=drawScreenSpace] - Use screen space coordinates
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas context to use
     *  @memberof DrawUtilities */
    export function drawThreeSlice(pos: Vector2, size: Vector2, startTile: TileInfo, color?: Color, borderSize?: number, additiveColor?: Color, extraSpace?: number, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Draw a scalable three-slice UI element in screen space, drawThreeSlice with screenSpace set
     *  - Draws with the 2D context by default, on top of what WebGL drew, like drawTextScreen
     *  - With no angle its pieces land on whole pixels and meet exactly, so pixel art lines up and extraSpace is not used
     *  @param {Vector2} pos - Screen space position
     *  @param {Vector2} size - Screen space size
     *  @param {TileInfo} startTile - First of 3 consecutive tiles: corner, side, center (see drawThreeSlice)
     *  @param {Color} [color=WHITE] - Color to modulate with
     *  @param {number} [borderSize] - Rendered thickness of the border sections
     *  @param {Color} [additiveColor] - Additive color
     *  @param {number} [extraSpace] - Extra spacing adjustment
     *  @param {number} [angle] - Angle to rotate by
     *  @param {boolean} [useWebGL] - Use WebGL for rendering
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas context to use
     *  @memberof DrawUtilities */
    export function drawThreeSliceScreen(pos: Vector2, size: Vector2, startTile: TileInfo, color?: Color, borderSize?: number, additiveColor?: Color, extraSpace?: number, angle?: number, useWebGL?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /**
     * A tile drawn as a box of any size, kept as a style to draw with, like a UI skin
     * - 9 slices is a nine-slice from the 3x3 block of tiles at tileInfo, see drawNineSlice
     * - 3 slices is a three-slice from the 3 tiles in a row at tileInfo, see drawThreeSlice
     * - 1 slice is the whole tile stretched over the box, a plain image
     * - The UI system draws a widget's background with one, see uiSystem.defaultSlice
     * @memberof DrawUtilities
     * @example
     * const panel = new TileSlice(tile(0, 16), 9, .5); // a border of half a world unit
     * panel.draw(vec2(0, 5), vec2(10, 4));
     * uiSystem.defaultSlice = new TileSlice(tile(0, 16), 9, 16); // UI sizes are pixels, every widget made after this
     */
    export class TileSlice {
        /** Create a tile slice style
         *  @param {TileInfo} tileInfo - The tile, or the first of the tiles, to draw with
         *  @param {number} [slices] - 9 for a nine-slice, 3 for a three-slice, 1 for the whole tile
         *  @param {number} [borderSize] - Drawn thickness of the edges and corners, undefined for the draw's own default
         *  @param {number} [extraSpace] - Extra spacing adjustment of the slices, undefined for the draw's own default */
        constructor(tileInfo: TileInfo, slices?: number, borderSize?: number, extraSpace?: number);
        /** @property {TileInfo} - The tile, or the first of the tiles, to draw with */
        tileInfo: TileInfo;
        /** @property {number} - 9 for a nine-slice, 3 for a three-slice, 1 for the whole tile */
        slices: number;
        /** @property {number|undefined} - Drawn thickness of the edges and corners, undefined for the draw's default
         *  @type {number|undefined} */
        borderSize: number | undefined;
        /** @property {number|undefined} - Extra spacing adjustment of the slices, undefined for the draw's default
         *  @type {number|undefined} */
        extraSpace: number | undefined;
        /** Draw it as a box in world space, or in screen space
         *  @param {Vector2} pos - Center position
         *  @param {Vector2} size - Size of the box
         *  @param {Color} [color] - Color to modulate with
         *  @param {Color} [additiveColor] - Additive color
         *  @param {number} [angle] - Angle to rotate by
         *  @param {boolean} [useWebGL=glEnable] - Use WebGL for rendering
         *  @param {boolean} [screenSpace=drawScreenSpace] - Are pos and size in screen space?
         *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas context to use */
        draw(pos: Vector2, size: Vector2, color?: Color, additiveColor?: Color, angle?: number, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
        /** Draw it as a box in screen space, with the 2D context by default, on top of what WebGL drew, like drawTextScreen
         *  @param {Vector2} pos - Screen space center position
         *  @param {Vector2} size - Screen space size
         *  @param {Color} [color] - Color to modulate with
         *  @param {Color} [additiveColor] - Additive color
         *  @param {number} [angle] - Angle to rotate by
         *  @param {boolean} [useWebGL] - Use WebGL for rendering
         *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas context to use */
        drawScreen(pos: Vector2, size: Vector2, color?: Color, additiveColor?: Color, angle?: number, useWebGL?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    }
    /** Draw a crescent / moon-phase shape built from a polygon
     *  Routes through drawPoly, so it supports WebGL, screen space, color, and outlines
     *  - At angle 0 the lit side faces up while waxing (percent below .5) and down while waning, and the lit width
     *    grows evenly with the phase, not as the real moon's does
     *  @param {Vector2} pos - Center position
     *  @param {number}  [size] - Diameter
     *  @param {number}  [percent] - Moon phase over a full cycle (0=new, .25=first quarter, .5=full, .75=last quarter), wraps
     *  @param {Color}   [color] - Fill color
     *  @param {number}  [angle] - Angle to rotate by
     *  @param {boolean} [invert] - Draw the unlit part of the disk instead of the lit part
     *  @param {number}  [lineWidth] - Outline width, 0 for no outline
     *  @param {Color}   [lineColor] - Outline color
     *  @param {boolean} [useWebGL=glEnable] - Use WebGL for rendering
     *  @param {boolean} [screenSpace=drawScreenSpace] - Use screen space coordinates
     *  @param {CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D} [context] - Canvas context to use
     *  @memberof DrawUtilities */
    export function drawCrescent(pos: Vector2, size?: number, percent?: number, color?: Color, angle?: number, invert?: boolean, lineWidth?: number, lineColor?: Color, useWebGL?: boolean, screenSpace?: boolean, context?: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D): void;
    /** Get the list of points that make up a crescent / moon-phase shape
     *  Returns world-space points with pos and angle baked in, ready for drawPoly or other use
     *  @param {Vector2} pos - Center position
     *  @param {number}  [size] - Diameter
     *  @param {number}  [percent] - Moon phase over a full cycle (0=new, .25=first quarter, .5=full, .75=last quarter), wraps
     *  @param {number}  [angle] - Angle to rotate by
     *  @param {boolean} [invert] - The unlit part of the disk instead of the lit part
     *  @param {number}  [sides=glCircleSides] - Number of sides for a full circle (halved per arc)
     *  @return {Array<Vector2>} - List of points making up the crescent
     *  @memberof DrawUtilities */
    export function getCrescentPoints(pos: Vector2, size?: number, percent?: number, angle?: number, invert?: boolean, sides?: number): Array<Vector2>;
    /** A tween: drives a callback with a value interpolated between
     *  `start` and `end` over `duration` seconds. Pauses with the game by default.
     *  - In TypeScript it is a `Tween<T>` of the type it tweens, which comes from `start` and `end` or
     *    the callback's parameter, so `(v: number)=> ...` takes a number
     *  @template [T=any]
     *  @memberof TweenSystem
     *  @example
     *  // Animate a fade-out over 2 seconds with an ease-out sine curve.
     *  new Tween((v) => obj.alpha = v, 1, 0, 2, { ease: Ease.OUT(Ease.SINE) });
     */
    export class Tween<T = any> {
        /** Create a new tween. The callback fires immediately with `start` so the
         *  target snaps to the start value on the same frame the tween is created.
         *
         *  `start` and `end` may be numbers, Vector2, Vector3 or Color instances, or
         *  any object exposing a `lerp(other, percent) => sameType` method. The
         *  callback receives the interpolated value (a number, or a fresh instance
         *  for lerp-able types). Both endpoints must be the same type.
         *  @param {function(NonNullable<T>):void} callback - Called with the interpolated value each frame
         *  @param {T} [start] - Starting value
         *  @param {T} [end] - Ending value
         *  @param {number} [duration] - Duration in seconds
         *  @param {Object} [options]
         *  @param {function(number):number} [options.ease] - Easing function (defaults to LINEAR)
         *  @param {boolean} [options.useRealTime=false] - Advance even when the game is paused (matches Timer's useRealTime)
         *  @param {boolean} [options.paused=false] - Start in paused state */
        constructor(callback: (arg0: NonNullable<T>) => void, start?: T, end?: T, duration?: number, options?: {
            ease?: (arg0: number) => number;
            useRealTime?: boolean;
            paused?: boolean;
        });
        /** @property {function(T):void} - Called with the interpolated value each frame
         *  @type {function(T):void} */
        callback: (arg0: T) => void;
        /** @property {T} - Starting value
         *  @type {T} */
        start: T;
        /** @property {T} - Ending value
         *  @type {T} */
        end: T;
        /** @property {number} - Total duration in seconds */
        duration: number;
        /** @property {number} - Remaining time in seconds (counts down from duration to 0) */
        life: number;
        /** @property {function(number):number} - Easing curve mapping [0,1] -> [0,1] */
        ease: (x: number) => number;
        /** @property {boolean} - If true, advance even when the game is paused */
        useRealTime: boolean;
        /** @property {boolean} - If true, stop advancing until cleared */
        paused: boolean;
        /** @property {undefined|function():void} - Called once the tween completes: when its last pass ends,
         *  the last iteration of a loop or pingPong, and again each time a restart plays through; then() sets it
         *  @type {undefined|function():void} */
        onComplete: undefined | (() => void);
        /** Continuation when a pass ends, set by loop() and pingPong() to start the next iteration
         *  @private */
        private thenCallback;
        /** Remaining iterations including the current run (loop/pingPong only)
         *  @private */
        private loopRemaining;
        /** Whether it is running, see isActive
         *  @private */
        private active;
        /** Whether it is in the active list, which a stopped one leaves at the next update
         *  @private */
        private listed;
        /** The update it was started in, it first moves on the one after
         *  @private */
        private activePass;
        /** Engine time and real time of its last engine update, it moves by what passed since
         *  @private */
        private lastTime;
        /** @private */
        private lastTimeReal;
        /** @property {Object|undefined} - The object tweenProperty animates, the tween stops once it is destroyed,
         *  even while paused
         *  @type {{destroyed?: boolean}|undefined} */
        target: {
            destroyed?: boolean;
        } | undefined;
        /** Set the easing curve and return this for chaining
         *  @param {function(number):number} easeFn
         *  @return {Tween<T>} */
        setEase(easeFn: (arg0: number) => number): Tween<T>;
        /** Set the completion callback, `onComplete`, and return this for chaining.
         *  It is called once the tween completes: when its pass ends, or for a
         *  `loop` or `pingPong` when its last iteration ends, so an endless one
         *  never calls it. Calling `then` again replaces the previous callback.
         *  - It works with `loop` and `pingPong` in either order, neither replaces the other
         *  - It is kept by `restart`, so a restarted tween calls it again when it completes
         *  - `stop` and `tweenStopAll` end a tween without calling it
         *  @param {function():void} callback
         *  @return {Tween<T>} */
        then(callback: () => void): Tween<T>;
        /** Repeat this tween `n` total times. After each iteration finishes, the
         *  same tween starts over, so the handle returned stays good for the whole
         *  loop: pause or stop it to pause or stop every iteration left.
         *  `loop()` with no argument loops forever.
         *
         *  Mutually exclusive with `pingPong`; calling either replaces the other.
         *  A `then` callback, set before or after, is called when the last
         *  iteration ends.
         *  @param {number} [count=Infinity]
         *  @return {Tween<T>} */
        loop(count?: number): Tween<T>;
        /** Like `loop`, but swap `start` and `end` between iterations so the value
         *  bounces back and forth. `pingPong()` with no argument bounces forever.
         *
         *  Mutually exclusive with `loop`; calling either replaces the other.
         *  A `then` callback, set before or after, is called when the last
         *  iteration ends.
         *  @param {number} [count=Infinity]
         *  @return {Tween<T>} */
        pingPong(count?: number): Tween<T>;
        /** Pause this tween. While paused, tweenUpdate skips it */
        pause(): void;
        /** Resume a paused tween */
        resume(): void;
        /** Reset this tween to the start: life back to duration, pause cleared,
         *  re-added to the active list if previously stopped, and the callback
         *  re-fired with the start value.
         *  It replays one pass: a loop or pingPong that has finished is not started
         *  over, a pingPong that ended on its way back plays that way again, and a
         *  restart mid loop keeps the iterations left. Call loop or pingPong again
         *  after restart to repeat it. The `then` callback is kept and is called
         *  again when it completes. */
        restart(): void;
        /** True if this tween is in the active list and not paused
         *  @return {boolean} */
        isActive(): boolean;
        /** Get how far this tween has progressed, from 0 (just started) to 1
         *  (completed). Clamped — overshoot past completion still reads 1.
         *  @return {number} */
        getPercent(): number;
        /** Get the current interpolated value (the value most recently passed to
         *  the callback). Returns a number, Vector2, Vector3 or Color depending on the
         *  tween's start/end types.
         *  @return {T} */
        getValue(): T;
        /** Compute the interpolated value at the given remaining `life`.
         *  At life === duration the result is `start`; at life === 0 it is `end`.
         *  - At life 0 it is the end value exactly
         *  - A vector goes past its ends as far as the easing does, as a number does; a Color stays between them,
         *    so its channels stay in range, and any other type goes as far as its own lerp takes it
         *  @param {number} life
         *  @return {T} */
        interp(life: number): T;
        /** Remove this tween from the active list, ending a loop or pingPong too, without calling
         *  the then-callback. It keeps the then-callback, so a restart calls it when it completes. */
        stop(): void;
    }
    /** Tween a property on an object by dot-path. Returns the underlying Tween
     *  so all chaining methods (`setEase`, `then`, `loop`, `pingPong`, etc.)
     *  remain available.
     *
     *  `start` and `end` may be numbers, Vector2, Vector3 or Color instances, or
     *  any object with a `lerp(other, percent) => sameType` method.
     *
     *  It stops on its own once the target is destroyed, so a looping tween on an object ends with it; a tween on a
     *  value inside the object, like `tweenProperty(obj.pos, 'x')`, or a new Tween with its own callback, has to be
     *  stopped by the game.
     *  @template [T=any]
     *  @param {Object} target - The object whose property is being animated
     *  @param {string} propertyPath - Dot-separated path, e.g. `'pos.x'` or `'color'`
     *  @param {T} start - Starting value
     *  @param {T} end - Ending value
     *  @param {number} [duration] - Duration in seconds
     *  @param {Object} [options] - Same options as the Tween constructor
     *  @param {function(number):number} [options.ease] - Easing function (defaults to LINEAR)
     *  @param {boolean} [options.useRealTime=false] - Advance even when the game is paused
     *  @param {boolean} [options.paused=false] - Start in paused state
     *  @return {Tween<T>}
     *  @memberof TweenSystem
     *  @example
     *  // Numeric: slide an object's x with an ease-out sine curve
     *  tweenProperty(player, 'pos.x', 0, 10, 2).setEase(Ease.OUT(Ease.SINE));
     *  // Vector2: animate a position diagonally
     *  tweenProperty(player, 'pos', vec2(-5, 0), vec2(5, 3), 2);
     *  // Color: pulse between two colors
     *  tweenProperty(sprite, 'color', RED, BLUE, 1).pingPong();
     */
    export function tweenProperty<T = any>(target: any, propertyPath: string, start: T, end: T, duration?: number, options?: {
        ease?: (arg0: number) => number;
        useRealTime?: boolean;
        paused?: boolean;
    }): Tween<T>;
    /** Stop every active tween, ending loops too, without calling their then-callbacks.
     *  Useful for resets on level transitions or when changing scenes.
     *  @memberof TweenSystem */
    export function tweenStopAll(): void;
    /** Engine plugin hook: advance every active tween by the appropriate delta.
     *  The engine calls it with no arguments on every fixed update, so it can run
     *  more than once in a rendered frame, and on paused updates too, where only
     *  real time tweens move. May also be called with `(gameDelta, realDelta)` to drive tweens without the engine
     *  loop, for headless tests or an engine in manual step that is not stepped; in a running game such a call adds to
     *  the engine's own update, and a delta of 0 or less does nothing.
     *  @param {number} [gameDelta] - Game-time delta in seconds; default: game time since the tween's last engine update
     *  @param {number} [realDelta] - Real-time delta in seconds; default: real time since the tween's last engine update
     *  @memberof TweenSystem */
    export function tweenUpdate(gameDelta?: number, realDelta?: number): void;
    export namespace Ease {
        function LINEAR(x: number): number;
        function POWER(n: number): (arg0: number) => number;
        function SINE(x: number): number;
        function CIRC(x: number): number;
        function EXPO(x: number): number;
        function BACK(x: number): number;
        function ELASTIC(x: number): number;
        function SPRING(x: number): number;
        function BOUNCE(x: number): number;
        function IN(f: (arg0: number) => number): (arg0: number) => number;
        function OUT(f: (arg0: number) => number): (arg0: number) => number;
        function IN_OUT(f: (arg0: number) => number): (arg0: number) => number;
        function PIECEWISE(...fns: ((arg0: number) => number)[]): (arg0: number) => number;
        function BEZIER(x1: number, y1: number, x2: number, y2: number): (arg0: number) => number;
    }
    /** Leave the current scene, destroy every object that is not persistent, and enter the next scene
     *  - Setting the current scene again restarts it, and no scene leaves the game with none
     *  - The switch happens at once, it can be called from anywhere but a scene's leave; from a Box2D contact callback it
     *    happens once the physics step is done, since Box2D can not make bodies during one, and several calls in one
     *    step, as two fixtures touching spikes make, switch once, to the scene the last one asked for
     *  - Called while a switch destroys the old scene's objects, from an object's destroy or a Box2D endContact, it is
     *    dropped with a warning in debug builds, so the scene the switch was asked for wins
     *  - UI objects and tweens are not objects of the scene and stay, uiSystem.destroyObjects() and tweenStopAll() end them
     *  @param {Scene} [scene] - The scene to enter
     *  @memberof SceneSystem */
    export function setScene(scene?: Scene): void;
    /** Get the current scene
     *  @return {Scene|undefined}
     *  @memberof SceneSystem */
    export function getScene(): Scene | undefined;
    /**
     * LittleJS Parallax Plugin
     * - A background layer that follows the camera by a part of its movement, so it looks far away
     * - Repeats across the view, so a level of any width has a background
     * - Draws mountains by default, or anything a game draws into it
     * @namespace Parallax
     */
    /**
     * A background layer with parallax: an image that follows the camera by a part of its movement and repeats across
     * the view, drawn once into a canvas by a function, mountains when none is given
     * - A far layer has a parallax near 1 and a low renderOrder, a near one a smaller parallax and a higher renderOrder
     * - The image should meet itself at its left and right edges to repeat without a seam, as the mountains do
     * @memberof Parallax
     * @extends CanvasLayer
     * @example
     * // three ranges of mountains, the far ones lighter and slower
     * for (let i = 3; i--;)
     *     new ParallaxLayer(vec2(0, i*2), vec2(40, 20), .9 - i*.2, -1e3 + i,
     *         parallaxMountains(hsl(.6, .3, .7 - i*.2), hsl(.6, .5, .2), i));
     *
     * // or draw your own image into the layer
     * new ParallaxLayer(vec2(), vec2(40, 20), .5, -1e3, (context, size)=>
     * {
     *     context.fillStyle = '#fff';
     *     context.fillRect(size.x/2 - 20, size.y/2 - 20, 40, 40);
     * });
     */
    export class ParallaxLayer extends CanvasLayer {
        /** Create a parallax layer and draw its image
         *  @param {Vector2} [pos] - Where the middle of the image is in the world when the camera is there too
         *  @param {Vector2} [size] - World size of one copy of the image
         *  @param {number|Vector2} [parallax] - How much of the camera's movement it follows, 0 stays with the world
         *    and 1 with the screen, a Vector2 to follow x and y by different amounts
         *  @param {number} [renderOrder] - Low to draw behind the game, far layers lowest
         *  @param {function(OffscreenCanvasRenderingContext2D, Vector2, ParallaxLayer): void} [drawFunction] - Draws
         *    the image, given the canvas context, its size in pixels and the layer; mountains when not given; called
         *    once when the layer is made and on redraw(), not each frame, so it draws with the canvas 2D context, not
         *    the engine's draws like drawTile
         *  @param {Vector2} [canvasSize] - Size of the image in pixels */
        constructor(pos?: Vector2, size?: Vector2, parallax?: number | Vector2, renderOrder?: number, drawFunction?: (arg0: OffscreenCanvasRenderingContext2D, arg1: Vector2, arg2: ParallaxLayer) => void, canvasSize?: Vector2);
        /** @property {Vector2} - How much of the camera's movement it follows on each axis, 0 stays with the world
         *  and 1 with the screen */
        parallax: Vector2;
        /** @property {boolean} - Repeat the image across the view, left and right */
        wrapX: boolean;
        /** @property {boolean} - Repeat the image up and down the view */
        wrapY: boolean;
        /** @property {number} - How much the camera's zoom changes its size on the screen: 1 like the world, 0 not
         *  at all, the same on the screen at any zoom as it is at zoomScale */
        zoomFollow: number;
        /** @property {number} - The camera scale its size is given for, used when zoomFollow is under 1 */
        zoomScale: number;
        /** @property {function(OffscreenCanvasRenderingContext2D, Vector2, ParallaxLayer): void} - Draws the
         *  image, redraw() after changing it */
        drawFunction: (arg0: OffscreenCanvasRenderingContext2D, arg1: Vector2, arg2: ParallaxLayer) => void;
        /** Draw the image again with drawFunction, after changing it or what it draws from */
        redraw(): void;
        zoomFactor(): number;
        /** World size one copy of the image is drawn at now, its size unless zoomFollow is under 1
         *  @return {Vector2} */
        getDrawSize(): Vector2;
        /** Where each copy of the image is drawn now, in the world: one place, or with wrapping every place that
         *  shows in the view
         *  @return {Array<Vector2>} */
        getDrawPositions(): Array<Vector2>;
    }
    /** A draw function for a ParallaxLayer: a range of mountains across the image, shaded from the color of their
     *  peaks down to the color of their feet, that repeats with no seam
     *  @param {Color} [topColor] - Color at the peaks
     *  @param {Color} [bottomColor] - Color at the bottom of the image
     *  @param {number} [seed] - The same seed gives the same mountains, random when not given
     *  @return {function(OffscreenCanvasRenderingContext2D, Vector2): void}
     *  @memberof Parallax */
    export function parallaxMountains(topColor?: Color, bottomColor?: Color, seed?: number): (arg0: OffscreenCanvasRenderingContext2D, arg1: Vector2) => void;
    /**
     * FollowCamera - The 2D camera: follows a target and drives cameraPos, and cameraScale when it has a scale
     * - Smoothing is in seconds, so it comes out the same at any frame rate
     * - A dead zone lets the target move about without the view moving
     * - lookAhead shows more of the way the target is going, sliding across when it turns
     * - boundsMin and boundsMax keep the view over the level, centered where the level is smaller than the view;
     *   they go by the view's size without cameraAngle
     * - Its pos is the middle of the view, before any cameraShake
     * - The debug overlay shows its dead zone, offset, look ahead and bounds, to tune them by eye
     * - The newest camera made drives the view; a game can still change cameraPos in gameUpdatePost for that frame
     * - Destroy it to stop it driving the view, which stays where it was; engineObjectsDestroy removes it as it does any
     *   object, so make a new one after, or set persistent to keep it
     * @extends EngineObject
     * @memberof Camera
     * @example
     * const camera = new FollowCamera(player);
     * camera.lookAhead = vec2(3, 0);   // see further the way the player runs
     * camera.boundsMin = vec2();       // keep the view over the level
     * camera.boundsMax = levelSize;
     */
    export class FollowCamera extends EngineObject {
        /** Make a follow camera, the view goes to its target at once
         *  @param {EngineObject|Vector2} [target] - What to follow, an object or a position
         *  @param {number} [smoothing] - Seconds it takes to close most of the gap, 0 snaps */
        constructor(target?: EngineObject | Vector2, smoothing?: number);
        /** @property {EngineObject|Vector2|undefined} - What it follows; destroyed or undefined, the view holds
         *  @type {EngineObject|Vector2|undefined} */
        target: EngineObject | Vector2 | undefined;
        /** @property {number} - Seconds it takes to close most of the gap to the target, 0 snaps */
        smoothing: number;
        /** @property {Vector2} - Where the target sits from the middle of the view, the view moved by it */
        offset: Vector2;
        /** @property {Vector2} - Size of a box in the middle of the view the target moves in without the view moving */
        deadZone: Vector2;
        /** @property {Vector2} - How much more it shows the way the target goes on each axis, 0 for none */
        lookAhead: Vector2;
        /** @property {number} - How far the target must go back the other way before the look turns, so a jiggle
         *  does not flip it */
        lookAheadTurn: number;
        /** @property {number} - Seconds the look takes to slide across when it turns */
        lookAheadSmoothing: number;
        /** @property {Vector2|undefined} - Lowest corner of the area the view stays in
         *  @type {Vector2|undefined} */
        boundsMin: Vector2 | undefined;
        /** @property {Vector2|undefined} - Highest corner of the area the view stays in, Infinity on an axis leaves
         *  that side open
         *  @type {Vector2|undefined} */
        boundsMax: Vector2 | undefined;
        /** @property {number|undefined} - The cameraScale it eases to, undefined leaves cameraScale to the game
         *  @type {number|undefined} */
        scale: number | undefined;
        /** @property {number} - Seconds the zoom takes to close most of the gap to scale, 0 snaps */
        scaleSmoothing: number;
        cameraNew: boolean;
        cameraSnapped: boolean;
        lookOffset: Vector2;
        lookDirection: Vector2;
        lookTravel: Vector2;
        /** @type {Vector2|undefined} */
        lookFrom: Vector2 | undefined;
        /** @type {EngineObject|Vector2|undefined} */
        lookTarget: EngineObject | Vector2 | undefined;
        /** Make this the camera that drives the view, it starts from where the view is */
        activate(): void;
        /** Start from where the view is, called when it takes over from another camera */
        takeView(): void;
        /** Put it on the target at once, with no easing, for a level start or a teleport; the view goes there too when
         *  this camera is the one driving it */
        snap(): void;
        /** Move toward the target and set the view, called by the camera plugin after the objects update */
        updateCamera(): void;
        getTargetPos(): Vector2 | undefined;
        getFocus(): Vector2 | undefined;
        updateLook(snap?: boolean): undefined;
        inBounds(pos: Vector2): Vector2;
    }
    /** Grid pathfinder using A* with two optional smoothing passes
     *  @memberof PathFinding
     *  @example
     *  // Tile-layer driven (most common):
     *  const pf = new PathFinder(myTileCollisionLayer);
     *  const path = pf.findPath(player.pos, mousePos);
     *
     *  // Bare grid with custom walkability:
     *  const gridFinder = new PathFinder(vec2(50, 50));
     *  gridFinder.isWalkable = (x, y) => myGrid[y*50 + x] === 0;
     */
    export class PathFinder {
        /** Make a path finder over a tile layer or a grid
         *  @param {TileCollisionLayer|Vector2} source - Either a TileCollisionLayer
         *  (size and walkability auto-derived) or a Vector2 grid size (user
         *  overrides isWalkable). */
        constructor(source: TileCollisionLayer | Vector2);
        /** @property {Vector2} - Grid dimensions in tiles
         *  @type {Vector2} */
        size: Vector2;
        /** @property {TileCollisionLayer|undefined} - Tile layer driving walkability, if any
         *  @type {TileCollisionLayer|undefined} */
        tileLayer: TileCollisionLayer | undefined;
        /** @property {number} - A* heuristic multiplier (1 = admissible, higher = greedier) */
        heuristicWeight: number;
        /** @property {number|undefined} - Most A* expansions before giving up, undefined for the number of cells,
         *  so a search always finishes; a lower one caps the time a search takes, see searchGaveUp
         *  @type {number|undefined} */
        maxLoop: number | undefined;
        /** @property {boolean} - True when the last search stopped at maxLoop with no path, so it gave up rather
         *  than that there is no way through */
        searchGaveUp: boolean;
        /** @property {boolean} - If true, post-process paths with two-pass smoothing */
        smoothPath: boolean;
        /** @property {boolean} - If true, draw debug visualization during findPath */
        debug: boolean;
        /** @property {number} - Debug primitive lifetime in seconds (0 disables drawing) */
        debugTime: number;
        /** @property {Array<PathFinderNode>} - Flat row-major array of size.x*size.y nodes
         *  @type {Array<PathFinderNode>} */
        nodes: Array<PathFinderNode>;
        /** @private */
        private nodeDataBuilt;
        /** @private */
        private collisionScratch;
        /** @type {Array<PathFinderNode>}
         *  @private */
        private searchNodes;
        /** Default walkability: if a tile layer was provided, returns true when the
         *  cell has no solid (positive) collision data, so negative data is open
         *  like it is to the engine's collision; otherwise returns true. Override on
         *  the instance or via a subclass.
         *  @param {number} x - Tile x
         *  @param {number} y - Tile y
         *  @return {boolean} */
        isWalkable(x: number, y: number): boolean;
        /** Default extra cost for stepping on a cell. Returns 0 (free) by default.
         *  Override to add cost-weighted terrain (mud, swamp, etc); returning nothing for a cell is a cost of 0, so
         *  `if (mud) return 3;` is enough; a cell a path must not cross is blocked by isWalkable, and a cost of
         *  Infinity blocks it too
         *  @param {number} x - Tile x
         *  @param {number} y - Tile y
         *  @return {number} */
        getCost(x: number, y: number): number;
        /** Get the node at tile coords, or null if out of bounds or not whole numbers
         *  @param {number} x
         *  @param {number} y
         *  @return {PathFinderNode|null} */
        getNode(x: number, y: number): PathFinderNode | null;
        /** Convert a world-space position to integer tile coords (no clamping)
         *  @param {Vector2} worldPos
         *  @return {Vector2} */
        worldToTile(worldPos: Vector2): Vector2;
        /** Convert integer tile coords to the world-space center of that tile
         *  @param {number} x
         *  @param {number} y
         *  @return {Vector2} */
        tileToWorld(x: number, y: number): Vector2;
        /** Reset all nodes and re-populate walkable / cost / posWorld from the
         *  current isWalkable / getCost overrides. Called at the start of
         *  findPath; call it directly before searches made with rebuild=false. */
        buildNodeData(): void;
        /** Core A* search loop. Expects buildNodeData() to have been called first.
         *  Marks node.parent for path reconstruction. Returns true if endNode was
         *  reached; false on disconnected goal or maxLoop exhaustion, which sets searchGaveUp.
         *  @param {PathFinderNode} startNode
         *  @param {PathFinderNode} endNode
         *  @return {boolean}
         *  @private */
        private aStarSearch;
        /** Find the clear (walkable, zero-cost) node closest to the given world
         *  position. Spirals outward in expanding boxes until a clear node is
         *  found or the search range is exhausted. Useful for snapping a click
         *  or NPC spawn position to the nearest open tile.
         *
         *  By default, calls `buildNodeData()` first so it works correctly on a
         *  fresh PathFinder. If you're calling it many times in a row with
         *  unchanged walkability, pass `rebuild=false` and call `buildNodeData()`
         *  once externally to avoid redundant work.
         *  @param {Vector2} worldPos
         *  @param {number} [searchRange] - Max box-radius in tiles
         *  @param {boolean} [rebuild] - Whether to call buildNodeData first
         *  @return {PathFinderNode|null} */
        getNearestClearNode(worldPos: Vector2, searchRange?: number, rebuild?: boolean): PathFinderNode | null;
        /** Smooth a node path by removing redundant turns and tightening corners
         *  where a grid-aligned diagonal is clear. Modifies the path in place.
         *  Stays on the grid — does not introduce off-tile-center points.
         *  Port of ShortenPath() in pathFinding.cpp.
         *  @param {PathFinderNode[]} path
         *  @private */
        private smoothPathCorners;
        /** Smooth a node path via line-of-sight ("string pulling"). Walks the
         *  input path collapsing runs of nodes into straight segments whenever
         *  isLineClear permits, so the result can leave grid centers and cut
         *  cleanly across open spaces.
         *
         *  A node with a cost is kept, and a shortcut only runs between clear
         *  nodes: isLineClear passes only through clear cells, so a straight line
         *  it accepts costs no more than the grid path it replaces.
         *
         *  Replaces the port of ShortenPath2() in pathFinding.cpp, which could
         *  add a segment it had not checked.
         *  @param {PathFinderNode[]} path
         *  @private */
        private smoothPathStringPull;
        /** Drop any middle node that lies exactly on the line through its two
         *  neighbors. Backstop for the smoothing passes — the corners pass
         *  intentionally keeps truly-straight runs, and the string-pulling pass
         *  falls back to the next node where no longer line is clear, so it can
         *  leave 3+ collinear nodes in some edge cases.
         *  @param {PathFinderNode[]} path
         *  @private */
        private dropCollinearNodes;
        /** Lookup helper: true when the node at tile coords (x, y) is in-bounds
         *  and clear (walkable, zero-cost). Used by isLineClear's hot path.
         *  @param {number} x
         *  @param {number} y
         *  @return {boolean}
         *  @private */
        private isNodeClear;
        /** Check that the line between two tile-coord endpoints stays entirely
         *  inside walkable, zero-cost cells. Stricter than just sampling along
         *  the line — it also checks the diagonal-corner-adjacent cells so the
         *  line can never "scrape past" a wall corner.
         *
         *  Both endpoints must themselves be clear (asserted in debug). Port of
         *  CheckLine() in pathFinding.cpp.
         *  @param {Vector2} startPos - Tile coords
         *  @param {Vector2} endPos - Tile coords
         *  @return {boolean}
         *  @private */
        private isLineClear;
        /** Find a path from startPos to endPos in world space. Returns an array
         *  of world-space Vector2 points; empty array if no path exists.
         *
         *  Start and end are snapped to the nearest walkable tile (a costed one
         *  counts), within 10 tiles. Intermediate points are tile centers unless the
         *  string-pulling smoothing pass moves them off-grid.
         *
         *  By default, calls `buildNodeData()` first, which asks isWalkable and
         *  getCost about every cell. When finding many paths with unchanged
         *  walkability, pass `rebuild=false` and call `buildNodeData()` once
         *  externally; the paths found are the same.
         *  @param {Vector2} startPos - World-space start
         *  @param {Vector2} endPos - World-space end
         *  @param {boolean} [rebuild] - Whether to call buildNodeData first
         *  @return {Vector2[]} */
        findPath(startPos: Vector2, endPos: Vector2, rebuild?: boolean): Vector2[];
    }
    /** A single grid cell tracked by the pathfinder. Allocated once per cell at
     *  PathFinder construction; reset (not reallocated) at the start of every
     *  findPath call.
     *  @memberof PathFinding */
    export class PathFinderNode {
        /** Make the node of a grid cell, as PathFinder does for each
         *  @param {number} x - Tile x
         *  @param {number} y - Tile y */
        constructor(x: number, y: number);
        /** @property {Vector2} - Tile coords (integer) */
        pos: Vector2;
        /** @property {Vector2} - World-space center of this tile (set by buildNodeData) */
        posWorld: Vector2;
        /** @property {boolean} - True if this cell is passable (set by buildNodeData) */
        walkable: boolean;
        /** @property {number} - Extra cost added to A* G-score for stepping on this cell */
        cost: number;
        /** @property {number} - A* G-score: actual cost from start to this node */
        g: number;
        /** @property {number} - A* F-score: G + heuristic */
        f: number;
        /** @property {number} - A* heuristic: the estimated cost left to the goal, breaks ties between equal F */
        h: number;
        /** @property {PathFinderNode|null} - Parent for path reconstruction
         *  @type {PathFinderNode|null} */
        parent: PathFinderNode | null;
        /** @property {boolean} - In the A* open list */
        isOpen: boolean;
        /** @property {boolean} - In the A* closed list */
        isClosed: boolean;
        /** @property {number} - Where it is in the A* open list's heap, while open */
        heapIndex: number;
        /** Clear what a search left on this node, keeping walkable and cost */
        resetSearch(): void;
        /** Reset per-search state and walkability (called by buildNodeData) */
        reset(): void;
        /** True if walkable and not blocked by cost
         *  @return {boolean} */
        isClear(): boolean;
    }
    /** Options for a tweak
     *  @typedef {Object} TweakOptions
     *  @property {number} [min] - Lowest value on the slider, the slider shows when min and max are both set; a value
     *  typed lower is raised to it
     *  @property {number} [max] - Highest value on the slider, and a value typed higher is lowered to it
     *  @property {number} [step] - Step for the slider and number box, a thousandth of the range by default
     *  @property {string} [label] - Name to show in place of the path, and the name it is saved by with an object
     *  @property {object} [object] - Object the path is a field of, in place of a global, for an ES module game
     *  @memberof Tweakables */
    /** Add a value to the tweakables panel, so it can be changed while the game runs
     *  - The path is the name of a global, or a dotted path to a field on one like 'player.speed'
     *  - Only globals of a script can be found by name, an ES module game passes the object its values are on
     *  - Its type comes from the value it has now: a number, boolean, Color, Vector2 or Vector3
     *  - Call it after the value is set, at the end of gameInit
     *  - Adding the same path again keeps its row and brings its tweaked value back, for an object made again;
     *    with the object option it is known by its label, so two objects with the same field need their own labels
     *  - Does nothing in release builds
     *  @param {string} path - Name of a global, or a dotted path to a field on one or on the object option
     *  @param {TweakOptions} [options]
     *  @memberof Tweakables
     *  @example
     *  tweak('jumpSpeed', {min: 0, max: 1});
     *  tweak('skyColor');
     *  tweak('player.size', {label: 'Player Size'});
     *  tweak('speed', {object: settings}); // settings.speed, in an ES module */
    export function tweak(path: string, options?: TweakOptions): void;
    /** Add a divider to the tweakables panel, with a label for the tweaks after it
     *  - Does nothing in release builds
     *  @param {string} [label]
     *  @memberof Tweakables */
    export function tweakDivider(label?: string): void;
    /** Add a button to the tweakables panel that calls a function, like one to restart the level
     *  - Adding the same label again replaces its function
     *  - Does nothing in release builds
     *  @param {string} label
     *  @param {function():void} callback
     *  @memberof Tweakables
     *  @example
     *  tweakButton('Restart', restartLevel); */
    export function tweakButton(label: string, callback: () => void): void;
    /** Add the engine settings a game most often tunes to the tweakables panel:
     *  gravity, timeScale, cameraScale and soundVolume, under an Engine divider
     *  - They are changed through their setters, so this works in the ES module build too
     *  - Does nothing in release builds
     *  @memberof Tweakables */
    export function tweakEngineDefaults(): void;
    /**
     * LittleJS 3D Math Plugin
     * - Vector3 and Matrix4 for 3D games and plugins
     * - Right handed, Y up, angles in radians
     * - Used by the Render3D plugin, but has no rendering dependencies
     * @namespace Math3D
     */
    /**
     * Create a 3D vector, can take 0, 1, 2 or 3 numbers
     * - vec3() is zero, vec3(s) fills all three, vec3(x, y) sets z to 0
     * @param {number} [x]
     * @param {number} [y]
     * @param {number} [z]
     * @return {Vector3}
     * @memberof Math3D
     */
    export function vec3(x?: number, y?: number, z?: number): Vector3;
    /**
     * Check if the object is a valid Vector3, a type guard in TypeScript
     *  - One with a component that is not a number is not valid and reads as not one, and TypeScript takes it as not
     *    one in the else branch too
     * @param {any} v
     * @return {v is Vector3}
     * @memberof Math3D
     */
    export function isVector3(v: any): v is Vector3;
    /**
     * Returns a random Vector3 of a given length, pointing any direction evenly, or within a cone around +Y
     * @param {number} [length]
     * @param {number} [coneAngle] - Half angle of the cone around +Y in radians, PI is every direction
     * @return {Vector3}
     * @memberof Math3D
     */
    export function randVector3(length?: number, coneAngle?: number): Vector3;
    /**
     * Returns a random Vector3 inside a sphere, spread evenly through its volume, the 3D twin of randInCircle
     * @param {number} [radius]
     * @param {number} [minRadius] - Leave a hollow middle this big
     * @return {Vector3}
     * @memberof Math3D
     */
    export function randInSphere(radius?: number, minRadius?: number): Vector3;
    /**
     * 3D Vector object, right handed with Y up
     * - Methods return new vectors except set and setFrom
     * @memberof Math3D
     * @example
     * const a = vec3(1, 2, 3);
     * const b = a.add(vec3(0, 1, 0)).normalize();
     */
    export class Vector3 {
        /** Create a 3D vector
         *  @param {number} [x]
         *  @param {number} [y]
         *  @param {number} [z] */
        constructor(x?: number, y?: number, z?: number);
        /** @property {number} - X axis location */
        x: number;
        /** @property {number} - Y axis location */
        y: number;
        /** @property {number} - Z axis location */
        z: number;
        /** Sets values of this vector and returns self
         *  @param {number} [x]
         *  @param {number} [y]
         *  @param {number} [z]
         *  @return {Vector3} */
        set(x?: number, y?: number, z?: number): Vector3;
        /** Copies the values of another vector into this one and returns self
         *  @param {Vector3} v
         *  @return {Vector3} */
        setFrom(v: Vector3): Vector3;
        /** Returns a new vector that is a copy of this
         *  @return {Vector3} */
        copy(): Vector3;
        /** Returns a copy of this vector plus the vector passed in
         *  @param {Vector3} v
         *  @return {Vector3} */
        add(v: Vector3): Vector3;
        /** Returns a copy of this vector minus the vector passed in
         *  @param {Vector3} v
         *  @return {Vector3} */
        subtract(v: Vector3): Vector3;
        /** Returns a copy of this vector times the vector passed in
         *  @param {Vector3} v
         *  @return {Vector3} */
        multiply(v: Vector3): Vector3;
        /** Returns a copy of this vector divided by the vector passed in
         *  @param {Vector3} v
         *  @return {Vector3} */
        divide(v: Vector3): Vector3;
        /** Returns a copy of this vector scaled by the number passed in
         *  @param {number} s
         *  @return {Vector3} */
        scale(s: number): Vector3;
        /** Returns the length of this vector
         *  @return {number} */
        length(): number;
        /** Returns the length of this vector squared
         *  @return {number} */
        lengthSquared(): number;
        /** Returns a copy of this vector reflected by a surface normal
         *  @param {Vector3} normal - Surface normal, should be normalized
         *  @param {number} [restitution] - How much to bounce, 1 is a perfect bounce, 0 slides along the surface
         *  @return {Vector3} */
        reflect(normal: Vector3, restitution?: number): Vector3;
        /** Returns the distance from this vector to the vector passed in
         *  @param {Vector3} v
         *  @return {number} */
        distance(v: Vector3): number;
        /** Returns the distance squared from this vector to the vector passed in
         *  @param {Vector3} v
         *  @return {number} */
        distanceSquared(v: Vector3): number;
        /** Returns a new vector in the same direction with the length passed in, zero stays zero
         *  @param {number} [length]
         *  @return {Vector3} */
        normalize(length?: number): Vector3;
        /** Returns a new vector clamped to the length passed in
         *  @param {number} [length]
         *  @return {Vector3} */
        clampLength(length?: number): Vector3;
        /** Returns the dot product of this vector and the vector passed in
         *  @param {Vector3} v
         *  @return {number} */
        dot(v: Vector3): number;
        /** Returns a vector at right angles to both this and the one passed in
         *  @param {Vector3} v
         *  @return {Vector3} */
        cross(v: Vector3): Vector3;
        /** Returns a new vector interpolated between this and the vector passed in, percent is clamped to 0-1
         *  @param {Vector3} v
         *  @param {number} percent
         *  @return {Vector3} */
        lerp(v: Vector3, percent: number): Vector3;
        /** Returns a new vector turned around an axis, counter clockwise when the axis points at you
         *  @param {Vector3} axis - Unit length
         *  @param {number} angle - Radians
         *  @return {Vector3} */
        rotate(axis: Vector3, angle: number): Vector3;
        /** Returns a new vector turned around the X axis, the way a positive pitch in rotation3D turns things
         *  @param {number} angle - Radians
         *  @return {Vector3} */
        rotateX(angle: number): Vector3;
        /** Returns a new vector turned around the Y axis, the way a positive yaw in rotation3D turns things
         *  @param {number} angle - Radians
         *  @return {Vector3} */
        rotateY(angle: number): Vector3;
        /** Returns a new vector turned around the Z axis, the way a positive roll in rotation3D turns things
         *  @param {number} angle - Radians
         *  @return {Vector3} */
        rotateZ(angle: number): Vector3;
        /** Returns a new vector with the absolute value of each component
         *  @return {Vector3} */
        abs(): Vector3;
        /** Returns a new vector with each component floored
         *  @return {Vector3} */
        floor(): Vector3;
        /** Returns a new vector with each component rounded
         *  @return {Vector3} */
        round(): Vector3;
        /** Returns a new vector snapped down to a grid, grid is the number of steps per unit like Vector2.snap
         *  @param {number} grid - Snap steps per unit, 2 snaps to halves
         *  @return {Vector3} */
        snap(grid: number): Vector3;
        /** Returns this point transformed by a matrix, translation included
         *  @param {Matrix4} matrix
         *  @return {Vector3} */
        transform(matrix: Matrix4): Vector3;
        /** Returns this direction transformed by a matrix, rotation and scale only
         *  @param {Matrix4} matrix
         *  @return {Vector3} */
        transformDirection(matrix: Matrix4): Vector3;
        /** Checks if this is a valid vector
         *  @return {boolean} */
        isValid(): boolean;
        /** Returns a string representation of this vector for debugging
         *  @param {number} [digits] - Number of digits to display
         *  @return {string} */
        toString(digits?: number): string;
    }
    /**
     * 4x4 transform matrix for moving, rotating and scaling points in 3D
     * - Static builders like Matrix4.translation return a new matrix
     * - Methods on a matrix change it in place and return it, so calls can chain
     * - a.multiply(b) means b happens first, then a
     * - Stored the way WebGL wants it, so it can be sent to a shader as is
     * @memberof Math3D
     * @example
     * const m = buildMatrix(vec3(0, 1, 0), vec3(0, PI/2, 0)); // rotate then move up
     * const p = m.transformPoint(vec3(1, 0, 0));
     */
    export class Matrix4 {
        /** Returns a new identity matrix
         *  @return {Matrix4} */
        static identity(): Matrix4;
        /** Returns a new translation matrix
         *  @param {Vector3} v
         *  @return {Matrix4} */
        static translation(v: Vector3): Matrix4;
        /** Returns a rotation matrix, rolled first, then pitched, then yawed
         *  @param {Vector3} euler - vec3(pitch, yaw, roll) in radians
         *  @param {Matrix4} [matrix] - Written into instead of a new one, for a loop that builds many
         *  @return {Matrix4} */
        static rotation(euler: Vector3, matrix?: Matrix4): Matrix4;
        /** Returns a new scale matrix
         *  @param {Vector3} v
         *  @return {Matrix4} */
        static scaling(v: Vector3): Matrix4;
        /** Returns a new perspective projection, camera looks down -Z
         *  @param {number} fov - Vertical field of view in radians
         *  @param {number} aspect - Width divided by height
         *  @param {number} near - Closest visible distance
         *  @param {number} far - Furthest visible distance, Infinity is allowed
         *  @return {Matrix4} */
        static perspective(fov: number, aspect: number, near: number, far: number): Matrix4;
        /** Returns a new orthographic projection, camera looks down -Z
         *  @param {number} left - Edge of the visible box
         *  @param {number} right - Edge of the visible box
         *  @param {number} bottom - Edge of the visible box
         *  @param {number} top - Edge of the visible box
         *  @param {number} near - Closest visible distance
         *  @param {number} far - Furthest visible distance, Infinity is not allowed here
         *  @return {Matrix4} */
        static orthographic(left: number, right: number, bottom: number, top: number, near: number, far: number): Matrix4;
        /** Returns the transform of something at eye turned to face target
         *  - Invert it to get a view matrix for a camera there
         *  @param {Vector3} eye
         *  @param {Vector3} target
         *  @param {Vector3} [up]
         *  @return {Matrix4} */
        static lookAt(eye: Vector3, target: Vector3, up?: Vector3): Matrix4;
        /** Create a matrix, identity by default
         *  @param {Float32Array|Array<number>} [m] - 16 column major values */
        constructor(m?: number[] | Float32Array);
        /** @property {Float32Array} - The 16 column major values */
        m: Float32Array;
        /** Returns a new matrix that is a copy of this
         *  @return {Matrix4} */
        copy(): Matrix4;
        /** Multiply this matrix by another and return this, the other happens first
         *  @param {Matrix4} matrix
         *  @return {Matrix4} */
        multiply(matrix: Matrix4): Matrix4;
        /** Append a translation, returns self
         *  @param {Vector3} v
         *  @return {Matrix4} */
        translate(v: Vector3): Matrix4;
        /** Append a rotation, returns self
         *  @param {Vector3} euler - vec3(pitch, yaw, roll) in radians
         *  @return {Matrix4} */
        rotate(euler: Vector3): Matrix4;
        /** Append a scale, returns self
         *  @param {Vector3} v
         *  @return {Matrix4} */
        scale(v: Vector3): Matrix4;
        /** Transpose this matrix in place, returns self
         *  @return {Matrix4} */
        transpose(): Matrix4;
        /** Flip this matrix so it undoes itself, returns this and does nothing if it cannot be inverted
         *  @return {Matrix4} */
        invert(): Matrix4;
        /** Transform a point, translation included
         *  @param {Vector3} v
         *  @return {Vector3} */
        transformPoint(v: Vector3): Vector3;
        /** Transform a direction, rotation and scale only
         *  @param {Vector3} v
         *  @return {Vector3} */
        transformDirection(v: Vector3): Vector3;
        /** Returns the translation part of this matrix
         *  @return {Vector3} */
        getTranslation(): Vector3;
        /** Returns the determinant of the rotation and scale part: negative when the matrix mirrors, 0 when it flattens a
         *  shape and has no inverse
         *  @return {number} */
        determinant(): number;
        /** Returns the scale part of this matrix, the length of each axis; a mirroring matrix shows as a negative x
         *  @return {Vector3} */
        getScale(): Vector3;
        /** Returns the rotation part of this matrix as vec3(pitch, yaw, roll), the angles Matrix4.rotation builds it from
         *  - The scale is divided out first, so it works on a full transform
         *  - A matrix with shear, from a scaled parent with a turned child, has no exact answer and gets the nearest
         *  @return {Vector3} */
        getRotation(): Vector3;
        /** Returns a string representation of this matrix for debugging
         *  @return {string} */
        toString(): string;
    }
    /**
     * Ray3D - A start point and a direction, what screenToRay returns and the raycast helpers take
     * - The direction need not be unit length, the distances that come back are in units of it
     * @memberof Math3D
     * @example
     * const ray = render3D.screenToRay(mousePosScreen);
     * const distance = raycastPlane(ray, vec3(), vec3(0, 1, 0));
     * if (distance !== undefined)
     *     ball.pos3D = ray.getPosition(distance);
     */
    export class Ray3D {
        /** Create a ray
         *  @param {Vector3} [origin]
         *  @param {Vector3} [direction] - Defaults to -Z, forward */
        constructor(origin?: Vector3, direction?: Vector3);
        /** @property {Vector3} - Where the ray starts */
        origin: Vector3;
        /** @property {Vector3} - Which way it goes */
        direction: Vector3;
        /** Returns the point a distance along the ray
         *  @param {number} distance - What the raycast helpers return
         *  @return {Vector3} */
        getPosition(distance: number): Vector3;
        /** Returns a new ray that is a copy of this
         *  @return {Ray3D} */
        copy(): Ray3D;
    }
    /**
     * Build a transform for an object from its position, rotation and scale
     * - A point is scaled first, then rotated, then moved, which is what you want for a game object
     * @param {Vector3} [pos]
     * @param {Vector3} [rotation] - vec3(pitch, yaw, roll) in radians
     * @param {Vector3} [scale]
     * @param {Matrix4} [matrix] - Written into instead of a new one, for a loop that builds many
     * @return {Matrix4}
     * @memberof Math3D
     */
    export function buildMatrix(pos?: Vector3, rotation?: Vector3, scale?: Vector3, matrix?: Matrix4): Matrix4;
    /**
     * Check if a point is inside a box, boundary is inclusive
     * @param {Vector3} point
     * @param {Vector3} pos - Center of the box
     * @param {Vector3} size - Full size of the box
     * @param {Vector3} [rotation] - How the box is turned, upright when left out
     * @return {boolean}
     * @memberof Math3D
     */
    export function isPointInBox3D(point: Vector3, pos: Vector3, size: Vector3, rotation?: Vector3): boolean;
    /**
     * Check if two boxes are overlapping, touching edges do not overlap
     * @param {Vector3} posA
     * @param {Vector3} sizeA - Full size of box A
     * @param {Vector3} posB
     * @param {Vector3} [sizeB] - Full size of box B, zero for a point
     * @param {Vector3} [rotationA] - How box A is turned, upright when left out
     * @param {Vector3} [rotationB] - How box B is turned
     * @return {boolean}
     * @memberof Math3D
     */
    export function isOverlapping3D(posA: Vector3, sizeA: Vector3, posB: Vector3, sizeB?: Vector3, rotationA?: Vector3, rotationB?: Vector3): boolean;
    /**
     * Returns the vector to move sphere A by so it no longer overlaps sphere B, or undefined
     * @param {Vector3} posA
     * @param {number} radiusA
     * @param {Vector3} posB
     * @param {number} radiusB
     * @return {Vector3|undefined}
     * @memberof Math3D
     */
    export function collideSphereSphere(posA: Vector3, radiusA: number, posB: Vector3, radiusB: number): Vector3 | undefined;
    /**
     * Returns the vector to move a sphere out of a box, or undefined
     * @param {Vector3} pos - Sphere center
     * @param {number} radius
     * @param {Vector3} boxPos
     * @param {Vector3} boxSize - Full size of the box
     * @param {Vector3} [boxRotation] - How the box is turned, upright when left out
     * @return {Vector3|undefined}
     * @memberof Math3D
     */
    export function collideSphereBox(pos: Vector3, radius: number, boxPos: Vector3, boxSize: Vector3, boxRotation?: Vector3): Vector3 | undefined;
    /**
     * Returns the vector to move a sphere back inside an axis aligned box, or undefined when it is all inside
     * - The inside out twin of collideSphereBox, for keeping things in a room or an arena
     * - A sphere too big for the box on some axis is held at the middle of it on that axis
     * @param {Vector3} pos - Sphere center
     * @param {number} radius
     * @param {Vector3} boxPos
     * @param {Vector3} boxSize - Full size of the box
     * @return {Vector3|undefined}
     * @memberof Math3D
     */
    export function collideSphereInBox(pos: Vector3, radius: number, boxPos: Vector3, boxSize: Vector3): Vector3 | undefined;
    /**
     * Returns the vector to move a sphere out of a vertical cylinder, or undefined
     * @param {Vector3} pos - Sphere center
     * @param {number} radius
     * @param {Vector3} cylinderPos
     * @param {number} cylinderRadius
     * @param {number} cylinderHeight - Full height along Y
     * @return {Vector3|undefined}
     * @memberof Math3D
     */
    export function collideSphereCylinder(pos: Vector3, radius: number, cylinderPos: Vector3, cylinderRadius: number, cylinderHeight: number): Vector3 | undefined;
    /**
     * Returns the vector to move box A by so it no longer overlaps box B, the shortest way out, or undefined
     * - The 3D twin of collideBoxBox
     * - Turned boxes are tested by the separating axis test, the push is along the direction they overlap least on
     * @param {Vector3} posA
     * @param {Vector3} sizeA - Full size of box A
     * @param {Vector3} posB
     * @param {Vector3} sizeB - Full size of box B
     * @param {Vector3} [rotationA] - How box A is turned, upright when left out
     * @param {Vector3} [rotationB] - How box B is turned
     * @return {Vector3|undefined}
     * @memberof Math3D
     */
    export function collideBoxBox3D(posA: Vector3, sizeA: Vector3, posB: Vector3, sizeB: Vector3, rotationA?: Vector3, rotationB?: Vector3): Vector3 | undefined;
    /**
     * Returns the distance along the ray to the first intersection with a sphere, or undefined
     * - The hit is ray.getPosition(distance), a direction that is not unit length scales the distance
     * - A ray starting inside the sphere is already there, so it gets back 0
     * @param {Ray3D} ray
     * @param {Vector3} pos - Sphere center
     * @param {number} radius
     * @return {number|undefined}
     * @memberof Math3D
     */
    export function raycastSphere(ray: Ray3D, pos: Vector3, radius: number): number | undefined;
    /**
     * Returns the distance along the ray to a plane, or undefined if parallel or behind
     * - The hit is ray.getPosition(distance), a direction that is not unit length scales the distance
     * @param {Ray3D} ray
     * @param {Vector3} planePos
     * @param {Vector3} planeNormal
     * @return {number|undefined}
     * @memberof Math3D
     */
    export function raycastPlane(ray: Ray3D, planePos: Vector3, planeNormal: Vector3): number | undefined;
    /**
     * Returns the distance along the ray to the first intersection with a box, or undefined
     * - The hit is ray.getPosition(distance), a direction that is not unit length scales the distance
     * - A ray starting inside the box is already there, so it gets back 0
     * @param {Ray3D} ray
     * @param {Vector3} pos - Center of the box
     * @param {Vector3} size - Full size of the box
     * @param {Vector3} [rotation] - How the box is turned, upright when left out
     * @return {number|undefined}
     * @memberof Math3D
     */
    export function raycastBox(ray: Ray3D, pos: Vector3, size: Vector3, rotation?: Vector3): number | undefined;
    /**
     * LittleJS 3D Rendering Plugin
     * - Adds a 3D scene that draws into the same WebGL canvas as the 2D game
     * - Call new Render3DPlugin() in gameInit, then move render3D.camera and make EngineObject3D objects
     * - EngineObject3D is an EngineObject with a 3D position, rotation and mesh
     * - The 3D scene draws under the 2D sprites, so HUD and text land on top
     * - Lighting is the sun plus ambient, with optional extra lights, fog and shadows
     * - Any object or draw can bring its own Shader, a mainImage snippet the lighting then applies to, and a
     *   mainNormal in it bends the normal the lighting uses
     * - Meshes and the basic builders are in render3dMesh.js, EngineObject3D, instancing and lights in
     *   render3dObject.js, both right after this one; the other builders, terrain, particles, camera controls and the
     *   OBJ loader are in the Render3D Extras plugin, which goes after those
     * - Requires the Math3D plugin
     * @namespace Render3D
     */
    /** Global Render3D plugin object
     *  @type {Render3DPlugin}
     *  @memberof Render3D */
    export let render3D: Render3DPlugin;
    /**
     * Render3D Plugin - The 3D renderer, camera, lights, shadows and fog
     * - There is one of these, in the global render3D
     * - It draws the 3D scene before gameRender, so 2D drawing lands on top
     * - Set renderAfter2D to draw the 3D scene over the 2D scene instead
     * - Settings like lighting and specular are read as each thing draws
     * - Every object sets them from its own flags, so you rarely touch them
     * @memberof Render3D
     * @example
     * new Render3DPlugin;
     * render3D.camera.pos = vec3(0, 5, 10);
     * render3D.camera.lookAt(vec3());
     * new EngineObject3D(vec3(), buildBox());
     */
    export class Render3DPlugin {
        /** @type {Render3DDrawState} */
        drawState: Render3DDrawState;
        /** @property {number} - Goes up when a draw state field changes, so a batch sees at a glance that none did */
        stateVersion: number;
        /** @property {Camera3D} - The camera */
        camera: Camera3D;
        /** @property {Vector3} - Direction toward the sun, where its light comes from, like a directional Light3D;
         *  read at each draw, and any length will do, the shading and the shadows normalize it themselves;
         *  the sun is the one light that casts shadows */
        sunDirection: Vector3;
        /** @property {Color} - Sunlight color */
        sunColor: Color;
        /** @property {Color} - Ambient light color, from above when ambientGroundColor is set */
        ambientColor: Color;
        /** @property {Color|undefined} - Ambient light from below: set, the ambient blends from this on faces pointing
         *  down to ambientColor on faces pointing up, the way a sky and a ground light a scene; setSky sets both from
         *  its colors
         *  @type {Color|undefined} */
        ambientGroundColor: Color | undefined;
        /** @property {Color|undefined} - Fog color, uses canvasClearColor when undefined
         *  @type {Color|undefined} */
        fogColor: Color | undefined;
        /** @property {number} - Distance from the camera where fog starts */
        fogStart: number;
        /** @property {number} - Distance from the camera where fog is total, 0 disables fog */
        fogEnd: number;
        /** @property {boolean} - Measure fog by depth along the view instead of distance from the camera, so fog is
         *  even across the screen like a classic depth fog; the fade below is measured the same way */
        fogDepth: boolean;
        /** @property {number} - Where see through draws start to fade to transparent, measured like the fog */
        fogFadeStart: number;
        /** @property {number} - Where see through draws are fully transparent, 0 turns the fade off; distant things
         *  melt into a sky or backdrop drawn behind them instead of into the fog color */
        fogFadeEnd: number;
        /** @property {Vector3} - Added to the velocity3D of every object with a mass each frame, scaled by its
         *  gravityScale; sync2D objects use the 2D gravity */
        gravity: Vector3;
        /** @property {number|HeightMap|function(number, number): number} - Floor for objects with a softShadow: a
         *  height, a HeightMap, or (x, z) => y
         *  @type {number|HeightMap|function(number, number): number} */
        softShadowHeight: number | HeightMap | ((arg0: number, arg1: number) => number);
        /** @property {boolean} - Default for every builder's smooth argument: true for smooth vertex normals, false for
         *  flat faces */
        smoothShading: boolean;
        /** @property {boolean} - Draw the camera's depth into a texture each frame for post processing:
         *  PostProcessPlugin hands it to its shader as iChannel2, read with sceneDepth(uv); off by default and free
         *  when off, on it draws the solid objects of the default layer once more, depth only */
        depthTexture: boolean;
        /** @property {boolean} - Cast real shadows from the sun, off by default and free when off */
        shadows: boolean;
        /** @property {number} - How far a sound played with playSound is heard when it was made with no range of
         *  its own, in world units; further than the 2D soundDefaultRange, a 3D world is bigger */
        soundDefaultRange: number;
        /** @property {number} - Size of the shadow map in pixels, bigger is sharper and slower */
        shadowMapSize: number;
        /** @property {Light3D|undefined} - A spotlight, a Light3D with a coneAngle, to cast the shadows in place
         *  of the sun, a flashlight in the dark: the shadow map looks down its cone, as far as its radius, and the
         *  sun still lights the scene but casts none; undefined for the sun, as is a light that is off or has no cone
         *  @type {Light3D|undefined} */
        shadowLight: Light3D | undefined;
        /** @property {number} - World size the shadow map covers around shadowCenter, smaller is sharper; it is a
         *  square facing the light, so it turns as the light does, and about 1.5 times an area's width covers it from
         *  any angle */
        shadowRange: number;
        /** @property {Vector3|undefined} - Center of the shadowed area, read each frame, undefined follows the camera
         *  @type {Vector3|undefined} */
        shadowCenter: Vector3 | undefined;
        /** @property {number} - Stops surfaces shadowing themselves, raise for speckles, lower if shadows drift off;
         *  a share of the shadow map's depth, twice shadowRange for the sun and a spotlight's radius, so the gap behind
         *  a caster grows with the range as the map's texels do, and the speckles they make stay away */
        shadowBias: number;
        /** @property {number} - How much to blur the shadow edges */
        shadowSoftness: number;
        /** @property {Function|undefined} - Draw solid world here, it runs again for shadows so only draw in it
         *  @type {Function|undefined} */
        onRenderOpaque: Function | undefined;
        /** @property {Function|undefined} - Draw see through things here, like glows, billboards and soft shadows
         *  @type {Function|undefined} */
        onRenderTransparent: Function | undefined;
        /** @property {Mesh|undefined} - Sky dome from buildSky or setSky, drawn around the camera behind everything;
         *  it sits between the clip planes, so an orthographic view wider than about (near + far) across leaves its
         *  corners the clear color: a far plane further out, a sky box or a clear color of the sky's suits one
         *  @type {Mesh|undefined} */
        sky: Mesh | undefined;
        /** @property {CubeMap|undefined} - A cube map drawn as the sky, behind everything, in place of the sky dome;
         *  an orthographic camera looks the same way through every pixel, so it sees one color of it; fog fades to
         *  fogColor, not to the sky box, so with fog set fogColor to its horizon's color
         *  @type {CubeMap|undefined} */
        skyBox: CubeMap | undefined;
        /** @property {CubeMap|undefined} - The world around, what reflective surfaces reflect: an object's
         *  reflectivity says how much and its shininess how sharp, the same shininess that tightens its highlight:
         *  10000 a mirror, 1000 polished, 10 a wide blur; undefined reflects the sky's colors as setSky gave them; a cube map holds GPU
         *  memory until its dispose(), so one made again and again, as for a sky that changes, disposes the one it
         *  replaces, or a captured one is captured into again
         *  @type {CubeMap|undefined} */
        environment: CubeMap | undefined;
        /** @property {boolean} - Draw the 3D scene on top of the 2D scene instead of under it */
        renderAfter2D: boolean;
        /** @property {boolean} - Draw see through things far to near so they blend correctly */
        sortTransparent: boolean;
        /** @property {boolean} - Skip meshes whose bounding sphere is outside the view */
        frustumCulling: boolean;
        /** @property {boolean} - Draw every use of a mesh in the opaque stage as one instanced call, mesh.instanced
         *  overrides it per mesh */
        instancing: boolean;
        /** @property {boolean} - Sample textures through mipmaps so they do not shimmer in the distance, false uses
         *  each texture's own filtering like 2D */
        mipmaps: boolean;
        /** @property {number} - Anisotropic filtering for textures seen at an angle, 1 to 16, 1 is off; needs mipmaps */
        anisotropy: number;
        /** @property {boolean} - Draw opaque things that have no texture, and everything blended, with a second build of
         *  the plugin's shader that never drops pixels: the same picture, faster on phones
         *  - For a 3D game that draws mostly with no Shader of its own and is slow on phones; for a game's own Shaders
         *    set cutout to false instead
         *  - Off by default, since it is one more shader to build, by the first draw that uses it or render3D.buildShaders;
         *    set it in gameInit, or the pause comes during play */
        solidShader: boolean;
        /** @property {Mesh} - A box of size 1 that drawBox uses, for any object that is a box; set the object's scale3D
         *  and color instead of editing the mesh, which would change every box that uses it */
        boxMesh: Mesh;
        /** @property {Mesh} - A smooth sphere of diameter 1 that drawSphere uses, shared the same way as boxMesh */
        sphereMesh: Mesh;
        /** @property {Mesh} - A flat square of size 1 facing +Y, seen from above only, for floors, water and decals;
         *  stand it up with the object's rotation3D, and size it with scale3D */
        planeMesh: Mesh;
        /** @property {Mesh} - The same square seen and lit from both sides, for signs, cards and leaves */
        planeMeshDoubleSided: Mesh;
        /** @property {Mesh} - A square of size 1 facing +Z with the tile across it, the corners in the order
         *  drawBillboard writes them; a ParticleEmitter3D draws its particles as instances of it, each with its own matrix */
        billboardMesh: Mesh;
        /** @property {boolean} - True while the 3D pass is running, 3D draws are only valid then */
        isRendering: boolean;
        /** @property {boolean} - True while the shadow map is being drawn, draws go to the depth only shader */
        shadowPass: boolean;
        /** @property {Matrix4} - This frame's view matrix */
        viewMatrix: Matrix4;
        /** @property {Matrix4} - This frame's projection matrix */
        projectionMatrix: Matrix4;
        /** @property {Matrix4} - This frame's combined view projection */
        viewProjection: Matrix4;
        /** @property {Matrix4} - This frame's light view projection for the shadow map */
        shadowMatrix: Matrix4;
        gelAxes: number[];
        /** @property {Vector3} - Camera right axis this frame */
        cameraRight: Vector3;
        /** @property {Vector3} - Camera up axis this frame */
        cameraUp: Vector3;
        /** @property {Vector3} - Camera forward axis this frame */
        cameraForward: Vector3;
        cameraBack: Vector3;
        /** @type {Array<Array<number>>} */
        frustumPlanes: Array<Array<number>>;
        /** @type {Array<Array<number>>} */
        shadowPlanes: Array<Array<number>>;
        /** @type {WebGLProgram|undefined} */
        program: WebGLProgram | undefined;
        /** @type {WebGLProgram|undefined} */
        solidProgram: WebGLProgram | undefined;
        /** @type {WebGLProgram|undefined} */
        currentProgram: WebGLProgram | undefined;
        lightCount: number;
        /** @type {WebGLProgram|undefined} */
        shadowShader: WebGLProgram | undefined;
        /** @type {WebGLProgram|undefined} */
        shadowProgram: WebGLProgram | undefined;
        /** @type {Matrix4} */
        shadowPassMatrix: Matrix4;
        /** @type {WebGLVertexArrayObject|undefined} */
        vao: WebGLVertexArrayObject | undefined;
        /** @type {Set<CubeMap>} */
        cubeCaptures: Set<CubeMap>;
        /** @type {CubeMap|undefined} */
        capturingCube: CubeMap | undefined;
        /** @type {WebGLFramebuffer|undefined} */
        captureFramebuffer: WebGLFramebuffer | undefined;
        /** @type {WebGLRenderbuffer|undefined} */
        captureDepth: WebGLRenderbuffer | undefined;
        captureDepthSize: number;
        /** @type {WebGLProgram|undefined} */
        skyBoxProgram: WebGLProgram | undefined;
        /** @type {WebGLVertexArrayObject|undefined} */
        skyBoxVao: WebGLVertexArrayObject | undefined;
        /** @type {WebGLTexture|undefined} */
        whiteTexture: WebGLTexture | undefined;
        /** @type {Map<number, WebGLSampler>} */
        samplers: Map<number, WebGLSampler>;
        /** @type {string|undefined} */
        samplerKey: string | undefined;
        /** @type {WebGLTexture|undefined} */
        shadowTexture: WebGLTexture | undefined;
        /** @type {WebGLFramebuffer|undefined} */
        shadowFramebuffer: WebGLFramebuffer | undefined;
        shadowTextureSize: number;
        /** @type {WebGLTexture|undefined} */
        cameraDepthTexture: WebGLTexture | undefined;
        /** @type {WebGLFramebuffer|undefined} */
        cameraDepthFramebuffer: WebGLFramebuffer | undefined;
        cameraDepthWidth: number;
        cameraDepthHeight: number;
        depthPass: boolean;
        /** @type {number} */
        contextGeneration: number;
        /** @type {WeakMap<WebGLProgram, Object<string, WebGLUniformLocation|null>>} */
        uniforms: WeakMap<WebGLProgram, {
            [x: string]: WebGLUniformLocation | null;
        }>;
        /** @type {Object<string, Array<number>|Float64Array>} */
        uniformValues: {
            [x: string]: Array<number> | Float64Array;
        };
        /** @type {WeakMap<WebGLProgram, Object<string, Array<number>|Float64Array>>} */
        programValues: WeakMap<WebGLProgram, {
            [x: string]: Array<number> | Float64Array;
        }>;
        shadowMapDrawn: boolean;
        passIsDefault: boolean;
        lightPositions: Float32Array;
        lightColors: Float32Array;
        lightCones: Float32Array;
        /** @type {Array<Shader>} */
        shadersLost: Array<Shader>;
        shadowLightIndex: number;
        shadowDepthBias: number;
        /** @type {WebGLBuffer|undefined} */
        streamBuffer: WebGLBuffer | undefined;
        /** @type {Array<Mesh>} */
        instanceMeshes: Array<Mesh>;
        /** @type {Array<Array<number>>} */
        attribValues: Array<Array<number>>;
        streamData: ArrayBuffer;
        streamFloats: Float32Array;
        streamInts: Uint32Array;
        streamCount: number;
        /** @type {TextureInfo|undefined} */
        streamTileInfo: TextureInfo | undefined;
        /** @type {Render3DBatchState|undefined} */
        streamState: Render3DBatchState | undefined;
        streamBillboard: boolean;
        /** @type {Mesh|undefined} */
        capture: Mesh | undefined;
        /** @type {Array<{distance: number, state: Render3DBatchState, draw: function(): void}>|undefined} */
        transparentQueue: Array<{
            distance: number;
            state: Render3DBatchState;
            draw: () => void;
        }> | undefined;
        set lighting(arg: boolean);
        /** Apply lighting, when false draws plain vertex color times texture and casts no shadow;
         *  off for lines, ribbons, soft discs and additive billboards, an object sets emissive instead
         *  @return {boolean} */
        get lighting(): boolean;
        set emissive(arg: number);
        /** How much a surface lights itself, set per object by its emissive
         *  @return {number} */
        get emissive(): number;
        set additive(arg: boolean);
        /** Additive blending instead of alpha, in the transparent stage
         *  @return {boolean} */
        get additive(): boolean;
        set depthTest(arg: boolean);
        /** Test against the depth buffer, reset to true before each object and callback; a draw
         *  with it off goes over what was drawn before it and under what is drawn after, by render order, which
         *  ends the batch of meshes before it, so one per object costs a draw per object
         *  @return {boolean} */
        get depthTest(): boolean;
        set depthWrite(arg: boolean);
        /** Write to the depth buffer, owned by the stages: on for opaque, off for transparent
         *  @return {boolean} */
        get depthWrite(): boolean;
        set cullBackFaces(arg: boolean);
        /** Skip back faces, set by drawMesh from each mesh: off for strips so they show from
         *  both sides
         *  @return {boolean} */
        get cullBackFaces(): boolean;
        set mirrored(arg: boolean);
        /** The transform mirrors the draw, so the other winding is the front, set by drawMesh
         *  from each transform
         *  @return {boolean} */
        get mirrored(): boolean;
        set specular(arg: number);
        /** Strength of the highlight where the sun and the Light3D objects reflect, 0 is none and
         *  1 adds a light's full color at its brightest; shininess sets its size
         *  @return {number} */
        get specular(): number;
        set shininess(arg: number);
        /** The highlight's exponent, how small and sharp it is: 4 is broad like rubber, 100 sharp
         *  like polished metal; set from each object's shininess
         *  @return {number} */
        get shininess(): number;
        set normalMap(arg: TileInfo | TextureInfo | undefined);
        /** Normal map for the next draws, set from each object's normalMap
         *  @return {TextureInfo|TileInfo|undefined} */
        get normalMap(): TileInfo | TextureInfo | undefined;
        set normalScale(arg: number);
        /** How strongly the normal map bends the surface, set from each object's normalScale
         *  @return {number} */
        get normalScale(): number;
        set reflectivity(arg: number);
        /** How much the surface reflects the sky, 0 to 1, set from each object's reflectivity
         *  @return {number} */
        get reflectivity(): number;
        set emissiveMap(arg: TileInfo | TextureInfo | undefined);
        /** Emissive map for the next draws, set from each object's emissiveMap
         *  @return {TextureInfo|TileInfo|undefined} */
        get emissiveMap(): TileInfo | TextureInfo | undefined;
        set environmentMap(arg: CubeMap | undefined);
        /** The cube map the next draws reflect in place of render3D.environment, set from each object's environment
         *  @return {CubeMap|undefined} */
        get environmentMap(): CubeMap | undefined;
        set roundLighting(arg: boolean);
        /** Light the next billboards as if they bulge toward the camera like a ball, lit on the side toward each light,
         *  in place of the same all over; set from each object's roundLighting, a normal map overrides it
         *  @return {boolean} */
        get roundLighting(): boolean;
        set emissiveMapColor(arg: Color);
        /** Multiplies the emissive map, set from each object's emissiveMapColor; compared by its rgb, so a Color
         *  changed in place is seen when it is set again, and set to undefined it is white, so it is always a Color
         *  @return {Color} */
        get emissiveMapColor(): Color;
        set shader(arg: Shader | undefined);
        /** Custom Shader for the next draws, set from each object's shader; undefined draws
         *  with the plugin's own
         *  @return {Shader|undefined} */
        get shader(): Shader | undefined;
        set receiveShadow(arg: boolean);
        /** Darken by the shadow map when shadows are on, turn it off for things that should
         *  stay lit inside a shadow
         *  @return {boolean} */
        get receiveShadow(): boolean;
        set pixelated(arg: boolean);
        /** Keep texture pixels hard edged, no mipmaps and no blending between them, set per
         *  object by pixelated
         *  @return {boolean} */
        get pixelated(): boolean;
        set blend(arg: boolean);
        /** Blending on, set by the stages
         *  @return {boolean} */
        get blend(): boolean;
        /** Rebuild the view and projection matrices from the camera, called automatically each frame
         *  @param {number} [aspect] - Width over height, defaults to the main canvas */
        updateMatrices(aspect?: number): void;
        /** Where a world point lands on screen as -1 to 1 across and up, with z as depth
         *  - Uses this frame's camera, call updateMatrices first if the camera just moved
         *  @param {Vector3} pos
         *  @return {Vector3|undefined} - undefined when behind the camera or closer than the near plane */
        worldToClip(pos: Vector3): Vector3 | undefined;
        /** Project a world point to screen space pixels, same space as mousePosScreen
         *  - The opposite of screenToRay, and it takes the same canvas so the pair agree
         *  @param {Vector3} pos
         *  @param {Vector2} [canvasSize] - Defaults to the main canvas size, as in screenToRay;
         *    the projection is whatever updateMatrices last built, which screenToRay does for its canvas
         *  @return {Vector2|undefined} - undefined when behind the camera or closer than the near plane */
        worldToScreen(pos: Vector3, canvasSize?: Vector2): Vector2 | undefined;
        /** Get the world ray under a screen position, for clicking on things in 3D
         *  - Uses the camera where it is right now, so it is fine to call from gameUpdate
         *  - It brings the view matrices up to date for that canvas, so worldToScreen stays its exact opposite
         *  @param {Vector2} screenPos - Same space as mousePosScreen
         *  @param {Vector2} [canvasSize] - Defaults to the main canvas size
         *  @return {Ray3D} - Starts at the camera with a unit direction, or on the near plane when orthographic */
        screenToRay(screenPos: Vector2, canvasSize?: Vector2): Ray3D;
        /** Where a screen position lands on a flat ground plane, for top down games; use HeightMap.raycast for terrain
         *  @param {Vector2} screenPos - Same space as mousePosScreen
         *  @param {number} [groundHeight] - World height of the ground plane
         *  @param {Vector2} [canvasSize] - Defaults to the main canvas size, as in screenToRay
         *  @return {Vector3|undefined} - undefined when the ray misses the plane */
        screenToGround(screenPos: Vector2, groundHeight?: number, canvasSize?: Vector2): Vector3 | undefined;
        /** Find the nearest object under a screen position or along a ray, for clicking on things
         *  - A mesh is hit on its triangles, the ones that face the ray as they are drawn, both sides of a doubleSided
         *    mesh; a sprite is hit as the quad it draws, and a height map, voxel map or mesh collider on its surface
         *  - A glTF model or an attached prefab in the list is hit through its parts and is the object given back, with
         *    the part hit as part; a part is hit only through its owner, so a list that leaves a player out never hits
         *    its model
         *  - engineObjectsRaycast3D is the other half of this, every object along a ray instead of the nearest
         *  @param {Vector2|Ray3D} from - A screen position like mousePosScreen, or a ray to look along
         *  @param {Array<EngineObject>} [objects] - Defaults to every object; only those with a mesh or a sprite count,
         *    and the height maps, voxel maps and mesh colliders, on their surfaces
         *  @return {{object: EngineObject3D, distance: number, part: EngineObject3D}|undefined} - part is what was hit,
         *    the object or a part of it */
        pick(from: Vector2 | Ray3D, objects?: EngineObject[]): {
            object: EngineObject3D;
            distance: number;
            part: EngineObject3D;
        } | undefined;
        /** Play a sound at a 3D position, quieter with distance from the camera and panned by its side, like Sound.play
         *  with a 2D position; a sound made with no range of its own is heard to soundDefaultRange, 100, and one given
         *  a range keeps it
         *  @param {Sound} sound
         *  @param {Vector3} pos3D
         *  @param {number} [volume]
         *  @param {number} [pitch]
         *  @param {number} [randomnessScale] - How much to scale pitch randomness
         *  @param {boolean} [loop]
         *  @param {boolean} [paused] - Start it paused
         *  @return {SoundInstance|undefined} - undefined when out of range or sound is off */
        playSound(sound: Sound, pos3D: Vector3, volume?: number, pitch?: number, randomnessScale?: number, loop?: boolean, paused?: boolean): SoundInstance | undefined;
        /** Play a sound on a loop at a 3D position, the same as playSound with loop on
         *  - Its volume and pan are set when it starts, change or stop it through the SoundInstance returned
         *  @param {Sound} sound
         *  @param {Vector3} pos3D
         *  @param {number} [volume]
         *  @param {number} [pitch]
         *  @param {number} [randomnessScale] - How much to scale pitch randomness
         *  @return {SoundInstance|undefined} - undefined when out of range or sound is off */
        playSoundLoop(sound: Sound, pos3D: Vector3, volume?: number, pitch?: number, randomnessScale?: number): SoundInstance | undefined;
        /** Is any part of a sphere on screen this frame, the test that skips meshes the camera cannot see
         *  - While the shadow map is drawing it tests the shadow area instead
         *  @param {Vector3} center
         *  @param {number} radius
         *  @return {boolean} */
        isSphereVisible(center: Vector3, radius: number): boolean;
        /** Draw a mesh with the current draw state, batched with its other uses in the opaque stage when instancing is on
         *  @param {Mesh} mesh
         *  @param {Matrix4|Vector3} [matrix] - Object transform, or just a position to draw it at
         *  @param {TileInfo|TextureInfo} [tileInfo] - Texture, mesh uvs map across the tile or the whole texture
         *  @param {Color} [color] - Tint
         *  @return {void} */
        drawMesh(mesh: Mesh, matrix?: Vector3 | Matrix4, tileInfo?: TileInfo | TextureInfo, color?: Color): void;
        /** Draw a triangle strip, batched into the stream with the current draw state
         *  - Strip order: the first three points make a triangle, then each point makes another with the two before it
         *  - List the first three points counter clockwise as seen from the front, or the face points away
         *    and may vanish when back faces are culled
         *  - inside a bake the strip goes into the mesh instead, in the transparent stage it is queued for sorting
         *    and the arrays are read when the queue replays, so leave them unchanged until the stage ends
         *  @param {Array<Vector3>} points - In strip order
         *  @param {Vector3|Array<Vector3>} [normals] - One for all or one per point, default up
         *  @param {Vector2|Array<Vector2>} [uvs] - One for all or one per point, 0-1 across the tile
         *  @param {Color|Array<Color>} [colors] - One for all or one per point, vertex colors come before the texture
         *  @param {TileInfo|TextureInfo} [tileInfo] - Texture for this strip
         *  @return {void} */
        drawStrip(points: Array<Vector3>, normals?: Vector3 | Vector3[], uvs?: Vector2 | Vector2[], colors?: Color | Color[], tileInfo?: TileInfo | TextureInfo): void;
        /** Draw a strip with lighting off, for camera facing shapes where the light direction means nothing
         *  @param {Array<Vector3>} points - Strip order
         *  @param {Vector3|Array<Vector3>} [normals]
         *  @param {Vector2|Array<Vector2>} [uvs]
         *  @param {Color|Array<Color>} [colors]
         *  @param {TileInfo|TextureInfo} [tileInfo] */
        drawStripUnlit(points: Array<Vector3>, normals?: Vector3 | Vector3[], uvs?: Vector2 | Vector2[], colors?: Color | Color[], tileInfo?: TileInfo | TextureInfo): void;
        /** Draw the pending stream vertices as one strip with the state they were drawn under, called automatically when needed */
        flush(): void;
        /** Build the 3D programs of a list of Shaders side by side, instead of each on its first draw, so a game can do it
         *  while it loads and nothing hitches in play; the page keeps running meanwhile
         *  - The plugin's own shaders, which start to build when it is made, are waited for too, so call this with an empty
         *    list to wait for those alone
         *  - Turn shadows on first, so the shaders with vertex code get the program their shadows need too
         *  - With render3D.solidShader on, the plugin's second shader is built with them
         *  - A draw with one that is still building waits for it
         *  - A shader that does not build rejects the promise in a debug build
         *  @param {Array<Shader>} shaders
         *  @param {function(number): void} [onProgress] - Called with how much is done, 0 to 1
         *  @return {Promise<void>} - Resolves when all are built, at once with no WebGL */
        buildShaders(shaders: Array<Shader>, onProgress?: (arg0: number) => void): Promise<void>;
        /** Build a mesh once out of draw calls, instead of redrawing the shapes every frame
         *  - Call the same drawStrip, drawQuad and drawBox calls inside, and get a mesh back
         *  - Strips inside a bake ignore their tileInfo, the finished mesh picks the texture when it draws
         *  - drawMesh, drawBox and drawSphere copy their mesh in, moved and tinted, their tileInfo dropped too
         *  - The mesh skips its back faces like any, set doubleSided when what was drawn is open
         *  @param {Function} drawFunction
         *  @return {Mesh} */
        bake(drawFunction: Function): Mesh;
        /** Draw a layer's objects, solid ones first and see through ones after, called automatically
         *  - The main layer also draws the sky, the render callbacks and the debug shapes
         *  @param {Array<EngineObject3D>} objects
         *  @param {boolean} [isDefault] */
        renderStages(objects: Array<EngineObject3D>, isDefault?: boolean): void;
        /** Queue a draw for the transparent stage, replayed far to near with the current draw state, or draw it now when
         *  sorting is off
         *  - The draw runs later, so it should hold copies of any values the caller may change before then
         *  @param {Vector3} pos - Where the draw is, for sorting
         *  @param {function(): void} draw
         *  @return {void} */
        queueTransparent(pos: Vector3, draw: () => void): void;
        /** Draw the queued transparent draws far to near with the state each was drawn under, called automatically at the
         *  end of the transparent stage */
        flushTransparentQueue(): void;
        /** Draw render3D.skyBox, or render3D.sky around the camera, unlit, unfogged and behind everything, called
         *  automatically by the pass */
        drawSky(): void;
        /** Rebuild the light's view projection around the shadow center, called automatically each frame shadows are on */
        updateShadowMatrix(): void;
        /** Build a sky dome, set it as the sky, and light the scene by it: the fog takes the horizon color, and the
         *  ambient light comes from the top color above and the bottom color below, both at the ambient strength
         *  @param {Color} [topColor] - Straight up
         *  @param {Color} [horizonColor] - Level with the camera
         *  @param {Color} [bottomColor] - Straight down, defaults to the horizon color
         *  @param {number} [ambient] - How much of the sky colors lights the scene as ambient, 0 for none
         *  @return {Mesh} - The dome, also in render3D.sky */
        setSky(topColor?: Color, horizonColor?: Color, bottomColor?: Color, ambient?: number): Mesh;
        /** Set where fog starts and ends, and its color
         *  @param {number} fogStart - Distance from the camera where fog starts
         *  @param {number} fogEnd - Distance where fog is total, 0 disables fog
         *  @param {Color} [fogColor] - Leaves the color alone when not passed, setSky sets it to the horizon */
        setFog(fogStart: number, fogEnd: number, fogColor?: Color): void;
        /** Draw a box, untextured, for blocking out a scene without meshes or objects
         *  @param {Vector3} pos - Center
         *  @param {Vector3|number} [size] - Full size, a number for a cube
         *  @param {Color} [color]
         *  @param {Vector3} [rotation] - vec3(pitch, yaw, roll) */
        drawBox(pos: Vector3, size?: number | Vector3, color?: Color, rotation?: Vector3): void;
        /** Draw a sphere, untextured and smooth shaded
         *  @param {Vector3} pos - Center
         *  @param {number} [size] - Diameter
         *  @param {Color} [color] */
        drawSphere(pos: Vector3, size?: number, color?: Color): void;
        /** Draw a flat square that always faces the camera
         *  - Lit with no direction, since it always faces the camera: each light by how near it is, the sun where its
         *    light reaches, the ambient and the shadows, the same from any side, so a cloud is brighter by a light in
         *    it; with roundLighting it is lit as a ball, bright on the side toward each light, and with a normal map
         *    as a card facing the camera; no specular or reflection
         *  - An additive one is light of its own and stays unlit, and emissive 1 keeps its own colors
         *  - Draw it from onRenderTransparent or a transparent object so it can fade
         *  @param {Vector3} pos - Center
         *  @param {Vector2} [size] - World units
         *  @param {TileInfo|TextureInfo} [tileInfo]
         *  @param {Color} [color]
         *  @param {number} [angle] - Rotation in the camera plane, counter clockwise
         *  @param {boolean} [upright] - Stand on world up and only turn to face the camera, for sprites on the ground
         *  @return {void} */
        drawBillboard(pos: Vector3, size?: Vector2, tileInfo?: TileInfo | TextureInfo, color?: Color, angle?: number, upright?: boolean): void;
        /** Draw a quad from four corners in loop order, counter clockwise seen from the front, a is the top left of the texture
         *  @param {Vector3} a
         *  @param {Vector3} b
         *  @param {Vector3} c
         *  @param {Vector3} d
         *  @param {TileInfo|TextureInfo} [tileInfo]
         *  @param {Color|Array<Color>} [color] - One for all or one per corner */
        drawQuad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, tileInfo?: TileInfo | TextureInfo, color?: Color | Color[]): void;
        /** Draw a triangle, counter clockwise from outside is the front
         *  @param {Vector3} a
         *  @param {Vector3} b
         *  @param {Vector3} c
         *  @param {Color} [color] */
        drawTriangle(a: Vector3, b: Vector3, c: Vector3, color?: Color): void;
        /** Draw a line as a camera facing ribbon, unlit
         *  @param {Vector3} posA
         *  @param {Vector3} posB
         *  @param {number} [width]
         *  @param {Color} [color] */
        drawLine(posA: Vector3, posB: Vector3, width?: number, color?: Color): void;
        /** Draw a ribbon along a path, unlit and visible from both sides; width and color can change along it
         *  - The texture runs along the length, u from the first point to the last
         *  - A path that ends where it starts is a loop, and joins with no seam
         *  @param {Array<Vector3>} points - Center line in order, at least two
         *  @param {number|Array<number>} [width] - Full width, one for all or one per point
         *  @param {TileInfo|TextureInfo} [tileInfo]
         *  @param {Color|Array<Color>} [color] - One for all or one per point
         *  @param {Vector3|Array<Vector3>} [side] - Direction across the ribbon, one for all or one per point, default
         *    faces the camera */
        drawRibbon(points: Array<Vector3>, width?: number | number[], tileInfo?: TileInfo | TextureInfo, color?: Color | Color[], side?: Vector3 | Vector3[]): void;
        /** Draw a disc that fades to transparent at the rim, unlit, for glows, puffs and sky dots
         *  @param {Vector3} pos - Center
         *  @param {number} [size] - Diameter
         *  @param {Color} [color]
         *  @param {Vector3} [normal] - Facing direction, faces the camera by default
         *  @param {number} [sides]
         *  @return {void} */
        drawSoftDisc(pos: Vector3, size?: number, color?: Color, normal?: Vector3, sides?: number): void;
        /** Draw a soft round shadow on the ground under something, much cheaper than a real shadow
         *  - Draw it from onRenderTransparent or from a transparent object
         *  @param {Vector3} pos - Position of the thing casting the shadow
         *  @param {number} [size] - Diameter
         *  @param {number|HeightMap|function(number, number): number} [floorHeight] - Height of the ground, a HeightMap, or
         *    (x, z) => y to follow terrain
         *  @param {Color} [color]
         *  @param {number} [lift] - How far above the ground to draw, raise it if the shadow cuts into rough ground
         *  @return {void} */
        drawSoftShadow(pos: Vector3, size?: number, floorHeight?: number | HeightMap | ((arg0: number, arg1: number) => number), color?: Color, lift?: number): void;
    }
    /**
     * CubeMap - Six square images all around a point, the world far away: what reflective surfaces reflect as
     * render3D.environment, and the sky as render3D.skyBox
     * - makeCubeMap paints one from a function of direction, loadCubeMap loads six images
     * - Made with no faces it is drawn from the scene: capture(pos3D) draws everything around that point into it in the
     *   next frame's 3D pass, six views of the whole scene, so capture once for a still scene or now and then for one
     *   that moves
     * - Its faces are in WebGL's order and lay out, +x, -x, +y, -y, +z, -z: WebGL's cube is left handed, so in this right
     *   handed world a face seen from the middle is mirrored; loadCubeMap turns a sky box set's images to it
     * @memberof Render3D
     * @example
     * render3D.environment = render3D.skyBox = makeCubeMap(64, (d)=> hsl(.6, .8, .4 + d.y * .4));
     * @example
     * // a chrome ball that reflects the scene around it, captured once
     * const ball = new EngineObject3D(vec3(0, 1, 0), render3D.sphereMesh, undefined, BLACK);
     * ball.reflectivity = 1;
     * ball.shininess = 1e4;
     * render3D.environment = new CubeMap(128);
     * render3D.environment.capture(ball.pos3D);
     */
    export class CubeMap {
        /** Make a cube map from its six faces, as makeCubeMap and loadCubeMap do, or with none to capture the scene into
         *  @param {number} size - Pixels a side of each face
         *  @param {Array<Uint8Array|HTMLImageElement|HTMLCanvasElement|ImageBitmap|OffscreenCanvas>} [faces] - +x, -x,
         *  +y, -y, +z and -z, RGBA pixels row by row or images; none for a cube map drawn by capture */
        constructor(size: number, faces?: (Uint8Array | OffscreenCanvas | ImageBitmap | HTMLCanvasElement | HTMLImageElement)[]);
        /** @property {number} - Pixels a side of each face */
        size: number;
        /** @property {Array<Uint8Array|HTMLImageElement|HTMLCanvasElement|ImageBitmap|OffscreenCanvas>|undefined} -
         *  Its faces, kept to upload again after a lost context, undefined for one drawn by capture
         *  @type {Array<Uint8Array|HTMLImageElement|HTMLCanvasElement|ImageBitmap|OffscreenCanvas>|undefined} */
        faces: Array<Uint8Array | HTMLImageElement | HTMLCanvasElement | ImageBitmap | OffscreenCanvas> | undefined;
        /** @property {Vector3|undefined} - Where it was last captured from, and is captured from again after a lost
         *  context
         *  @type {Vector3|undefined} */
        capturePos: Vector3 | undefined;
        /** @type {WebGLTexture|undefined} */
        glTexture: WebGLTexture | undefined;
        contextGeneration: number;
        /** Draw the scene around a point into a cube map made with no faces, in the next frame's 3D pass
         *  - Every object of the layer render3D.renderAfter2D picks is drawn, with the sky and the render callbacks; the
         *    camera's near and far planes, the lights and the fog are the scene's
         *  - It is six more draws of the scene, so capture once for a still scene, or every few frames for a moving one
         *  - A closed mesh around the point, like the ball that reflects it, is not seen from inside, so it hides nothing
         *  - While it is drawn, what would reflect it reflects the sky's colors in its place
         *  - It is seen from one point, so it suits what is near that point best, give each mirror its own with
         *    obj.environment
         *  @param {Vector3} pos3D - The point it is seen from */
        capture(pos3D: Vector3): void;
        /** Free its texture, which is made again if it is used after */
        dispose(): void;
    }
    /** Make a cube map by asking a function the color of each direction
     *  - The function gets a unit Vector3 for each pixel of each face and gives a Color
     *  - It runs size * size * 6 times, so a size of 64 or 128 makes one at once, larger takes a moment
     *  @param {number} size - Pixels a side of each face
     *  @param {function(Vector3): Color} colorOf - The color seen looking that way
     *  @return {CubeMap}
     *  @example
     *  // a sky, blue above and pale at the horizon, with a sun
     *  const sun = vec3(1, 1, -1).normalize();
     *  render3D.environment = makeCubeMap(64, (d)=> hsl(.6, .7, .9 - max(d.y, 0) * .5).lerp(WHITE, max(0, d.dot(sun)) ** 64));
     *  @memberof Render3D */
    export function makeCubeMap(size: number, colorOf: (arg0: Vector3) => Color): CubeMap;
    /** Load a cube map from six square images of one size
     *  - The images are a sky box set as three.js's CubeTextureLoader takes them, and show the same: each face seen from
     *    inside as its image is drawn
     *  @param {Array<string>} sources - The images of +x, -x, +y, -y, +z and -z, as a sky box set names them right,
     *  left, top, bottom, front and back
     *  @return {Promise<CubeMap>}
     *  @memberof Render3D */
    export function loadCubeMap(sources: Array<string>): Promise<CubeMap>;
    /**
     * Camera3D - Position, rotation and lens for the 3D view
     * - Looks down its -Z axis, rotation is vec3(pitch, yaw, roll)
     * @memberof Render3D
     */
    export class Camera3D {
        /** @property {Vector3} - World position */
        pos: Vector3;
        /** @property {Vector3} - Euler rotation, vec3(pitch, yaw, roll) in radians */
        rotation: Vector3;
        /** @property {number} - Vertical field of view in radians */
        fov: number;
        /** @property {number} - Near clip distance */
        near: number;
        /** @property {number} - Far clip distance, Infinity is allowed for a perspective view */
        far: number;
        /** @property {number} - Visible height in world units for an orthographic view, 0 is perspective */
        orthographic: number;
        /** @property {boolean} - Line the 3D camera up with the 2D camera, so 3D things at z=0 sit on the 2D sprites;
         *  it lines up with the 2D view of the main canvas, whatever canvas size a screenToRay is given */
        align2D: boolean;
        /** @property {number} - The z of the plane align2D lines up with the 2D view, the camera sitting its
         *  distance in front of it */
        align2DZ: number;
        /** Returns the camera's world transform
         *  @return {Matrix4} */
        getMatrix(): Matrix4;
        /** Returns the view matrix, world to camera space
         *  @return {Matrix4} */
        getViewMatrix(): Matrix4;
        /** Returns the projection matrix
         *  @param {number} aspect - Width over height
         *  @return {Matrix4} */
        getProjectionMatrix(aspect: number): Matrix4;
        /** Returns the direction the camera looks
         *  @return {Vector3} */
        getForward(): Vector3;
        /** Returns the camera's right axis
         *  @return {Vector3} */
        getRight(): Vector3;
        /** Returns the camera's up axis
         *  @return {Vector3} */
        getUp(): Vector3;
        /** Point the camera at a target, sets pitch and yaw and clears roll
         *  @param {Vector3} target */
        lookAt(target: Vector3): void;
        /** Put the camera on an orbit around a target, looking at it
         *  @param {Vector3} target
         *  @param {number} distance
         *  @param {number} yaw - Radians around Y
         *  @param {number} [pitch] - Radians above the horizon */
        orbit(target: Vector3, distance: number, yaw: number, pitch?: number): void;
        /** Chase a target from an offset, easing toward it, and look at it
         *  @param {Vector3} target
         *  @param {Vector3} offset - Where to sit relative to the target
         *  @param {number} [percent] - How far to move toward the spot each call, 1 snaps */
        follow(target: Vector3, offset: Vector3, percent?: number): void;
        /** Line the 3D camera up with the 2D camera, called automatically when align2D is set
         *  @param {number} [canvasHeight] - Defaults to the main canvas height */
        update2D(canvasHeight?: number): void;
    }
    /**
     * EngineObject3D - An EngineObject with a 3D transform and a mesh
     * - Set pos3D, rotation3D and scale3D instead of the 2D pos, size and angle
     * - Gets update, children, timers, destroy and renderOrder from EngineObject
     * - velocity3D is added to pos3D each frame, slowed by damping, and render3D.gravity pulls it once it has a mass
     * - Objects face -Z, the same way the camera does, so lookAt turns them to face a point
     * - The 2D pos and velocity are still there but nothing draws them
     * - These inherited fields are 2D only and do nothing here: angle, angleVelocity, additiveColor, drawSize and mirror;
     *   damping, angleDamping, clampSpeed, friction and groundObject work as in 2D, on velocity3D and angleVelocity3D
     * - The inherited shader works here as in 2D, and with emissive at 1 its snippet does its own lighting
     * - Set sync2D for a 2D game with 3D looks, pos and angle then drive pos3D and rotation3D,
     *   which is the one way those 2D fields reach a 3D object
     * - setCollision takes the same flags as in 2D, but the solid collision happens in 3D against size3D
     * - The solid box turns with rotation3D, so a turned wall or a ramp collides as it looks; resting on one no steeper
     *   than groundAngle stands there
     * - Its tile and raycast halves are 2D only, collideLevel collides with the 3D level instead: the height maps, voxel
     *   maps and mesh colliders; a child sits solid collision out
     * - A sync2D object collides in 2D instead, which needs the 2D size set as well as size3D
     * - setMesh swaps the mesh and frees the old one, for text and terrain that get built again
     * - addChild attaches the 3D transform, and a child's pos3D, rotation3D and scale3D are then relative to its parent,
     *   as in three.js and Godot; this differs from 2D, where a child's pos and angle stay in world space and localPos
     *   and localAngle hold the offset; getWorldPos3D, getWorldRotation3D and getMatrix give a child's world transform,
     *   and setWorldPos3D and setWorldRotation3D put it at a world position or rotation
     * - attach keeps the child where it is and works the offset out, and removeChild leaves it where it was in the world
     * - The 2D offset arguments of addChild do nothing here, set the child's pos3D
     * @extends EngineObject
     * @memberof Render3D
     * @example
     * class Spinner extends EngineObject3D
     * {
     *     constructor(pos) { super(pos, buildBox(), undefined, RED); }
     *     update() { this.rotation3D.y += .02; }
     * }
     */
    export class EngineObject3D extends EngineObject {
        /** Create a 3D object and add it to the object list
         *  @param {Vector3} [pos3D] - World space position
         *  @param {Mesh} [mesh] - Mesh to draw, undefined draws nothing
         *  @param {TileInfo|TextureInfo} [tileInfo] - Texture, mesh uvs map across the tile; a whole TextureInfo becomes
         *    the tile that covers it
         *  @param {Color} [color] - Tint */
        constructor(pos3D?: Vector3, mesh?: Mesh, tileInfo?: TileInfo | TextureInfo, color?: Color);
        /** @property {Vector3} - Position in world space, or relative to the parent while attached to an
         *  EngineObject3D, unlike a 2D child's pos, which stays in world space; getWorldPos3D gives a child's world
         *  position */
        pos3D: Vector3;
        /** @property {Vector3} - Rotation vec3(pitch, yaw, roll) in radians, relative to the parent while attached to
         *  an EngineObject3D, like pos3D */
        rotation3D: Vector3;
        /** @property {Vector3} - Scale, relative to the parent while attached to an EngineObject3D, like pos3D */
        scale3D: Vector3;
        /** @property {Vector3} - Added to pos3D each frame by the engine before update, like the 2D velocity, no super
         *  call needed; damping and render3D.gravity act on it once the object has a mass */
        velocity3D: Vector3;
        /** @property {Vector3} - Added to rotation3D each frame by the engine before update, slowed by angleDamping */
        angleVelocity3D: Vector3;
        /** @property {Mesh|undefined} - Mesh to draw
         *  @type {Mesh|undefined} */
        mesh: Mesh | undefined;
        /** @property {Vector3} - Size for solid collision and the collect and callback helpers, and of the sprite when
         *  there is a tileInfo and no mesh; starts at the size of the mesh's box, or 1 with no mesh, and setMesh leaves
         *  it as it is; the box is centered on pos3D, so center() a mesh whose origin is not its middle, like a model
         *  standing on its feet, or set size3D; scale3D and any parent's scale grow it, so drawing and picking agree */
        size3D: Vector3;
        /** @property {number} - Diameter of a soft shadow drawn under the object on render3D.softShadowHeight, 0 for
         *  none; scale3D and a parent's scale grow it, so set it once for the unscaled object */
        softShadow: number;
        /** @property {boolean} - A sprite stands on world up instead of tilting toward the camera */
        upright: boolean;
        /** @property {boolean} - Keep this object's texture pixels hard edged, for pixel art that should not blur or bleed */
        pixelated: boolean;
        /** @property {boolean} - Copy the 2D pos and angle into pos3D and rotation3D each frame, for 2D games with 3D
         *  looks; set mass to use 2D physics, and pos3D.z stays yours to set or move with velocity3D.z */
        sync2D: boolean;
        /** @property {boolean} - Draw in the transparent stage, blended and sorted far to near with depth writes off;
         *  on for a sprite */
        transparent: boolean;
        /** @property {boolean} - Additive blending, in the transparent stage */
        additive: boolean;
        /** @property {number} - Strength of the highlight where the sun and the Light3D objects reflect, 0 is none and
         *  1 adds a light's full color at its brightest; shininess sets its size */
        specular: number;
        /** @property {number} - The highlight's exponent, how small and sharp it is: 4 is broad like rubber, 16 the
         *  default, 100 sharp like polished metal; shows only with specular above 0 */
        shininess: number;
        /** @property {number} - How strongly the normal map bends the surface, 0 turns it off, as glTF's scale */
        normalScale: number;
        /** @property {number} - How much it reflects the sky, 0 none and 1 a mirror of it; the edges seen at a
         *  glancing angle reflect more either way, as water and glass do */
        reflectivity: number;
        /** @property {TextureInfo|TileInfo|undefined} - A texture of where it glows, added on top of the lit surface
         *  so it shows in the dark, like lit windows; read at the color texture's coordinates; a TileInfo is its whole
         *  texture
         *  @type {TextureInfo|TileInfo|undefined} */
        emissiveMap: TextureInfo | TileInfo | undefined;
        /** @property {Color} - Multiplies the emissive map, as glTF's emissiveFactor */
        emissiveMapColor: Color;
        /** @property {CubeMap|undefined} - What it reflects in place of render3D.environment, as a mirror captures
         *  the scene from its own middle
         *  @type {CubeMap|undefined} */
        environment: CubeMap | undefined;
        /** @property {boolean} - Collide as the sphere that fits size3D instead of as the size3D box, so it rolls
         *  around corners */
        collideAsSphere3D: boolean;
        /** @property {number} - The steepest slope it stands on, in radians from level, PI/4 by default: resting on
         *  a solid within this of flat sets groundObject and holds it still, steeper it slides down; on a MeshCollider
         *  or HeightMap a face steeper than this and than 45 degrees, rising past its step, stops a move into it, a
         *  gentler one or a curb lower than its step is walked up */
        groundAngle: number;
        /** @property {boolean} - Darkened by the shadow map when render3D.shadows is on */
        receiveShadow: boolean;
        /** @property {boolean} - A sprite or particle lit as a ball bulging toward the camera, bright on the side
         *  toward each light, in place of the same all over; a normal map takes its place */
        roundLighting: boolean;
        /** @property {boolean|undefined} - Draw this object over the 2D scene, undefined uses render3D.renderAfter2D;
         *  one that differs from render3D.renderAfter2D draws in a pass of its own: it casts and gets no shadows, is not
         *  in sceneDepth or a cube capture, and is not depth tested against the objects of the main pass
         *  @type {boolean|undefined} */
        renderAfter2D: boolean | undefined;
        /** @property {Matrix4|undefined} - The transform from its parent, used in place of pos3D, rotation3D and
         *  scale3D when set, for one they cannot hold like a glTF pose with shear; read every frame it is set
         *  @type {Matrix4|undefined} */
        localMatrix: Matrix4 | undefined;
        worldMatrix: Matrix4;
        matrixBuilt: Float64Array;
        matrixVersion: number;
        /** @type {EngineObject3D|undefined} */
        matrixParent: EngineObject3D | undefined;
        matrixParentVersion: number;
        movePass: number;
        collideFrom: Vector3;
        collideFromPass: number;
        /** @type {EngineObject3D|undefined} */
        drawOwner: EngineObject3D | undefined;
        /** Called by a VoxelMap to ask whether a block stops this object, a hook to let one through or react to it
         *  @param {number} type - The block's type, 1 to 255
         *  @param {Vector3} cell - The block's cell in the map
         *  @return {boolean} - true to be stopped by it, every block stops it by default */
        collideWithVoxel(type: number, cell: Vector3): boolean;
        /** Returns the world position
         *  @return {Vector3} */
        getWorldPos3D(): Vector3;
        /** Move the object so its world position is pos, setting pos3D, which on a child is relative to the parent
         *  - Exact whatever the parent's turn and scale; a child with a localMatrix has the matrix moved instead
         *  @param {Vector3} pos */
        setWorldPos3D(pos: Vector3): void;
        /** Returns the rotation in the world as vec3(pitch, yaw, roll), the parent's included on a child
         *  - Under a parent scaled unevenly a turned child is sheared, which no rotation is exactly, so it is the nearest
         *  @return {Vector3} */
        getWorldRotation3D(): Vector3;
        /** Turn the object so its rotation in the world is rotation, setting rotation3D, which on a child is relative to
         *  the parent; it stays where it is
         *  - Exact unless the parent, or one above it, is scaled unevenly, the same limit as attach
         *  - A child with a localMatrix has the matrix built again from its position and scale with the new turn
         *  @param {Vector3} rotation - vec3(pitch, yaw, roll) in radians */
        setWorldRotation3D(rotation: Vector3): void;
        /** Returns the direction the object faces, its -Z axis in the world
         *  @return {Vector3} */
        getForward3D(): Vector3;
        /** Returns the object's right axis in the world
         *  @return {Vector3} */
        getRight3D(): Vector3;
        /** Returns the object's up axis in the world
         *  @return {Vector3} */
        getUp3D(): Vector3;
        /** Returns a copy of the object's world transform, the parent's included when attached to an EngineObject3D
         *  - The object keeps its matrix and rebuilds it only when its position, rotation or scale changed, so this is
         *    cheap to call
         *  @return {Matrix4} */
        getMatrix(): Matrix4;
        set roughness(arg: number);
        /** How rough the surface is, 0 a mirror to 1 matte, as glTF and three.js's MeshStandardMaterial have it: another
         *  way to set shininess, which is what is kept, shininess = 2 / roughness^4 - 2 and at least 1; it sets both the
         *  highlight and how blurred a reflection is; read back it is the same up to about .9, above which shininess is 1
         *  and it reads .9
         *  @return {number} */
        get roughness(): number;
        /** Turn the object so its -Z axis points at a world space target, sets pitch and yaw and clears roll
         *  - It sets rotation3D, which a localMatrix overrides, so an object placed by its localMatrix, as a loaded
         *    model's parts are, does not turn; aim one of those by its matrix, or by a parent it rides on
         *  @param {Vector3} target */
        lookAt(target: Vector3): void;
        /** Draw a different mesh and free the GPU buffer of the one it replaces
         *  - For a mesh built again when something changes, like a score, a rebuilt terrain or a loaded model
         *  - A mesh another object is still drawing is left alone, since builders are often shared
         *  - Freeing one held somewhere else only costs it an upload, the points it was built from stay
         *  @param {Mesh} [mesh] - The mesh to draw from now on, undefined to draw nothing
         *  @return {Mesh|undefined} - The mesh passed in */
        setMesh(mesh?: Mesh): Mesh | undefined;
        /** Draw the object in 3D, called by the 3D pass with the draw state set from this object's flags, draws the mesh by default
         *  @return {void} */
        render3D(): void;
    }
    /**
     * Mesh - Triangles with positions, normals, uvs and colors, uploaded once and drawn by matrix
     * - Build with addStrip, addQuad, combine or the shape builders, then render each frame
     * - Its back faces are skipped unless doubleSided is set, which the open builders like buildGrid do for you
     * - Two forms: a triangle strip, what the builders make, or an indexed list of triangles over their own vertices,
     *   what addTriangles and the model loaders make; upload sends the GPU an indexed list either way, see getTriangles,
     *   so a strip's joins between its pieces cost nothing to draw, and toIndexed turns a strip mesh into the list form
     * - The GPU buffer is created lazily on first render and dropped by dispose, or freed once the mesh is garbage
     *   collected, so dispose is only needed to free it right away, like for a mesh rebuilt often
     * @memberof Render3D
     * @example
     * const mesh = buildLathe([[0, -1], [1, 0], [0, 1]], 4); // octahedron
     * mesh.render(buildMatrix(vec3(0, 1, 0)), undefined, RED);
     */
    export class Mesh {
        /** @property {Array<Vector3>} - Vertex positions, in strip order or one per vertex of an indexed mesh
         *  @type {Array<Vector3>} */
        points: Array<Vector3>;
        /** @property {Array<Vector3>} - Vertex normals
         *  @type {Array<Vector3>} */
        normals: Array<Vector3>;
        /** @property {Array<Vector2>} - Vertex texture coords, 0-1 across the tile
         *  @type {Array<Vector2>} */
        uvs: Array<Vector2>;
        /** @property {Array<Color>} - Vertex colors
         *  @type {Array<Color>} */
        colors: Array<Color>;
        /** @property {WebGLBuffer|undefined} - GPU vertex buffer, created by upload
         *  @type {WebGLBuffer|undefined} */
        buffer: WebGLBuffer | undefined;
        /** @property {WebGLBuffer|undefined} - GPU index buffer, the triangles, created by upload
         *  @type {WebGLBuffer|undefined} */
        indexBuffer: WebGLBuffer | undefined;
        /** @type {{vao: WebGLVertexArrayObject, buffer: WebGLBuffer, indexBuffer: WebGLBuffer, generation: number,
         *  instanceVao: WebGLVertexArrayObject|undefined, instanceBuffer: WebGLBuffer|undefined}|undefined} */
        gpu: {
            vao: WebGLVertexArrayObject;
            buffer: WebGLBuffer;
            indexBuffer: WebGLBuffer;
            generation: number;
            instanceVao: WebGLVertexArrayObject | undefined;
            instanceBuffer: WebGLBuffer | undefined;
        } | undefined;
        /** @property {number} - Indices in the GPU index buffer, three per triangle */
        bufferCount: number;
        indexType: number;
        /** @property {boolean} - The mesh changed and needs uploading again, set it yourself if you edit the arrays */
        dirty: boolean;
        /** @property {boolean|undefined} - Draw every use of this mesh in the opaque stage as one instanced call,
         *  undefined follows render3D.instancing
         *  @type {boolean|undefined} */
        instanced: boolean | undefined;
        /** @property {boolean} - Draw both sides, each lit as the side that is seen; off skips the faces pointing away,
         *  which is faster and right for closed shapes, the open builders like buildGrid and buildRibbon turn it on */
        doubleSided: boolean;
        /** @property {boolean} - The values change often but the shape never does, for a water surface or a cloth: set
         *  once, the mesh keeps its GPU layout and a dirty upload only rewrites the vertices into the buffer it has;
         *  the strip must keep the same points in the same order, a new point count asserts; the layout is decided by
         *  the first upload, so strip entries equal then stay one vertex and triangles with no area then stay dropped,
         *  set vertexKeys or give it distinct values at the start, not a flat grid of one color or points all in one place */
        dynamicDraw: boolean;
        /** @property {Array<number>|undefined} - The mesh as an indexed triangle list instead of a strip: the arrays
         *  hold each vertex once and this says how they join, three vertex numbers per triangle, counter clockwise seen
         *  from the front like a strip's first triangle; addTriangles and the loaders fill it, toIndexed turns a strip
         *  mesh into this form
         *  @type {Array<number>|undefined} */
        indices: Array<number> | undefined;
        /** @property {Int32Array|undefined} - Which strip entries are one vertex, set by a builder that knows, one
         *  whole number per entry with equal numbers meaning the same vertex; upload skips its search for them, then
         *  drops the keys, since an edit after that may tell the entries apart; adding geometry or recomputing normals
         *  drops them too
         *  @type {Int32Array|undefined} */
        vertexKeys: Int32Array | undefined;
        /** @type {{vertices: Array<number>, pointCount: number, data: ArrayBuffer}|undefined} */
        vertexLayout: {
            vertices: Array<number>;
            pointCount: number;
            data: ArrayBuffer;
        } | undefined;
        vertexDataPacked: boolean;
        instanceCount: number;
        /** @type {Float32Array|undefined} */
        instanceData: Float32Array | undefined;
        /** @property {number} - Bounding sphere radius around the origin, for culling and picking, computed by upload */
        radius: number;
        /** @property {{min: Vector3, max: Vector3}|undefined} - Bounding box, for picking, measured with the radius
         *  @type {{min: Vector3, max: Vector3}|undefined} */
        bounds: {
            min: Vector3;
            max: Vector3;
        } | undefined;
        contextGeneration: number;
        /** @property {Float32Array|undefined} - The vertices in the GPU layout, given to setVertexData, read only;
         *  a mesh given them has no points
         *  @type {Float32Array|undefined} */
        vertexData: Float32Array | undefined;
        /** @property {Uint32Array|Uint16Array|undefined} - The triangles given to setVertexData, read only
         *  @type {Uint32Array|Uint16Array|undefined} */
        vertexIndices: Uint32Array | Uint16Array | undefined;
        vertexDataCount: number;
        /** Number of vertices in the mesh
         *  @return {number} */
        get vertexCount(): number;
        /** Make the mesh from vertices already in the GPU layout, for a big mesh a game generates, like terrain: they go
         *  to the GPU as they are, with no points made and packed again
         *  - Each vertex is RENDER3D_VERTEX_FLOATS floats, written by meshWriteVertex: its place, its normal, its uv and
         *    its color as RGBA bytes through a Uint32Array view of the same buffer
         *  - The triangles are listed counter clockwise seen from the front, as addTriangles takes them
         *  - The arrays are kept, not copied, and never changed, so a lost context uploads them again; call this again
         *    after changing them
         *  - The mesh's points, normals, uvs, colors and indices are emptied, and what edits or reads those, like
         *    transform, combine and computeNormals, does not take a mesh made this way; it draws, casts shadows, is
         *    instanced and is picked like any other
         *  @param {Float32Array} vertexData - At least vertexCount * RENDER3D_VERTEX_FLOATS floats
         *  @param {Uint32Array|Uint16Array} indices - Three vertex numbers per triangle
         *  @param {number} [vertexCount] - The vertices in use, all the data holds by default
         *  @return {Mesh} */
        setVertexData(vertexData: Float32Array, indices: Uint32Array | Uint16Array, vertexCount?: number): Mesh;
        /** Add a triangle strip, joined to the previous one by invisible flat triangles so one mesh holds many strips
         *  - Strip order: the first three points make a triangle, then each point makes another with the two before it
         *  - List the first three points counter clockwise as seen from the front, or the face points away
         *    and may vanish when back faces are culled
         *  @param {Array<Vector3>} points - Strip order
         *  @param {Vector3|Array<Vector3>} [normals] - One for all or one per point, default up
         *  @param {Vector2|Array<Vector2>} [uvs] - One for all or one per point, default zero
         *  @param {Color|Array<Color>} [colors] - One for all or one per point, default white
         *  @return {Mesh} */
        addStrip(points: Array<Vector3>, normals?: Vector3 | Vector3[], uvs?: Vector2 | Vector2[], colors?: Color | Color[]): Mesh;
        /** Add triangles over their own vertices, the indexed form a model file comes in
         *  - The mesh becomes indexed: a strip mesh is turned into triangles first, and strips added later join as triangles
         *  - List each triangle counter clockwise as seen from the front, like a strip's first triangle
         *  @param {Array<Vector3>} points - Each vertex once
         *  @param {Array<number>} indices - Three vertex numbers per triangle, into points
         *  @param {Vector3|Array<Vector3>} [normals] - One for all or one per point, default up
         *  @param {Vector2|Array<Vector2>} [uvs] - One for all or one per point, default zero
         *  @param {Color|Array<Color>} [colors] - One for all or one per point, default white
         *  @return {Mesh} */
        addTriangles(points: Array<Vector3>, indices: Array<number>, normals?: Vector3 | Vector3[], uvs?: Vector2 | Vector2[], colors?: Color | Color[]): Mesh;
        /** Turn a strip mesh into the indexed form, each distinct vertex once and the real triangles over them, in place
         *  - An indexed mesh is left as it is; the builders make strips and a loader makes this, and either draws the same
         *  @return {Mesh} */
        toIndexed(): Mesh;
        /** Add a flat quad from four corners in loop order, counter clockwise seen from the front, a is the top left of the texture
         *  @param {Vector3} a
         *  @param {Vector3} b
         *  @param {Vector3} c
         *  @param {Vector3} d
         *  @param {Color|Array<Color>} [color] - One for all or one per corner
         *  @param {Array<Vector2>} [uvs] - One per corner, default across the tile
         *  @return {Mesh} */
        addQuad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, color?: Color | Color[], uvs?: Vector2[]): Mesh;
        /** Append another mesh transformed by a matrix, for building one shape out of several
         *  @param {Mesh} mesh
         *  @param {Matrix4|Vector3} [matrix] - Transform, or just a position to move it to
         *  @param {Color} [color] - Multiplies the appended vertex colors
         *  @return {Mesh} */
        combine(mesh: Mesh, matrix?: Vector3 | Matrix4, color?: Color): Mesh;
        /** Returns a new mesh: this one and its mirror image across the plane through the origin facing axis
         *  - For modeling half a shape against that plane, a part that crosses it overlaps its image
         *  @param {Vector3} [axis] - Faces the mirror plane, vec3(1,0,0) mirrors across x
         *  @return {Mesh} */
        mirror(axis?: Vector3): Mesh;
        /** Returns a new mesh of count copies of this one, each turned further around an axis through the origin
         *  @param {number} count - Copies, spaced evenly around the whole turn
         *  @param {Vector3} [axis] - Up by default
         *  @return {Mesh} */
        spin(count: number, axis?: Vector3): Mesh;
        /** Returns a new mesh of everything in this mesh or the other, see subtract
         *  @param {Mesh} mesh - Closed, as the builders make them apart from the open ones like buildGrid
         *  @param {Matrix4|Vector3} [matrix] - Places the other mesh, or just a position to move it to
         *  @return {Mesh} */
        union(mesh: Mesh, matrix?: Vector3 | Matrix4): Mesh;
        /** Returns a new mesh of this one with the other cut out of it, CSG with BSP trees
         *  - Both must be closed, every edge shared by two triangles, as the builders make them apart from the open
         *    ones like buildGrid and buildRibbon; the result is closed and indexed, and neither mesh changes
         *  - The faces a cut makes come from the other mesh's surface, turned to face out, with its normals, uvs and
         *    colors, so a smooth cylinder drills a round hole
         *  - Parts that overlap must be joined with union to be one solid, not with combine, mirror or spin, which
         *    leave them overlapping, and CSG then gives a wrong shape
         *  - Cuts split the triangles near them, so the result has more: a few thousand triangles take tens to a few
         *    hundred milliseconds, so build shapes this way at load time, not every frame; joining several cutters
         *    with union and cutting once is quicker than cutting with each in turn
         *  - Details closer than about 1e-4 are made one, so build a very small part larger and scale it after
         *  - A known limit: a long chain of cuts, a few dozen on one mesh, can now and then leave a small hole in a face,
         *    where an earlier cut's thin triangles mislead the next; the next CSG on it then asserts that it is not
         *    closed. Joining the cutters with union and cutting once, or building the shape again from its parts,
         *    keeps chains short
         *  @param {Mesh} mesh - Closed, as the builders make them apart from the open ones like buildGrid
         *  @param {Matrix4|Vector3} [matrix] - Places the other mesh, or just a position to move it to
         *  @return {Mesh}
         *  @example
         *  const wall = buildBox(vec3(4, 3, .5)).subtract(buildBox(vec3(1, 2, 1)), vec3(0, -.5, 0)); // a doorway */
        subtract(mesh: Mesh, matrix?: Vector3 | Matrix4): Mesh;
        /** Returns a new mesh of only what is in both this mesh and the other, see subtract
         *  @param {Mesh} mesh - Closed, as the builders make them apart from the open ones like buildGrid
         *  @param {Matrix4|Vector3} [matrix] - Places the other mesh, or just a position to move it to
         *  @return {Mesh} */
        intersect(mesh: Mesh, matrix?: Vector3 | Matrix4): Mesh;
        /** Scale every uv, so a whole texture repeats across the mesh when its TextureInfo wraps
         *  @param {Vector2|number} scale - Repeats across and up, a number for both
         *  @return {Mesh} */
        scaleUVs(scale: Vector2 | number): Mesh;
        /** Move, turn or scale every vertex in place, normals follow along
         *  @param {Matrix4|Vector3} matrix - Transform, or just an offset to move by
         *  @return {Mesh} */
        transform(matrix: Matrix4 | Vector3): Mesh;
        /** Turn the mesh inside out so it is lit and drawn from within, for rooms and domes
         *  @return {Mesh} */
        flipNormals(): Mesh;
        /** Set every vertex color
         *  @param {Color} color
         *  @return {Mesh} */
        setColor(color: Color): Mesh;
        /** Measure the axis aligned box around the vertices
         *  @return {{min: Vector3, max: Vector3}} */
        getBounds(): {
            min: Vector3;
            max: Vector3;
        };
        /** Move the mesh so the center of its bounds is on the origin
         *  @return {Mesh} */
        center(): Mesh;
        /** Scale the mesh evenly so its largest extent is a size, for loaded models of unknown units
         *  @param {number} [size]
         *  @return {Mesh} */
        fit(size?: number): Mesh;
        /** Measure the bounding sphere around the origin into radius; upload measures it as it packs, and calls this
         *  only with no WebGL
         *  @return {number} */
        computeRadius(): number;
        /** Derive normals from the triangles, of the strip or of the index list
         *  @param {boolean} [smooth] - Round the lighting across faces instead of giving each face a hard edge; flat
         *    normals on an indexed mesh give every corner its own vertex, and a strip that folds, where neighbors share
         *    vertices that can hold only one normal, is made indexed first; smooth normals join points on a grid of
         *    1e-5 world units, so a mesh much smaller than that is merged, made larger and scaled down by its object
         *  @return {Mesh} */
        computeNormals(smooth?: boolean): Mesh;
        /** Pack the vertices and create the GPU buffer, called automatically by render
         *  @return {Mesh} */
        upload(): Mesh;
        /** The mesh as an indexed triangle list, what upload sends to the GPU: the strip's real triangles over its
         *  distinct vertices, the joins between its pieces dropped and every triangle facing the way it did in the strip
         *  - Vertices are compared to a millionth, so two at one place with the same normal, uv and color are one
         *  @return {{vertices: Array<number>, indices: Array<number>}} - vertices are strip indices, one per distinct
         *    vertex; indices are the triangles, three per triangle, into vertices */
        getTriangles(): {
            vertices: Array<number>;
            indices: Array<number>;
        };
        /** Draw the mesh with the current draw state, batched with its other uses in the opaque stage
         *  @param {Matrix4|Vector3} [matrix] - Object transform, or just a position to draw it at
         *  @param {TileInfo|TextureInfo} [tileInfo] - Texture, mesh uvs map across the tile or the whole texture
         *  @param {Color} [color] - Tint */
        render(matrix?: Vector3 | Matrix4, tileInfo?: TileInfo | TextureInfo, color?: Color): void;
        /** Delete the GPU buffer now, the CPU arrays stay so the mesh can be rendered again
         *  - Optional, the buffer is freed anyway once the mesh is garbage collected, this frees it right away */
        dispose(): void;
    }
    /** Write one vertex in the GPU layout, RENDER3D_VERTEX_FLOATS floats, for vertex data given to mesh.setVertexData:
     *  its place, its normal, its uv and its color as RGBA bytes, in numbers so a loop over many makes no objects
     *  @param {Float32Array} floats - The vertex data
     *  @param {Uint32Array} ints - A view of the same buffer, for the color
     *  @param {number} j - The vertex's first float, its number times RENDER3D_VERTEX_FLOATS
     *  @param {number} x
     *  @param {number} y
     *  @param {number} z
     *  @param {number} nx - The normal, unit length
     *  @param {number} ny
     *  @param {number} nz
     *  @param {number} u - Across the tile, 0 to 1
     *  @param {number} v - Down the tile, 0 to 1
     *  @param {number} rgba - The color as color.rgbaInt() gives it
     *  @memberof Render3D */
    export function meshWriteVertex(floats: Float32Array, ints: Uint32Array, j: number, x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number, rgba: number): void;
    /** Floats in each vertex of the GPU layout: position xyz, normal xyz, uv, and the color as rgba bytes in the last
     *  one, what meshWriteVertex writes and mesh.setVertexData takes
     *  @type {number}
     *  @default
     *  @memberof Render3D */
    export const RENDER3D_VERTEX_FLOATS: number;
    /**
     * InstancedMesh3D - Many copies of one mesh drawn as one call, with their transforms kept on the GPU
     * - For big sets that mostly stay put: an instance costs nothing per frame until it changes, so a hundred thousand
     *   trees cost what one tree does; objects and drawMesh batch by themselves too, but rebuild their batch every frame
     * - setTransformAt, setMatrixAt and setColorAt change one instance, and only the changed range uploads before the
     *   next draw; the matrices and the colors are kept apart, so moving instances uploads 64 bytes each
     * - For many instances moving every frame, setTransforms places a run of them from arrays of positions, rotations
     *   and scales in one loop, the fastest way; or write matrixData directly and call markDirtyRange
     * - The instances are in world space; the object's own pos3D, rotation3D and scale3D do not move them
     * - The whole set is culled by one bounding sphere around the origin, worked out when culling reads it, or set by hand
     *   with radius; it casts and receives shadows like any object
     * - The object's flags cover the whole set, one emissive, one tileInfo, one shader; only the colors are per instance
     * - A mirrored instance, one with a negative scale, shows its inside unless the mesh is doubleSided
     * - A transparent set draws in one go in the transparent stage, its instances are not sorted against each other;
     *   the set sorts against other transparent draws by the object's position, so put pos3D at its middle
     * - pick, the raycast and the collect helpers do not see the instances, test them yourself from matrixData
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * const forest = new InstancedMesh3D(treeMesh, 1000);
     * for (let i = 0; i < 1000; ++i)
     *     forest.setTransformAt(i, randomGroundPos(), vec3(0, rand(2*PI), 0));
     */
    export class InstancedMesh3D extends EngineObject3D {
        /** Create a set of instances of a mesh, each at the origin in the object's color until it is set
         *  @param {Mesh} mesh
         *  @param {number} count - How many instances there is room for, all of them draw until count is lowered
         *  @param {TileInfo|TextureInfo} [tileInfo] - Texture for all of them
         *  @param {Color} [color] - The color they start with */
        constructor(mesh: Mesh, count: number, tileInfo?: TileInfo | TextureInfo, color?: Color);
        /** @property {number} - How many instances draw, the first ones, up to the count it was made with */
        count: number;
        /** @property {number} - How many instances it was made with */
        maxCount: number;
        /** @property {Float32Array} - Each instance's matrix, 16 floats, what moving them uploads; edit it directly and
         *  call markDirty for the instances changed */
        matrixData: Float32Array;
        /** @property {Float32Array} - Each instance's color and uv rect, 8 floats, uploaded only when they change; edit
         *  it directly and call markColorDirty for the instances changed */
        colorData: Float32Array;
        /** @property {number} - First instance whose matrix uploads before the next draw */
        dirtyStart: number;
        /** @property {number} - One past the last instance whose matrix uploads, nothing when it is not past dirtyStart */
        dirtyEnd: number;
        /** @property {number} - First instance whose color uploads before the next draw */
        colorDirtyStart: number;
        /** @property {number} - One past the last instance whose color uploads */
        colorDirtyEnd: number;
        /** @property {Float32Array|undefined} - Each instance's data, 4 floats, made by the first setDataAt: what a
         *  Shader's snippets read as vec4 instanceData; edit it directly and call markDataDirty for the instances
         *  changed
         *  @type {Float32Array|undefined} */
        dataValues: Float32Array | undefined;
        dataDirtyStart: number;
        dataDirtyEnd: number;
        /** @type {WebGLBuffer|undefined} */
        dataBuffer: WebGLBuffer | undefined;
        reachSquared: number;
        scaleSquared: number;
        boundsStart: number;
        boundsEnd: number;
        /** @type {number|undefined} */
        fixedRadius: number | undefined;
        buffer: WebGLBuffer | null | undefined;
        /** @type {WebGLBuffer|undefined} */
        colorBuffer: WebGLBuffer | undefined;
        /** @type {WebGLVertexArrayObject|undefined} */
        vao: WebGLVertexArrayObject | undefined;
        /** @type {WebGLBuffer|undefined} */
        vaoMeshBuffer: WebGLBuffer | undefined;
        bufferGeneration: number;
        uvRect: number[];
        /** Place an instance by its position, rotation and scale, what buildMatrix takes, written straight in with no
         *  matrix made; in world space
         *  @param {number} i
         *  @param {Vector3} [pos]
         *  @param {Vector3} [rotation] - Euler angles in radians
         *  @param {Vector3} [scale] */
        setTransformAt(i: number, pos?: Vector3, rotation?: Vector3, scale?: Vector3): void;
        /** Place a run of instances from arrays indexed by instance, plain or typed, as a game keeps them: each is placed
         *  as setTransformAt places it, all in one loop with nothing made, the fastest way to move many every frame;
         *  in world space
         *  @param {number} start - First instance
         *  @param {number} count - How many
         *  @param {ArrayLike<number>} x - Positions
         *  @param {ArrayLike<number>} y
         *  @param {ArrayLike<number>} z
         *  @param {ArrayLike<number>} [rx] - Euler angles in radians, all three or none for upright
         *  @param {ArrayLike<number>} [ry]
         *  @param {ArrayLike<number>} [rz]
         *  @param {ArrayLike<number>} [sx] - Scales, all three or none for 1
         *  @param {ArrayLike<number>} [sy]
         *  @param {ArrayLike<number>} [sz] */
        setTransforms(start: number, count: number, x: ArrayLike<number>, y: ArrayLike<number>, z: ArrayLike<number>, rx?: ArrayLike<number>, ry?: ArrayLike<number>, rz?: ArrayLike<number>, sx?: ArrayLike<number>, sy?: ArrayLike<number>, sz?: ArrayLike<number>): void;
        /** Place an instance, in world space
         *  @param {number} i
         *  @param {Matrix4} matrix */
        setMatrixAt(i: number, matrix: Matrix4): void;
        /** The matrix of an instance
         *  @param {number} i
         *  @return {Matrix4} */
        getMatrixAt(i: number): Matrix4;
        /** Color an instance
         *  @param {number} i
         *  @param {Color} color */
        setColorAt(i: number, color: Color): void;
        /** Give an instance four numbers of the game's own, which a Shader's snippets read as vec4 instanceData, in the
         *  vertex code and the fragment code, the shadow map too, like a tile's height or a sprite's foot line; an
         *  instance not given any reads zeros, and so does every draw that is not of a set with data
         *  @param {number} i
         *  @param {number} [x]
         *  @param {number} [y]
         *  @param {number} [z]
         *  @param {number} [w] */
        setDataAt(i: number, x?: number, y?: number, z?: number, w?: number): void;
        /** Note that a run of instances' data changed, for code that writes dataValues directly; setDataAt calls this
         *  @param {number} start - First instance
         *  @param {number} [end] - One past the last */
        markDataDirty(start: number, end?: number): void;
        /** Note that an instance's matrix changed, so it uploads before the next draw and the bounds take it in when
         *  they are read; setTransformAt and setMatrixAt call this, and so must an edit made straight to matrixData
         *  @param {number} i */
        markDirty(i: number): void;
        /** Note that a run of instances' matrices changed, for code that writes matrixData directly, the lowest level
         *  way to move many: they upload before the next draw and the bounds take them in when they are read
         *  @param {number} start - First instance
         *  @param {number} end - One past the last */
        markDirtyRange(start: number, end: number): void;
        /** Note that an instance's color changed, so it uploads before the next draw; setColorAt calls this, and so must
         *  an edit made straight to colorData
         *  @param {number} i */
        markColorDirty(i: number): void;
        set radius(arg: number);
        /** Radius of the sphere around the origin that holds every instance set so far, for culling: the farthest
         *  instance, and the mesh's size at the largest scale; it only grows, and takes in the instances set since it
         *  was last read, so with frustum culling off it is never worked out. Set it to fix the sphere, which a big set
         *  that is culled can use to skip that work, and set it to undefined to go back to the bounds
         *  @return {number} */
        get radius(): number;
    }
    /**
     * Spin a flat outline around the Y axis to make a round shape, like a vase or a wheel
     * - profile is [[radius, y], ...] from bottom to top, or vec2(radius, y) points
     * - A profile that ends where it starts makes a closed ring like a donut
     * - An end left open, with a radius and no cap, makes the mesh doubleSided so its inside shows
     * - An end on the axis smooth shades as a round pole like a sphere's when its segment is within 45 degrees of
     *   level, and as a point like a cone's tip when it is steeper
     * @param {Array<Array<number>|Vector2>} points - The profile
     * @param {number} [sides] - Around the axis
     * @param {boolean} [smooth] - Defaults to render3D.smoothShading
     * @param {boolean} [capped] - Close the ends that have a radius with flat discs
     * @return {Mesh}
     * @memberof Render3D
     * @example
     * const vase = buildLathe([[0, -1], [.8, -.3], [.9, .2], [.4, .6], [0, 1]], 12);
     */
    export function buildLathe(points: Array<Array<number> | Vector2>, sides?: number, smooth?: boolean, capped?: boolean): Mesh;
    /**
     * Build a cylinder standing on the Y axis, centered on the origin
     * @param {number} [size] - Diameter
     * @param {number} [height]
     * @param {number} [sides] - Around
     * @param {boolean} [smooth] - Defaults to render3D.smoothShading
     * @param {boolean} [capped] - Close the ends
     * @param {number} [bevel] - Size of the cut on the top and bottom rims, clamped to the radius and half the height
     * @param {number} [bevelSegments] - Steps around each rim, 1 for a flat chamfer
     * @return {Mesh}
     * @memberof Render3D
     */
    export function buildCylinder(size?: number, height?: number, sides?: number, smooth?: boolean, capped?: boolean, bevel?: number, bevelSegments?: number): Mesh;
    /**
     * Build a sphere centered on the origin
     * @param {number} [size] - Diameter
     * @param {number} [sides] - Around
     * @param {number} [rings] - Top to bottom
     * @param {boolean} [smooth] - Defaults to render3D.smoothShading
     * @return {Mesh}
     * @memberof Render3D
     */
    export function buildSphere(size?: number, sides?: number, rings?: number, smooth?: boolean): Mesh;
    /**
     * Build a cone standing on the Y axis, centered on the origin, the point up
     * @param {number} [size] - Diameter of the base
     * @param {number} [height]
     * @param {number} [sides] - Around
     * @param {boolean} [smooth] - Defaults to render3D.smoothShading
     * @param {boolean} [capped] - Close the base
     * @param {number} [bevel] - Size of the cut on the base rim, clamped to the radius and half the slanted side
     * @param {number} [bevelSegments] - Steps around the rim, 1 for a flat chamfer
     * @return {Mesh}
     * @memberof Render3D
     */
    export function buildCone(size?: number, height?: number, sides?: number, smooth?: boolean, capped?: boolean, bevel?: number, bevelSegments?: number): Mesh;
    /**
     * Build a capsule standing on the Y axis, centered on the origin: a cylinder with a half sphere on each end
     * @param {number} [size] - Diameter
     * @param {number} [height] - Total height including the rounded ends, at least the size
     * @param {number} [sides] - Around
     * @param {number} [rings] - On each end
     * @param {boolean} [smooth] - Defaults to render3D.smoothShading
     * @return {Mesh}
     * @memberof Render3D
     */
    export function buildCapsule(size?: number, height?: number, sides?: number, rings?: number, smooth?: boolean): Mesh;
    /**
     * Build a donut lying flat around the Y axis
     * @param {number} [size] - Diameter of the whole donut, outside edge to outside edge
     * @param {number} [tubeSize] - Diameter of the tube
     * @param {number} [sides] - Around the ring
     * @param {number} [tubeSides] - Around the tube
     * @param {boolean} [smooth] - Defaults to render3D.smoothShading
     * @return {Mesh}
     * @memberof Render3D
     */
    export function buildTorus(size?: number, tubeSize?: number, sides?: number, tubeSides?: number, smooth?: boolean): Mesh;
    /**
     * Build a box centered on the origin, six flat faces with uvs covering each face
     * - bevel cuts its edges and corners: 1 segment is a flat chamfer, more round them, and the biggest bevel, half
     *   the smallest side, rounds a cube into a ball
     * @param {Vector3|number} [size] - Full size, a number for a cube
     * @param {number} [bevel] - Size of the cut on each edge, clamped to half the smallest side
     * @param {number} [bevelSegments] - Steps around each edge, 1 for a flat chamfer
     * @return {Mesh}
     * @memberof Render3D
     */
    export function buildBox(size?: number | Vector3, bevel?: number, bevelSegments?: number): Mesh;
    /**
     * Build a heightfield grid in the XZ plane centered on the origin
     * - smooth rounds the lighting across cells and colors each corner
     * - flat lights and colors each cell on its own, so a checkerboard stays crisp
     * - doubleSided, a sheet seen from both sides; turn it off for ground only ever seen from above
     * - One cell is a plain square, render3D.planeMesh and planeMeshDoubleSided are shared ones
     * @param {Vector2|number} [size] - World size along X and Z, a number for a square
     * @param {Vector2|number} [segments] - Cells along X and Z, a number for both
     * @param {Color|function(number, number): Color} [color] - One Color for the whole grid, or (x, z) => Color
     * @param {function(number, number): number} [heightFunction] - (x, z) => y, default flat
     * @param {boolean} [smooth] - Defaults to render3D.smoothShading with a heightFunction; a flat grid is flat shaded,
     *   since its light is even anyway and smoothing would only blend its cell colors; pass smooth to blend a gradient
     * @return {Mesh}
     * @memberof Render3D
     * @example
     * const ground = buildGrid(vec2(20), 10, (x, z)=> (floor(x / 2) + floor(z / 2)) & 1 ? GRAY : WHITE); // 2 unit checks
     */
    export function buildGrid(size?: number | Vector2, segments?: number | Vector2, color?: Color | ((arg0: number, arg1: number) => Color), heightFunction?: (arg0: number, arg1: number) => number, smooth?: boolean): Mesh;
    /**
     * Build a lit ribbon along a path, for roads, tracks and walls
     * - Each segment is a flat quad, the sides are across the path in the plane of the up vector
     * - doubleSided, so it is seen and lit from below as well
     * @param {Array<Vector3>} points - Center line in order
     * @param {number|Array<number>} [width] - Full width, one for all or one per point
     * @param {Color|Array<Color>} [color] - One for all or one per point
     * @param {boolean} [closed] - Join the last point back to the first
     * @param {Vector3} [up] - Which way the ribbon faces
     * @return {Mesh}
     * @memberof Render3D
     * @example
     * const road = buildRibbon(trackPoints, 8, GRAY, true); // a loop of road
     */
    export function buildRibbon(points: Array<Vector3>, width?: number | number[], color?: Color | Color[], closed?: boolean, up?: Vector3): Mesh;
    /**
     * Build a hull from a row of diamond shaped slices along Z, for ships, planes and cars
     * - Each slice is [z, width, top, bottom, sideHeight]
     * - sideHeight is 0 to 1 and puts the side corners between the bottom and the top
     * - List the slices nose first, with the nose at the largest z
     * @param {Array<Array<number>>} stations
     * @return {Mesh}
     * @memberof Render3D
     * @example
     * const hull = buildLoft([[1.2, .4, .2, -.1], [0, 1.4, .5, -.4], [-1, 1, .3, -.3]]);
     */
    export function buildLoft(stations: Array<Array<number>>): Mesh;
    /**
     * Build a sky dome: a sphere colored by direction, wound to be seen from inside
     * - set it as render3D.sky and the pass draws it around the camera behind everything
     * @param {Color} [topColor] - Straight up
     * @param {Color} [horizonColor] - Level with the camera
     * @param {Color} [bottomColor] - Straight down, what a camera looking at the ground sees past its edge; defaults to the
     *   horizon color
     * @param {number} [sides] - Around
     * @param {number} [rings] - Top to bottom
     * @return {Mesh}
     * @memberof Render3D
     */
    export function buildSky(topColor?: Color, horizonColor?: Color, bottomColor?: Color, sides?: number, rings?: number): Mesh;
    /** Make a normal map from a height at each pixel, for bumps and grooves with no image file: the slope at each pixel
     *  from its neighbors' heights, taken around the edges so the map tiles; set it as an object's normalMap
     *  @param {Vector2} size - In pixels
     *  @param {function(number, number): number} heightFunction - The height at a pixel, x across and y down, 0 to 1
     *    by custom, though only how it changes counts
     *  @param {number} [strength] - How steep the slopes are: a height change of 1 over one pixel leans the normal
     *  by strength
     *  @return {TextureInfo} - Wraps; headless it has no image
     *  @memberof Render3D */
    export function normalMapFromHeight(size: Vector2, heightFunction: (arg0: number, arg1: number) => number, strength?: number): TextureInfo;
    /**
     * Turn a sprite into a 3D block model by giving its pixels thickness
     * - A pixel counts as solid when it is more than half opaque
     * - Each pixel keeps its own color, so white art takes the object's tint
     * - Runs of matching pixels merge into one face, and side walls appear only at the sprite's edges
     * - A texture's pixels are read once and kept, so redrawing a canvas texture will not change what this builds
     * - Pixels can also be an array of rows, each a Color, a truthy value for white, or a falsy value for empty
     * @param {TileInfo|Array<Array<Color|number|boolean>>} pixels - A tile from a loaded texture, or rows of pixels,
     *  each a Color (empty when see through), a truthy value for white or a falsy value for empty
     * @param {Vector2} [size] - World width and height of the whole tile, centered like buildBox
     * @param {number} [depth] - Thickness along Z
     * @return {Mesh}
     * @memberof Render3D
     * @example
     * new EngineObject3D(vec3(), buildExtrude(tile(3, 16), vec2(2), .5)); // a chunky version of tile 3
     */
    export function buildExtrude(pixels: TileInfo | Array<Array<Color | number | boolean>>, size?: Vector2, depth?: number): Mesh;
    /**
     * Build a mesh of extruded text from an image font, the engine font by default so it needs no assets
     * - Each glyph is extruded once per font and reused, the block is centered and faces +Z
     * - Newlines stack downward, spaced a little wider than the character height so the sides do not collide
     * - Every call builds a new mesh, dispose the old one when text changes often
     * - Glyphs are white in the engine font, so the object's color tints the text
     * @param {string|number} text
     * @param {number} [size] - Character height in world units
     * @param {number} [depth] - Thickness along Z
     * @param {ImageFont} [font] - Defaults to engineImageFont
     * @return {Mesh}
     * @memberof Render3D
     * @example
     * new EngineObject3D(vec3(0, 2, 0), buildText3D('HELLO'), undefined, YELLOW);
     */
    export function buildText3D(text: string | number, size?: number, depth?: number, font?: ImageFont): Mesh;
    /**
     * HeightMap - Terrain from a grid of heights: an object that draws itself, and that objects with collideLevel stand on
     * - heights is a 2D array [row][column] of 0 to 1 values
     * - Row 0 is the far edge at -Z and column 0 is the left edge at -X
     * - It can be an image instead, where the red channel is the height
     * - colors is an optional 2D array of Colors or an image, sampled per vertex
     * - images are read through a canvas, so they must be same origin or loaded with crossOrigin set
     * - pos3D is the center of the map, its grid spans mapSize on X and Z around it, and a full value is height above it
     * - getHeight, getNormal, getColor and raycast are in world space, with the map's position taken off
     * - It stays upright and unscaled, its lookups do not turn with it
     * - A game on a map keeps its bodies on it: one that walks onto it from off its edge is set on the ground there,
     *   however high the edge stands, so a map that can be left has a wall or lower ground around it
     * - To be a lift, it moves by its velocity3D, which moves it before the objects and carries what stands on it; one
     *   moved by setting pos3D, or in its own update, leaves a rider behind, a fast one dropping it through
     * - A body walking down over a crest keeps the ground from one level shape onto another and from one solid onto
     *   another, but from a level shape onto a solid ramp going down, or a solid onto one, it hops down, in the air for
     *   a few frames; join a slope to a level shape with a level shape
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * const terrain = new HeightMap(heightImage, vec2(100, 100), 10, colorImage);
     * const y = terrain.getHeight(x, z); // stand things on it, or give them collideLevel
     */
    export class HeightMap extends EngineObject3D {
        /** Create a height map from an array or an image, it draws itself and joins the level's collision
         *  @param {Array<Array<number>>|HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|TextureInfo} heights
         *  @param {Vector2} [mapSize] - World size along X and Z
         *  @param {number} [height] - World height of a full value
         *  @param {Array<Array<Color>>|HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|TextureInfo} [colors]
         *  @param {Vector3} [pos3D] - Center of the map
         *  @param {boolean} [smooth] - Defaults to render3D.smoothShading */
        constructor(heights: Array<Array<number>> | HTMLImageElement | HTMLCanvasElement | OffscreenCanvas | TextureInfo, mapSize?: Vector2, height?: number, colors?: OffscreenCanvas | HTMLCanvasElement | HTMLImageElement | TextureInfo | Color[][], pos3D?: Vector3, smooth?: boolean);
        /** @property {Array<Array<number>>} - Heights 0-1 as [row][column], rows along Z, rebuild() after changing them */
        heights: number[][];
        /** @property {Array<Array<Color>>|undefined} - Vertex colors as [row][column], undefined for white
         *  @type {Array<Array<Color>>|undefined} */
        colors: Array<Array<Color>> | undefined;
        /** @property {Vector2} - World size along X and Z, rebuild() after changing it */
        mapSize: Vector2;
        /** @property {number} - World height of a full value, rebuild() after changing it */
        height: number;
        /** @type {Array<number>} */
        heightRange: Array<number>;
        /** @type {number} */
        steepestFace: number;
        /** @property {boolean} - Smooth shading, rebuild() after changing it */
        smooth: boolean;
        /** Number of rows, along Z
         *  @return {number} */
        get rows(): number;
        /** Number of columns, along X
         *  @return {number} */
        get columns(): number;
        /** World height at a position, exactly the height of the mesh buildMesh draws there, clamped at the edges
         *  @param {number|Vector3} x - X, or a position to take X and Z from
         *  @param {number} [z]
         *  @return {number} */
        getHeight(x: number | Vector3, z?: number): number;
        /** Surface normal at a position, from the slope across a sample
         *  @param {number|Vector3} x - X, or a position to take X and Z from
         *  @param {number} [z]
         *  @return {Vector3} */
        getNormal(x: number | Vector3, z?: number): Vector3;
        /** Color of the nearest sample to a position, white when there are no colors
         *  @param {number|Vector3} x - X, or a position to take X and Z from
         *  @param {number} [z]
         *  @return {Color} */
        getColor(x: number | Vector3, z?: number): Color;
        /** Distance along a ray to where it crosses the terrain surface, or undefined for a miss
         *  - Exact: the ground is flat inside each triangle, so the ray is checked between each grid line and
         *    cell diagonal it crosses, and a hill it only grazes is still hit
         *  - A ray that starts under the ground crosses on its way out, so the hit is still on the surface
         *  @param {Ray3D} ray - From screenToRay, or any ray
         *  @param {number} [maxDistance] - How far along the ray to look, in its own units, as far as the map by default
         *  @return {number|undefined} */
        raycast(ray: Ray3D, maxDistance?: number): number | undefined;
        /** Build the terrain mesh, one vertex per sample, centered on the map's own origin
         *  @param {boolean} [smooth] - Defaults to render3D.smoothShading
         *  @return {Mesh} */
        buildMesh(smooth?: boolean): Mesh;
        /** Make the mesh again from the heights and colors, after changing them, smooth, mapSize or height */
        rebuild(): void;
        /** How far along a ray the surface is, for picking, see raycast
         *  @param {Ray3D} ray
         *  @return {number|undefined}
         *  @ignore */
        levelRaycast3D(ray: Ray3D): number | undefined;
        /** Where a short move goes under the surface, for a particle's move in one frame: the part of the move made
         *  before it, 0 to 1, and the surface normal there; undefined when it stays above, starts under, or is off the map
         *  @param {Vector3} from
         *  @param {Vector3} to
         *  @return {{distance: number, normal: Vector3}|undefined}
         *  @ignore */
        levelSegment3D(from: Vector3, to: Vector3): {
            distance: number;
            normal: Vector3;
        } | undefined;
        /** The normal of the triangle at a place, not smoothed across the cells as getNormal's, so a cliff one cell wide
         *  is as steep at its edges as in its middle, for the wall rule
         *  @param {number} x
         *  @param {number} z
         *  @return {Vector3}
         *  @ignore */
        faceNormal(x: number, z: number): Vector3;
        /** Where a move across the map first meets a face that rises past its step: ground steeper than a slope, each
         *  face measured from where its run of steep ground began, or from the foot, a quarter of a cell at a time, so
         *  each riser of a stair is measured alone and climbs though they add up past the step, while a cliff is met
         *  whole however slowly it is walked into and at whatever angle; the face's way across, toward higher ground,
         *  and how far along the move
         *  @param {Vector3} from
         *  @param {Vector3} to
         *  @param {number} foot - The height of its foot at the start, or of the ground under it when that is higher
         *  @param {number} step - How much a face may rise
         *  @param {number} steep - The least normal y that is not a wall
         *  @param {number} ahead - How far past the end it looks at least, so a slow walk up a cliff is a walk into it
         *  @param {number} [side] - Half its width, how far past the end it looks when that is more
         *  @return {{nx: number, nz: number, distance: number}|undefined}
         *  @ignore */
        wallAhead(from: Vector3, to: Vector3, foot: number, step: number, steep: number, ahead: number, side?: number): {
            nx: number;
            nz: number;
            distance: number;
        } | undefined;
        /** Keep an object above the ground, called by the engine for each object with collideLevel
         *  @param {EngineObject3D} o
         *  @param {Vector3} oldPos - Where it was before it moved
         *  @param {boolean} [wasOn] - It stood on this shape last frame, or on another level shape and no shape grounded it
         *    this frame, a second pass, so it is followed down from a seam
         *  @ignore */
        levelCollide3D(o: EngineObject3D, oldPos: Vector3, wasOn?: boolean): void;
    }
    /**
     * MeshCollider - A level shape made of a mesh's triangles, which objects with collideLevel land on, slide along and
     * walk up, as on a HeightMap: a level's floors, walls, ramps and rocks, often a low poly mesh made for collision
     * - It draws nothing: make an EngineObject3D with the same mesh to see it, or with a mesh of its own to show more
     *   than collides; Debug Physics on the debug overlay draws its edges
     * - An object collides with it as a capsule as tall as its height and as wide as its narrowest side, so it rides up
     *   a step and over small bumps, one up to half its radius at a slow walk and up to most of its radius at a run,
     *   and one with collideAsSphere3D as its sphere; a flat
     *   wide object, as a plank, is a sphere as thick as it is, at its middle, and its turn is not taken into account
     * - Its triangles are taken from the mesh in world space where it is, through its pos3D, rotation3D and scale3D, and
     *   taken again when it moves; call rebuild() after changing the mesh
     * - Any mesh works, a strip, an indexed one, a loaded model or one given its vertex data; both sides of a triangle
     *   collide
     * - A fast object is moved in steps no longer than half its radius, so it does not go through a thin wall, up to 64
     *   steps a frame, so one moving more than 32 radii a frame may
     * - Particles with collideLevel hit it, render3D.pick and the camera's wall test hit its triangles, both sides
     * - A V between two steep faces, a gully, holds an object standing in it only when both faces are in one
     *   MeshCollider: a gully made of two, or of a MeshCollider beside a HeightMap, lets it sink into the sides and is
     *   never ground, so make a gully one collider, or a HeightMap
     * - An object walking across a steep gully, into one of its sides, rides a little up that side and drops back, so it
     *   is on the ground only part of the time and a jump there may not come; walking along a gully holds it, so make
     *   one wide enough, or its sides gentle enough, that a body is not pushed into a side to cross it
     * - A gap that closes on an object, a V floor rising under a ceiling, squeezes it through one or the other, as no
     *   collider can hold a body in less room than it has; leave a level room for its bodies
     * - To be a lift, it moves by its velocity3D, which moves it before the objects and carries what stands on it; one
     *   moved by setting pos3D, or in its own update, leaves a rider behind, a fast one dropping it through
     * - A body walking down over a crest keeps the ground from one level shape onto another and from one solid onto
     *   another, but from a level shape onto a solid ramp going down, or a solid onto one, it hops down, in the air for
     *   a few frames; join a slope to a level shape with a level shape
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * const level = await loadOBJ('level-collision.obj');
     * new MeshCollider(level.mesh);
     */
    export class MeshCollider extends EngineObject3D {
        /** Make a mesh a level shape, it joins the level's collision
         *  @param {Mesh} mesh
         *  @param {Vector3} [pos3D] */
        constructor(mesh: Mesh, pos3D?: Vector3);
        /** @type {Float64Array} */
        triangles: Float64Array;
        /** @type {Float64Array} */
        normals: Float64Array;
        triangleCount: number;
        /** @type {Float64Array|undefined} */
        bakedMatrix: Float64Array | undefined;
        /** @type {{size: number, cells: Map<number, Array<number>>, big: Array<number>, min: Vector3, max: Vector3,
         *  seen: Int32Array, stamp: number}|undefined} */
        grid: {
            size: number;
            cells: Map<number, Array<number>>;
            big: Array<number>;
            min: Vector3;
            max: Vector3;
            seen: Int32Array;
            stamp: number;
        } | undefined;
        movedBy: Vector3;
        movedPass: number;
        /** Take the triangles from the mesh again, after it changed */
        rebuild(): void;
        /** Keep an object out of the triangles, called by the engine for each object with collideLevel
         *  @param {EngineObject3D} o
         *  @param {Vector3} oldPos - Where it was before it moved
         *  @param {boolean} [wasOn] - It stood on this shape last frame, or on another level shape and no shape grounded it
         *    this frame, a second pass, so it is followed down from a seam
         *  @param {boolean} [fromOther] - That level shape was another, so it is looked for below as far as it moved
         *  @ignore */
        levelCollide3D(o: EngineObject3D, oldPos: Vector3, wasOn?: boolean, fromOther?: boolean): void;
        /** Where a short move first meets a triangle, for a particle's move in one frame: the part of the move made
         *  before it, 0 to 1, and the triangle's normal facing back along the move; undefined when it meets none
         *  @param {Vector3} from
         *  @param {Vector3} to
         *  @return {{distance: number, normal: Vector3}|undefined}
         *  @ignore */
        levelSegment3D(from: Vector3, to: Vector3): {
            distance: number;
            normal: Vector3;
        } | undefined;
        /** How far along a ray its nearest triangle is, either side, in the ray's own units, for picking and the camera's
         *  wall test, or undefined
         *  @param {Ray3D} ray
         *  @return {number|undefined}
         *  @ignore */
        levelRaycast3D(ray: Ray3D): number | undefined;
    }
    /** What VoxelMap.raycast finds: how far along the ray, the block's cell and type, and the normal of the face it comes in
     *  through
     *  @typedef {{distance: number, cell: Vector3, normal: Vector3, type: number}} VoxelHit
     *  @memberof Render3D */
    /**
     * VoxelMap - A grid of blocks, a 3D tile map: it draws itself, and objects with collideLevel collide with it
     * - pos3D is its corner, as a 2D tile layer's is, and each cell is one world unit, so cell (x, y, z) fills
     *   pos3D + (x..x+1, y..y+1, z..z+1); it stays upright and unscaled at the root
     * - A block's type is a number from 1 to 255, 0 is empty; a type shows that tile of the sheet on every face unless
     *   setBlockType gives it its own faces, or makes it see-through or transparent
     * - Faces between blocks are left out, and the map is drawn in chunks of 16 cells a side, a chunk built again only
     *   when a block in or beside it changes
     * - Objects with collideLevel collide with it, see EngineObject3D.collideWithVoxel, and raycast finds the block a ray
     *   hits and the face it comes in through
     * - Its blocks are walls: a body walking into one stops however low it stands over the ground beside it, there is no
     *   step up onto it as a HeightMap or a MeshCollider has, so a game jumps onto blocks or lays its floors level
     * - To be a lift, it moves by its velocity3D, which moves it before the objects and carries what stands on it; one
     *   moved by setting pos3D, or in its own update, leaves a rider behind, a fast one dropping it through
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * const map = new VoxelMap(vec3(), vec3(32, 16, 32), tile(0, 16));
     * map.setBlockType(1, {top: 0, side: 1, bottom: 2}); // grass
     * map.setVoxel(vec3(3, 0, 5), 1);
     */
    export class VoxelMap extends EngineObject3D {
        /** Create a voxel map, it draws itself and joins the level's collision
         *  @param {Vector3} [pos3D] - Its corner
         *  @param {Vector3} [mapSize] - Cells along X, Y and Z
         *  @param {TileInfo} [tileInfo] - The sheet's first tile, as for a TileLayer, a block's type counts tiles from it;
         *    give the tiles a border of their own edge pixels, 2 or more, and that padding, or the blurred mipmaps of the
         *    distance blend each tile with the ones beside it and show seams along the block edges */
        constructor(pos3D?: Vector3, mapSize?: Vector3, tileInfo?: TileInfo);
        /** @property {Vector3} - Cells along X, Y and Z */
        mapSize: Vector3;
        /** @property {TileInfo} - The sheet's first tile, rebuild() after changing it or resizing its texture */
        tileInfo: TileInfo;
        /** @property {Uint8Array} - The block type of each cell, x + mapSize.x * (y + mapSize.y * z), 0 empty; call
         *  rebuild() after changing it directly */
        data: Uint8Array;
        /** @property {boolean} - Darken the corners where blocks meet, rebuild() after changing it */
        ambientOcclusion: boolean;
        chunkCount: Vector3;
        /** @type {Array<Mesh|undefined>} */
        chunkMeshes: Array<Mesh | undefined>;
        /** @type {Array<Mesh|undefined>} */
        chunkTransparentMeshes: Array<Mesh | undefined>;
        /** @type {Array<Vector3>} */
        chunkCenters: Array<Vector3>;
        /** @type {Set<number>} */
        chunksChanged: Set<number>;
        /** @type {Array<{faces: Array<number>, seeThrough: boolean, transparent: boolean, doubleSided: boolean}|undefined>} */
        blockTypes: Array<{
            faces: Array<number>;
            seeThrough: boolean;
            transparent: boolean;
            doubleSided: boolean;
        } | undefined>;
        /** @type {Map<number, Array<Vector2>>} */
        tiles: Map<number, Array<Vector2>>;
        /** The block type at a cell, 0 for empty or outside the map
         *  @param {Vector3} cell
         *  @return {number} */
        getVoxel(cell: Vector3): number;
        /** The block type at whole number cell coordinates, 0 outside
         *  @param {number} x
         *  @param {number} y
         *  @param {number} z
         *  @return {number}
         *  @ignore */
        voxelAt(x: number, y: number, z: number): number;
        /** Set the block at a cell, 0 clears it; a cell outside the map is ignored
         *  @param {Vector3} cell
         *  @param {number} type - 0 to 255 */
        setVoxel(cell: Vector3, type: number): void;
        /** Mark the chunk holding a cell as changed, a cell outside the map has none
         *  @param {number} x
         *  @param {number} y
         *  @param {number} z
         *  @ignore */
        markChunk(x: number, y: number, z: number): void;
        /** Give a block type its own faces, or make it see-through or transparent
         *  @param {number} type - 1 to 255
         *  @param {number|Array<number>|{top?: number, side: number, bottom?: number}} faces - A tile index for every face,
         *    six in the order +x, -x, +y, -y, +z, -z, or the side's with the top and bottom's, which default to the side's
         *  @param {{seeThrough?: boolean, transparent?: boolean, doubleSided?: boolean}} [options] - seeThrough for holes
         *    in its texture, like leaves, so the blocks beside it keep their faces; transparent to blend, like glass or
         *    water, drawn in the transparent stage, and see-through too; doubleSided for faces seen from inside the
         *    block as well, like water, whose surface then shows from under it */
        setBlockType(type: number, faces: number | Array<number> | {
            top?: number;
            side: number;
            bottom?: number;
        }, { seeThrough, transparent, doubleSided }?: {
            seeThrough?: boolean;
            transparent?: boolean;
            doubleSided?: boolean;
        }): void;
        /** A block type's faces and how it is seen through
         *  @param {number} type
         *  @return {{faces: Array<number>, seeThrough: boolean, transparent: boolean, doubleSided: boolean}}
         *  @ignore */
        blockType(type: number): {
            faces: Array<number>;
            seeThrough: boolean;
            transparent: boolean;
            doubleSided: boolean;
        };
        /** Build every chunk again, after changing data directly or ambientOcclusion */
        rebuild(): void;
        /** Build the chunks that changed, the map calls it before it draws */
        buildChunks(): void;
        /** Build one chunk's meshes, a face for each block side that shows
         *  @param {number} index
         *  @ignore */
        buildChunk(index: number): void;
        /** The uvs of a tile's corners, top left, bottom left, top right, bottom right, the tile counted from the map's
         *  first tile as a TileLayer counts them; kept, and shared by every face that shows it
         *  @param {number} index
         *  @return {Array<Vector2>}
         *  @ignore */
        tileUVs(index: number): Array<Vector2>;
        /** Whether a box hits a block that stops the object, see EngineObject3D.collideWithVoxel
         *  @param {Vector3} pos - Center of the box in the world
         *  @param {Vector3} size
         *  @param {EngineObject3D} o
         *  @return {boolean}
         *  @ignore */
        boxBlocked(pos: Vector3, size: Vector3, o: EngineObject3D): boolean;
        /** Keep an object out of the blocks, one axis at a time as 2D tiles do, called by the engine for each object with
         *  collideLevel; a sphere collides as its box, and one moving more than about a cell a frame can pass through
         *  - One already in blocks, as when a block is set on it, is pushed up to stand on those in its lower half when
         *    there is room, or else left free to move out of them, but not into any it is not in already
         *  @param {EngineObject3D} o
         *  @param {Vector3} oldPos - Where it was before it moved
         *  @ignore */
        levelCollide3D(o: EngineObject3D, oldPos: Vector3): void;
        /** The first block a ray hits, walking the grid cell by cell: its distance along the ray, its cell, the normal of
         *  the face it comes in through, which a new block goes against, and its type
         *  - A ray that starts inside a block hits it at 0, its normal back along the ray
         *  @param {Ray3D} ray - Its distance is in the ray's own units, as the other raycasts
         *  @param {number} [maxDistance]
         *  @param {function(number, Vector3): boolean} [test] - (type, cell) says which blocks count, every block by default
         *  @return {VoxelHit|undefined} */
        raycast(ray: Ray3D, maxDistance?: number, test?: (arg0: number, arg1: Vector3) => boolean): VoxelHit | undefined;
        /** How far along a ray the first block is, for picking, see raycast
         *  @param {Ray3D} ray
         *  @return {number|undefined}
         *  @ignore */
        levelRaycast3D(ray: Ray3D): number | undefined;
        /** Where a short move goes into a block, for a particle's move in one frame: the part of the move made before it,
         *  0 to 1, and the normal of the face it comes in through; undefined when it hits none, or starts inside one; a
         *  move that starts on a block's face, coming in, hits it at 0
         *  @param {Vector3} from
         *  @param {Vector3} to
         *  @return {{distance: number, normal: Vector3}|undefined}
         *  @ignore */
        levelSegment3D(from: Vector3, to: Vector3): {
            distance: number;
            normal: Vector3;
        } | undefined;
        /** Draw the chunks, each at its center, with the whole texture so each face shows its own tile
         *  @param {boolean} transparent
         *  @ignore */
        renderChunks(transparent: boolean): void;
    }
    /**
     * Light3D - A light that is an EngineObject3D, so it can move, follow a parent or be destroyed like anything else
     * - A point light: it lights what is near it and fades out by its radius, DirectionalLight3D shines from far away
     * - A coneAngle makes it a spotlight: it shines along its own forward, turned by rotation3D or by what it is
     *   attached to, inside the cone, fading over the part of it coneSoftness says
     * - The sun, render3D.sunDirection, casts the shadows; a spotlight can cast them in its place, see
     *   render3D.shadowLight; the other lights light and make highlights without one
     * - Only the 8 lights nearest the camera are used each frame
     * - radius is where the light fades out, and it fades fast, so a small radius wants a higher intensity
     * - intensity multiplies the color, above 1 for a light brighter than white
     * - radius is a world distance, so scale3D does not change it
     * - An alpha, an intensity or a radius of 0 switches it off, and a light that is off takes none of those slots
     * - Draws nothing but its glow, when it has one; add a small emissive mesh if the lamp itself should be seen
     * - addFlare gives it a lens flare, see LensFlare3D
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * const torch = new Light3D(vec3(0, 3, 0), 10, hsl(.1, 1, .65));
     * torch.addFlare();   // light in the lens when the torch is in view
     */
    export class Light3D extends EngineObject3D {
        /** Create a point light
         *  @param {Vector3} [pos3D] - Where it is
         *  @param {number} [radius] - Distance where the light fades to nothing
         *  @param {Color} [color] - Light color, its alpha fades it
         *  @param {number} [intensity] - Brightness, multiplies the color, above 1 is brighter than white */
        constructor(pos3D?: Vector3, radius?: number, color?: Color, intensity?: number);
        /** @property {number} - Distance where the light fades to nothing */
        radius: number;
        /** @property {number} - Brightness, multiplies the color, above 1 is brighter than white */
        intensity: number;
        /** @property {boolean} - Shine from far away, from its position toward the origin, instead of out from its
         *  position with a falloff; DirectionalLight3D sets it */
        directional: boolean;
        /** @property {number} - Makes it a spotlight: the angle in radians from its forward out to the edge of its
         *  cone, so the beam is twice this across; 0 for a light that shines every way */
        coneAngle: number;
        /** @property {number} - How much of the cone is its fading edge: 0 a hard edge, .2 by default, the outer
         *  fifth, 1 fading all the way from the middle of the beam */
        coneSoftness: number;
        /** @property {number} - Size of a soft hazy glow drawn over the light, like a lamp at night, 0 for none; it
         *  is added onto what is behind it, and what is in front of the light hides it */
        glow: number;
        /** @property {number} - How fast the glow fades from its middle: 1 by default, .5 a wide haze, 2 a tight
         *  bright core */
        glowFalloff: number;
        /** @property {TextureInfo|TileInfo|undefined} - A gel: a picture the light shines through, like a stained glass
         *  window or the leaves of a tree, cast along its cone in its colors, upright as the light looks out, the whole
         *  texture of a TileInfo; only the spotlight that casts the shadows has one, with render3D.shadows on and it
         *  as render3D.shadowLight, and only on what takes its shadows: an object with receiveShadow off is lit
         *  without the gel; its alpha is not read, see through panes are dark
         *  @type {TextureInfo|TileInfo|undefined} */
        gel: TextureInfo | TileInfo | undefined;
        /** @type {LensFlare3D|undefined} */
        flareObject: LensFlare3D | undefined;
        /** Give the light a lens flare, made with the arguments of LensFlare3D, in place of the one it had
         *  @param {number} [size] - Scales every part of it
         *  @param {number} [count] - How many ghosts there are, besides the glow at the light
         *  @param {number} [intensity] - How bright it is
         *  @param {number} [saturation] - How colorful the ghosts are
         *  @param {Color} [color] - Tints the flare, with the light's own color
         *  @return {LensFlare3D} - The flare, to change: light.addFlare().shapes = ['hex'] */
        addFlare(size?: number, count?: number, intensity?: number, saturation?: number, color?: Color): LensFlare3D;
        set flare(arg: LensFlare3D | undefined);
        /** The light's lens flare, undefined for none: addFlare makes it, or set a LensFlare3D of your own, and
         *  destroying the flare takes it away
         *  - The flare is the light's: it is attached to the light as its child, so it stays through a scene change
         *    when the light does, and is destroyed with the light or when another takes its place
         *  @type {LensFlare3D|undefined} */
        get flare(): LensFlare3D | undefined;
    }
    /**
     * DirectionalLight3D - A Light3D that shines from far away with no falloff, like sunlight
     * - It shines from its position toward the origin, like a three.js DirectionalLight: only the direction to it
     *   counts, so moving it or its parent swings the light around; parent it to a sun in the sky and it follows
     * - It cannot sit on the origin, since that leaves no direction
     * - It casts no shadow: the sun, render3D.sunDirection, does, or a spotlight set as render3D.shadowLight
     * @extends Light3D
     * @memberof Render3D
     * @example
     * const fill = new DirectionalLight3D(vec3(-1, 1, 1), hsl(.6, .5, .3)); // from the back left and above
     */
    export class DirectionalLight3D extends Light3D {
        /** Create a directional light
         *  @param {Vector3} [pos3D] - Where it shines from, toward the origin
         *  @param {Color} [color] - Light color, its alpha fades it
         *  @param {number} [intensity] - Brightness, multiplies the color, above 1 is brighter than white */
        constructor(pos3D?: Vector3, color?: Color, intensity?: number);
    }
    /**
     * CameraControl3D - Drag to turn the camera around a point, roll the wheel to zoom
     * - An EngineObject3D, so move its pos3D to follow something, or parent it to an object
     * - A camera of the camera plugin: the newest made drives the view, after the objects move each update, and only
     *   the one driving reads the mouse
     * - Destroy it to hand the camera back, and it stops driving the camera
     * - Set persistent to keep it when engineObjectsDestroy clears out a level
     * - Every part of it is a field, so a game can change the buttons, speeds and limits
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * new CameraControl3D(vec3(0, 1, 0), 15); // look at a point from 15 units away
     */
    export class CameraControl3D extends EngineObject3D {
        /** Create a camera control, it drives render3D.camera every frame
         *  @param {Vector3} [target] - The point to look at, its pos3D
         *  @param {number} [distance] - How far the camera sits from the target
         *  @param {number} [pitch] - Angle above the horizon, PI/2 looks straight down, clamped to pitchRange
         *  @param {number} [idleSpin] - Turned each frame while not dragging, 0 holds still */
        constructor(target?: Vector3, distance?: number, pitch?: number, idleSpin?: number);
        /** @property {number} - How far the camera sits from the target */
        distance: number;
        /** @property {number} - Angle above the horizon */
        pitch: number;
        /** @property {number} - Turned each frame while not dragging */
        idleSpin: number;
        /** @property {number} - Angle around the target, dragging changes it */
        yaw: number;
        /** @property {number} - Mouse button that turns the camera, 0 is left and 2 is right */
        dragButton: number;
        /** @property {number} - How far dragging a pixel turns the camera */
        dragSpeed: number;
        /** @property {number} - How much one wheel notch zooms, 0 turns zooming off */
        zoomSpeed: number;
        /** @property {Vector2} - Closest and furthest the wheel can zoom to */
        zoomRange: Vector2;
        /** @property {Vector2} - Lowest and highest pitch, so it cannot tip over the top, widened to hold the pitch given */
        pitchRange: Vector2;
        cameraNew: boolean;
        cameraSnapped: boolean;
        /** Make this the camera that drives the view */
        activate(): void;
        /** Taking over from another camera, it keeps its own orbit */
        takeView(): void;
        /** Put the camera on its orbit, called by the camera plugin after the objects update */
        updateCamera(): void;
    }
    /**
     * ThirdPersonCamera3D - A camera on a pole from the player, swinging around behind it as it moves
     * - The pole starts at a pivot, pivotOffset from the target, usually its head, turns by yaw and pitch, and the camera
     *   sits at its end, distance away, looking back at the pivot
     * - autoSwing, on by default, swings it around behind the way the target moves across the ground, eased by
     *   swingSmoothing, only while the target moves faster than swingSpeed; useFacing swings it behind the target's own
     *   facing instead, for a player that turns
     * - The mouse, dragging dragButton or with the pointer locked, and a gamepad stick turn it by hand when
     *   manualControl is on, and turning by hand holds the swing for swingDelay seconds; turn() does the same for a
     *   game's own controls
     * - A wall between the pivot and the camera, the level or a solid object, pulls it in, in front of the wall, and it
     *   eases back out once clear
     * - A camera of the camera plugin: the newest made drives the view, after the objects move each update
     * - Destroy it to hand the camera back
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * const camera = new ThirdPersonCamera3D(player); // follow the player from 6 units back
     * camera.autoSwing = false;                       // a shooter turns it only by hand
     */
    export class ThirdPersonCamera3D extends EngineObject3D {
        /** Make a third person camera, the view goes to it at once
         *  @param {EngineObject3D|Vector3} [target] - What to follow, an object or a position
         *  @param {number} [distance] - How long the pole is
         *  @param {number} [pitch] - Angle of the pole above level, held to pitchRange, -.4 to 1.2 by default */
        constructor(target?: Vector3 | EngineObject3D, distance?: number, pitch?: number);
        /** @property {EngineObject3D|Vector3|undefined} - What it follows; destroyed or undefined, the camera holds
         *  @type {EngineObject3D|Vector3|undefined} */
        target: EngineObject3D | Vector3 | undefined;
        /** @property {Vector3} - Where the pole starts from the target, usually its head */
        pivotOffset: Vector3;
        /** @property {number} - How long the pole is */
        distance: number;
        /** @property {number} - Angle of the pole around the target, 0 puts the camera on the +Z side looking -Z */
        yaw: number;
        /** @property {number} - Angle of the pole above level */
        pitch: number;
        /** @property {Vector2} - Lowest and highest pitch */
        pitchRange: Vector2;
        /** @property {number} - Seconds the pivot takes to close most of the gap to the target, 0 sticks to it */
        smoothing: number;
        /** @property {boolean} - Swing around behind the way the target moves */
        autoSwing: boolean;
        /** @property {number} - Seconds the swing takes to close most of the gap, how tight it is */
        swingSmoothing: number;
        /** @property {number} - World units a second the target must move across the ground for it to swing */
        swingSpeed: number;
        /** @property {number} - Seconds after turning by hand before it swings on its own again */
        swingDelay: number;
        /** @property {boolean} - Swing behind the target's own facing, its getForward3D, instead of the way it moves */
        useFacing: boolean;
        /** @property {boolean} - The mouse and a gamepad stick turn it */
        manualControl: boolean;
        /** @property {number} - Mouse button that turns it while held, 0 is left and 2 is right */
        dragButton: number;
        /** @property {boolean} - Capture the mouse on a press of dragButton, so turning needs no button held; let go
         *  when another camera drives, unless that one captures it too, or when this one is destroyed */
        lockPointer: boolean;
        /** @property {number} - How far a pixel of mouse movement turns it */
        lookSpeed: number;
        /** @property {number} - Which gamepad stick turns it, 1 is usually the right one */
        stick: number;
        /** @property {number} - Radians a second a stick pushed all the way turns it */
        stickSpeed: number;
        /** @property {boolean} - Pull in, in front of a wall between the pivot and the camera */
        collideWalls: boolean;
        /** @property {number} - How far in front of a wall it stays */
        wallMargin: number;
        /** @property {number} - Seconds it takes to ease most of the way back out once clear of a wall */
        wallSmoothing: number;
        cameraNew: boolean;
        cameraSnapped: boolean;
        pivot: Vector3;
        poleLength: number;
        /** @type {Vector3|undefined} */
        targetFrom: Vector3 | undefined;
        turnTime: number;
        /** Make this the camera that drives the view */
        activate(): void;
        /** Taking over from another camera, it starts where that one left the view, looking the way it looked, and eases
         *  to its target from there */
        takeView(): void;
        /** Turn it by hand, as the mouse and stick do, which holds the swing for swingDelay seconds
         *  @param {number} yaw - Radians to turn around the target
         *  @param {number} [pitch] - Radians to tilt the pole up */
        turn(yaw: number, pitch?: number): void;
        /** Put it on the target at once, with no easing, for a level start or a teleport, the camera too when this one
         *  drives it; with no target it stays where the camera is, looking the way it looks */
        snap(): void;
        /** Turn, swing and pull in, and set the camera, called by the camera plugin after the objects update */
        updateCamera(): void;
        getTargetPos(): Vector3 | undefined;
        getPoleDirection(): Vector3;
        getPoleLimit(): number;
        placeCamera(): void;
    }
    /**
     * FirstPersonCamera3D - Look around with the mouse and move with the keys, with the camera at its position
     * - Click to capture the mouse so looking needs no button held, Esc lets it go; holding the button looks too, for touch
     * - WASD or the arrow keys walk level, or move the way it looks when fly is set
     * - A gamepad's left stick moves and its right stick looks, the touch gamepad's too (moveStick, stick)
     * - An EngineObject3D that moves by velocity3D, so give it a size3D and call setCollision to walk into solid
     *   objects instead of through them; walking keeps velocity3D.y, so render3D.gravity can pull it down
     * - Starts from wherever render3D.camera is, so it can take over from another camera without a jump
     * - A camera of the camera plugin: the newest made drives the view, after the objects move each update; only the
     *   one driving reads input, so under a newer camera, a cutscene's, it stands still and still falls
     * - As the child of an EngineObject3D, like a player on a ship, its yaw, pitch and walking are relative to the parent,
     *   so it turns and moves with it
     * - Destroy it to hand the camera back
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * const player = new FirstPersonCamera3D(vec3(0, 1.5, 5));
     * player.size3D = vec3(1); // bump into solid objects
     * player.collideAsSphere3D = true;
     * player.setCollision();
     */
    export class FirstPersonCamera3D extends EngineObject3D {
        /** Create a first person camera, it drives render3D.camera every frame
         *  @param {Vector3} [pos3D] - Where the eye is, defaults to where the camera is now
         *  @param {number} [yaw] - Radians around Y, defaults to the camera's
         *  @param {number} [pitch] - Radians up from level, defaults to the camera's */
        constructor(pos3D?: Vector3, yaw?: number, pitch?: number);
        /** @property {number} - Angle around Y, the mouse turns it */
        yaw: number;
        /** @property {number} - Angle up from level, the mouse tilts it */
        pitch: number;
        /** @property {number} - World units per frame at full speed */
        moveSpeed: number;
        /** @property {number} - How far a pixel of mouse movement turns the view */
        lookSpeed: number;
        /** @property {Vector2} - Lowest and highest pitch */
        pitchRange: Vector2;
        /** @property {boolean} - Move the way it looks, up and down included, instead of walking level */
        fly: boolean;
        /** @property {boolean} - Capture the mouse on a click, so looking needs no button held; let go when another
         *  camera drives, unless that one captures it too, or when this one is destroyed */
        lockPointer: boolean;
        /** @property {number} - Mouse button that looks while held, and captures the mouse with lockPointer, 0 is
         *  left and 2 is right */
        dragButton: number;
        /** @property {number} - Which gamepad stick looks around, 1 is usually the right one, -1 for none */
        stick: number;
        /** @property {number} - Which gamepad stick moves it, like the keys, 0 is usually the left one, -1 for none */
        moveStick: number;
        /** @property {number} - Radians a second a stick pushed all the way turns the view */
        stickSpeed: number;
        /** @property {number} - Speed of a jump in world units a frame, 0 for none; Space or gamepad button 0 jumps
         *  while it stands on something, a height map, a voxel map, a mesh collider or a solid, see groundObject */
        jumpSpeed: number;
        /** @property {number} - How far above its position the eye is, in its own space, so with a size3D the eye can
         *  sit toward the top of the body instead of its middle; keep it under half the body's height, or the eye is
         *  outside the body and sees through a ceiling it stands under */
        eyeHeight: number;
        cameraNew: boolean;
        cameraSnapped: boolean;
        /** Make this the camera that drives the view */
        activate(): void;
        /** Taking over from another camera, it keeps its own eye */
        takeView(): void;
        /** Put the camera at the eye, called by the camera plugin after the objects update */
        updateCamera(): void;
    }
    /**
     * ParticleEmitter3D - Spawns camera facing particles, the 3D twin of ParticleEmitter
     * - Each particle is a flat square facing the camera, with a soft round dot when no tile is given
     * - Set trailTime to draw each particle as a streak along where it has been, for sparks
     * - Set angleSpeed to tumble them in the camera plane, which the 2D emitter takes as an argument
     * - Particles shoot out along the emitter's own up axis, turned by rotation3D
     * - emitConeAngle spreads them, PI sprays in every direction
     * - Speeds are per frame and sizes are world units, the same as the 2D emitter
     * - scale3D, its own or a parent's, grows the whole effect: the spawn area, the sizes, the speed and the fall
     * - gravity here is its own number added to velocity y each frame, so an effect keeps its own fall wherever it is
     *   used, the same as the 2D emitter's gravity; gravityScale adds a share of render3D.gravity on top, as the 2D
     *   emitter's gravityScale adds the engine's gravity
     * - An emitter with an emitTime destroys itself once its last particle is gone, like the 2D emitter
     * - Callbacks as the 2D emitter's: particleCreateCallback, particleUpdateCallback, particleCollideCallback and
     *   particleDestroyCallback, each given a Particle3D, one object the emitter reuses for every particle and call
     * - collideLevel, off by default, has particles hit the level, height maps, voxel maps and mesh colliders, bouncing
     *   by restitution and sliding by friction
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * // fire: a stream upward, yellow fading to transparent red, additive
     * new ParticleEmitter3D(vec3(), .5, 0, 100, .3, undefined, hsl(.12, 1, .6), hsl(.08, 1, .5), hsl(0, 1, .5, 0), hsl(0, 1, .25, 0), 1, .5, 1.5, .05, .95, 0, .3, .2, true);
     */
    export class ParticleEmitter3D extends EngineObject3D {
        /** Create a particle emitter
         *  @param {Vector3} [pos3D] - World space position of the emitter
         *  @param {number|Vector3} [emitSize] - Spawn area, a number for a sphere diameter or a vec3 for a box
         *  @param {number} [emitTime] - How long to keep emitting, 0 is forever
         *  @param {number} [emitRate] - Particles per second, 0 does not emit
         *  @param {number} [emitConeAngle] - Half angle around the emit direction, PI is every direction
         *  @param {TileInfo|TextureInfo} [tileInfo] - Tile to render particles with, or a whole texture, undefined is untextured
         *  @param {Color} [colorStartA] - Color at start of life, randomized between the start colors
         *  @param {Color} [colorStartB]
         *  @param {Color} [colorEndA] - Color at end of life, randomized between the end colors
         *  @param {Color} [colorEndB]
         *  @param {number} [particleTime] - How long particles live in seconds
         *  @param {number} [sizeStart] - Particle size at start of life
         *  @param {number} [sizeEnd] - Particle size at end of life
         *  @param {number} [speed] - Spawn speed in world units per frame
         *  @param {number} [damping] - Per frame velocity multiplier, 1 is none
         *  @param {number} [gravity] - Per frame change to velocity y, negative pulls down; its own number, and
         *    gravityScale adds a share of render3D.gravity on top
         *  @param {number} [fadeRate] - Fraction of life spent fading, half in and half out
         *  @param {number} [randomness] - Extra randomness applied to speed, size and life
         *  @param {boolean} [additive] - Additive blending */
        constructor(pos3D?: Vector3, emitSize?: number | Vector3, emitTime?: number, emitRate?: number, emitConeAngle?: number, tileInfo?: TileInfo | TextureInfo, colorStartA?: Color, colorStartB?: Color, colorEndA?: Color, colorEndB?: Color, particleTime?: number, sizeStart?: number, sizeEnd?: number, speed?: number, damping?: number, gravity?: number, fadeRate?: number, randomness?: number, additive?: boolean);
        /** @property {number|Vector3} - Spawn area, a number for a sphere diameter or a vec3 for a box */
        emitSize: number | Vector3;
        /** @property {boolean} - Flatten the spawn area across the way it emits, its own up: a sphere becomes a disc
         *  and a box a flat rectangle, for rain from a sheet of sky or flames from a patch of ground */
        emitFlat: boolean;
        /** @property {number} - How long to keep emitting, 0 is forever; raised while its particles are still alive,
         *  it emits again for the added time */
        emitTime: number;
        /** @property {number} - Particles per second, 0 does not emit */
        emitRate: number;
        /** @property {number} - Half angle around the emit direction, PI is every direction */
        emitConeAngle: number;
        /** @property {Color} - Color at start of life, randomized between the start colors */
        colorStartA: Color;
        /** @property {Color} - Color at start of life, randomized between the start colors */
        colorStartB: Color;
        /** @property {Color} - Color at end of life, randomized between the end colors */
        colorEndA: Color;
        /** @property {Color} - Color at end of life, randomized between the end colors */
        colorEndB: Color;
        /** @property {number} - How long particles live in seconds */
        particleTime: number;
        /** @property {number} - Particle size at start of life */
        sizeStart: number;
        /** @property {number} - Particle size at end of life */
        sizeEnd: number;
        /** @property {number} - Spawn speed in world units per frame */
        speed: number;
        /** @property {number} - Per frame change to velocity y, its own number and not render3D.gravity */
        gravity: number;
        /** @property {number} - Fraction of life spent fading, half in and half out */
        fadeRate: number;
        /** @property {number} - Extra randomness applied to speed, size and life */
        randomness: number;
        /** @property {number} - Seconds of each particle's path to draw as a ribbon behind it, 0 draws billboards;
         *  with engineVariableStep it keeps trailTime * frameRate updates of path; at most 10 seconds of it */
        trailTime: number;
        /** @property {number} - Radians per frame each particle turns in the camera plane, either way; 0 is no spin */
        angleSpeed: number;
        /** @property {Float32Array} - The live particles, 21 floats each: position, velocity, start and end color, start
         *  and end size, life, age, angle, spin, and trail point count; the emitter owns them, nothing else needs to */
        particleData: Float32Array;
        /** @property {number} - How many particles are alive, the first that many of particleData */
        particleCount: number;
        /** @property {Float32Array|undefined} - The trail points of every particle, trailMax per particle oldest first, when trailTime is set
         *  @type {Float32Array|undefined} */
        trailData: Float32Array | undefined;
        /** @property {number} - Trail points kept per particle, from trailTime */
        trailMax: number;
        /** @property {number} - How much a particle grips where it lands, 0 to 1: its speed along the surface is
         *  cut by this much on each hit, on top of the friction, 1 stops it there */
        stick: number;
        /** @property {Particle3DCallback|undefined} - Called with each particle as it is made
         *  @type {Particle3DCallback|undefined} */
        particleCreateCallback: Particle3DCallback | undefined;
        /** @property {Particle3DCallback|undefined} - Called with each particle each update, after it moves
         *  @type {Particle3DCallback|undefined} */
        particleUpdateCallback: Particle3DCallback | undefined;
        /** @property {Particle3DCollideCallback|undefined} - Decides if a particle stops where it hits the level,
         *  with collideLevel on; a callback that returns nothing lets it through
         *  @type {Particle3DCollideCallback|undefined} */
        particleCollideCallback: Particle3DCollideCallback | undefined;
        /** @property {Particle3DCallback|undefined} - Called with each particle as it goes, its life over or destroyed
         *  @type {Particle3DCallback|undefined} */
        particleDestroyCallback: Particle3DCallback | undefined;
        /** @property {(function(ParticleEmitter3D): void)|undefined} - Called once with the emitter when it
         *  finishes, as the 2D emitter's: its last particle gone, not when destroyed immediately
         *  @type {(function(ParticleEmitter3D): void)|undefined} */
        finishCallback: ((arg0: ParticleEmitter3D) => void) | undefined;
        /** @property {Particle3D} - The particle the callbacks get, one object for every particle and call
         *  @type {Particle3D} */
        particleView: Particle3D;
        /** @property {Vector3|undefined} - Where the emitter was at its last update, for when its parent is destroyed
         *  @type {Vector3|undefined} */
        worldPos3D: Vector3 | undefined;
        emitTimeBuffer: number;
        emitElapsed: number;
        /** @type {Vector3|undefined} */
        emitFrom: Vector3 | undefined;
        emitBehind: number;
        previousMove: number;
        /** Run a move with its damping set aside, which is its particles'
         *  @param {function(): void} move
         *  @ignore */
        undamped(move: () => void): void;
        /** Spawn one particle now */
        emitParticle(): void;
        /** @private */
        private particleCall;
        /** @private */
        private particleCollide;
    }
    /**
     * Trail3D - A ribbon through where the object has been, thinning and fading with age
     * - Records its world position each frame it moves, so parent it to something that moves or set pos3D yourself
     * - The samples are world space, so width is a world width and scale3D does nothing to the ribbon
     * - Drawn unlit in the transparent stage, dies down on its own once the object stops
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * const trail = new Trail3D(vec3(), 1, .3, undefined, hsl(.08, 1, .5), hsl(0, 1, .5, 0), true);
     * ball.addChild(trail); // follows the ball
     */
    export class Trail3D extends EngineObject3D {
        /** Create a trail
         *  @param {Vector3} [pos3D]
         *  @param {number} [lifeTime] - Seconds the ribbon takes to thin and fade from head to tail,
         *    Infinity keeps every sample at full width and never drops one, so it grows as long as the object moves
         *  @param {number} [width] - Width at the head, it thins to nothing at the tail
         *  @param {TileInfo|TextureInfo} [tileInfo] - Tile or whole texture stretched along the trail, undefined is untextured
         *  @param {Color} [color] - Color at the head
         *  @param {Color} [colorEnd] - Color at the tail
         *  @param {boolean} [additive] - Additive blending */
        constructor(pos3D?: Vector3, lifeTime?: number, width?: number, tileInfo?: TileInfo | TextureInfo, color?: Color, colorEnd?: Color, additive?: boolean);
        finishing: boolean;
        /** @property {number} - Seconds the ribbon takes to thin and fade from head to tail, Infinity never drops a sample */
        lifeTime: number;
        /** @property {number} - Width at the head */
        width: number;
        /** @property {Color} - Color at the tail */
        colorEnd: Color;
        /** @property {Vector3|undefined} - Direction across the ribbon, recorded with each sample, undefined faces the camera
         *  @type {Vector3|undefined} */
        side: Vector3 | undefined;
        /** @property {Array<{pos: Vector3, side: Vector3|undefined, time: number}>} - Recorded samples, oldest first
         *  @type {Array<{pos: Vector3, side: Vector3|undefined, time: number}>} */
        samples: Array<{
            pos: Vector3;
            side: Vector3 | undefined;
            time: number;
        }>;
        /** Forget the trail so far, for when the object teleports */
        clear(): void;
        worldPos3D: Vector3 | undefined;
    }
    /**
     * LensFlare3D - The sun's lens flare, the old kind: a glow at the sun and a row of discs and rings of different
     * sizes along the line from the sun through the middle of the screen
     * - Make one and it shows, over the 3D scene and under what the game draws after, a HUD; destroy it to take it away
     * - It follows render3D.sunDirection, and fades out as the sun leaves the screen or goes behind something
     * - A Light3D gets one of its own with light.addFlare()
     * - flareSize, count, intensity and saturation set its look, seed picks another arrangement, and its color tints it,
     *   with the sun's own color; shapes says what its ghosts are, glowSize and ghostSize how big its parts are; or
     *   give it elements of your own, which may be tiles of the game's
     * - visible is how much of the sun shows, 0 to 1, eased over fadeTime, there for a game to read; it is 0 while the
     *   sun is too far off the screen for the flare to show, about a seventh of the screen past its edge, where nothing
     *   is tested
     * - What hides the sun is found with a ray from the camera, against the level and every object that is not see
     *   through, each on the triangles of its mesh, see render3D.pick; turn it off with occlusion
     * - It needs WebGL, and it draws nothing in the shadow of renderAfter2D
     * @extends EngineObject3D
     * @memberof Render3D
     * @example
     * new LensFlare3D;                // the sun flares
     * new LensFlare3D(1.5, 10, .7, 0); // bigger, 10 ghosts, dimmer, all one color
     */
    export class LensFlare3D extends EngineObject3D {
        /** Create the sun's lens flare
         *  @param {number} [size] - Scales every part of it, 1 by default
         *  @param {number} [count] - How many ghosts there are along the line, besides the glow at the sun
         *  @param {number} [intensity] - How bright it is
         *  @param {number} [saturation] - How colorful the ghosts are, 0 for all the flare's own color, 1 a rainbow
         *  @param {Color} [color] - Tints the whole flare, with the sun's color */
        constructor(size?: number, count?: number, intensity?: number, saturation?: number, color?: Color);
        /** @property {number} - Scales every part of the flare */
        flareSize: number;
        /** @property {number} - How many ghosts there are along the line, besides the glow at the sun */
        count: number;
        /** @property {number} - How bright it is */
        intensity: number;
        /** @property {number} - How colorful the ghosts are, 0 for all the flare's own color, 1 a rainbow */
        saturation: number;
        /** @property {number} - Picks the arrangement of the ghosts, another seed is another flare */
        seed: number;
        /** @property {Array<string>|undefined} - The shapes the ghosts are picked from, glow, disc, ring, hex,
         *  streak or star: ['hex'] makes every ghost a hexagon, and a shape listed twice is picked twice as often;
         *  discs, rings and glows when not set
         *  @type {Array<'glow'|'disc'|'ring'|'hex'|'streak'|'star'>|undefined} */
        shapes: Array<'glow' | 'disc' | 'ring' | 'hex' | 'streak' | 'star'> | undefined;
        /** @property {number} - Scales the glow at the sun, 0 for none */
        glowSize: number;
        /** @property {number} - Scales the ghosts */
        ghostSize: number;
        /** @property {Array<LensFlareElement>|undefined} - The parts of the flare, to set your own in place of the
         *  ones made from count, seed, saturation, shapes, glowSize and ghostSize
         *  @type {Array<LensFlareElement>|undefined} */
        elements: Array<LensFlareElement> | undefined;
        /** @property {Light3D|undefined} - A light the flare is of in place of the sun, a lamp or a spotlight: the
         *  flare is at the light and in its color, smaller from farther than the light reaches, hidden by what is
         *  in front of the light but its lamp, a mesh around it whose surface is near it, and a spotlight's
         *  shows from inside its beam only; a DirectionalLight3D's is far
         *  away where it shines from, like the sun's; the flare is destroyed when its light is; light.addFlare
         *  sets this
         *  @type {Light3D|undefined} */
        light: Light3D | undefined;
        /** @property {boolean} - Fade out when something is between the camera and the sun */
        occlusion: boolean;
        /** @property {number} - Seconds the flare takes to fade out or in when the sun is hidden or shows again */
        fadeTime: number;
        /** @property {number} - How much of the sun shows, 0 hidden, off the screen or behind the camera to 1 in
         *  plain view, eased; the first update sets it at once, so a sun hidden from the start never shows */
        visible: number;
        visibleFound: boolean;
        /** @type {Camera3D|undefined} */
        visibleCamera: Camera3D | undefined;
        madeKey: string;
        /** @type {Array<LensFlareElement>} */
        made: Array<LensFlareElement>;
        /** The parts of the flare: the elements set by hand, or the ones made from count, seed, saturation, shapes,
         *  glowSize and ghostSize, a glow and a core at the sun and the ghosts, made again when one of those changes
         *  @return {Array<LensFlareElement>} */
        getElements(): Array<LensFlareElement>;
        /** What the flare is of, seen from the camera: the way to it, how far it is, Infinity for the sun and for a
         *  directional light, which shines from its place toward the origin, and a point to find it on the screen by;
         *  undefined with no direction, or a light that is gone or at the camera
         *  @return {{direction: Vector3, distance: number, pos: Vector3}|undefined}
         *  @ignore */
        flareSource(): {
            direction: Vector3;
            distance: number;
            pos: Vector3;
        } | undefined;
        /** How the flare would show with nothing in the way: where its source is on the screen, how strong it is there,
         *  fading as it leaves the screen, its tint and the height its sizes are parts of; undefined when it would not
         *  show at all, behind the camera, off the screen, or of a light that is off or seen from outside its cone
         *  @return {{sun: Vector2, center: Vector2, strength: number, tint: Color, height: number}|undefined}
         *  @ignore */
        flareLook(): {
            sun: Vector2;
            center: Vector2;
            strength: number;
            tint: Color;
            height: number;
        } | undefined;
        /** Where the sun, or the flare's light, is on the screen, in pixels like mousePosScreen, undefined when it is
         *  behind the camera
         *  @return {Vector2|undefined} */
        getScreenPos(): Vector2 | undefined;
        /** The parts of the flare as they are drawn now: each one's place on the screen, its size in pixels, a vector
         *  when the element's is, and its color, dimmed by how much of the sun shows; empty when there is nothing to draw
         *  @return {Array<{pos: Vector2, size: number|Vector2, color: Color, shape: string|undefined,
         *      tileInfo: TileInfo|undefined, angle: number}>} */
        getScreenElements(): Array<{
            pos: Vector2;
            size: number | Vector2;
            color: Color;
            shape: string | undefined;
            tileInfo: TileInfo | undefined;
            angle: number;
        }>;
        /** Is something between the camera and the sun, or the flare's light: the level, or an object that is not see
         *  through, hit on its triangles as render3D.pick hits it, so a mesh the camera is inside hides nothing unless
         *  it is doubleSided
         *  @return {boolean} */
        isHidden(): boolean;
        /** Ease visible toward whether the sun shows over some seconds; the first time it is found at once, from the
         *  camera as it is, its matrices made, by the first update or the first draw, whichever comes first
         *  @param {number} seconds
         *  @ignore */
        updateVisible(seconds: number): void;
    }
    /**
     * Collect the EngineObject3D objects whose boxes overlap a sphere or a box, the 3D twin of engineObjectsCollect
     * - Each object is its size3D box at its world position, turned as it is turned; lights, emitters and trails have no
     *   size and are never collected
     * @param {Vector3} [pos] - Center of the area, or undefined for every 3D object, as in 2D
     * @param {Vector3|number} [size] - Diameter of a sphere if a number, full size of a box if a Vector3, left out or 0
     *   the objects whose boxes hold the point at pos
     * @param {Array<EngineObject>} [objects] - Defaults to every object
     * @param {boolean} [testCenters] - Test only each object's center, a little faster, and ignores object sizes
     * @return {Array<EngineObject3D>}
     * @memberof Render3D
     */
    export function engineObjectsCollect3D(pos?: Vector3, size?: number | Vector3, objects?: EngineObject[], testCenters?: boolean): Array<EngineObject3D>;
    /**
     * Call a function for each EngineObject3D whose box overlaps a sphere or a box
     * - An object destroyed by an earlier callback is skipped
     * @param {Vector3|undefined} pos - Center of the area, or undefined for every 3D object, see engineObjectsCollect3D
     * @param {Vector3|number|undefined} size - Diameter of a sphere if a number, 0 or undefined for a point, full size
     *   of a box if a Vector3
     * @param {function(EngineObject3D): void} callback
     * @param {Array<EngineObject>} [objects] - Defaults to every object
     * @param {boolean} [testCenters] - Test only each object's center, see engineObjectsCollect3D
     * @memberof Render3D
     */
    export function engineObjectsCallback3D(pos: Vector3 | undefined, size: Vector3 | number | undefined, callback: (arg0: EngineObject3D) => void, objects?: EngineObject[], testCenters?: boolean): void;
    /**
     * Collect every EngineObject3D a ray passes through, nearest first, the 3D twin of engineObjectsRaycast
     * - The ray has no end, so everything along it counts however far away it is
     * - Use render3D.pick for the nearest one on its own, with the distance to it
     * - A glTF model or an attached prefab in the list is hit through its parts and is what is given back; a part is
     *   hit only through its owner, so a list that leaves a model out never hits it
     * @param {Ray3D} ray - From render3D.screenToRay, or any ray
     * @param {Array<EngineObject>} [objects] - Defaults to every object; only those with a mesh or a sprite count, and
     *   the height maps, voxel maps and mesh colliders, on their surfaces
     * @return {Array<EngineObject3D>}
     * @memberof Render3D
     */
    export function engineObjectsRaycast3D(ray: Ray3D, objects?: EngineObject[]): Array<EngineObject3D>;
    /**
     * Parse Wavefront OBJ text into a Mesh
     * - Reads v, vt, vn and f lines with convex polygons of any size, materials and groups are ignored
     * - Normals come from the file when every corner of a face has one, otherwise from the face
     * - Use mesh.center() and mesh.fit(size) to bring a model of unknown units to the origin
     * - Back faces are skipped like any mesh, set doubleSided for a model with open walls or single sided parts
     * @param {string} text
     * @param {boolean} [smooth] - Compute smooth normals for the faces the file gives none, defaults to render3D.smoothShading
     * @return {Mesh}
     * @memberof Render3D
     * @example
     * new EngineObject3D(vec3(), parseOBJ(objText).center().fit(4));
     */
    export function parseOBJ(text: string, smooth?: boolean): Mesh;
    /**
     * Fetch and parse an OBJ file
     * @param {string} url
     * @param {boolean} [smooth] - Compute smooth normals when the file has none, defaults to render3D.smoothShading
     * @return {Promise<Mesh>}
     * @memberof Render3D
     * @example
     * const mesh = await loadOBJ('ship.obj'); // in an async gameInit
     */
    export function loadOBJ(url: string, smooth?: boolean): Promise<Mesh>;
    /**
     * GLTFModel - A loaded model: its parts, and everything as one mesh
     * @memberof GLTF
     */
    export class GLTFModel {
        /** Make a model from its parts, as the loader does
         *  @param {Array<GLTFPart>} parts @param {Array<GLTFAnimation>} [animations] @param {GLTFNodeTree} [nodeTree] */
        constructor(parts: Array<GLTFPart>, animations?: GLTFAnimation[], nodeTree?: GLTFNodeTree);
        /** @property {Array<GLTFPart>} - One per primitive of every node that has a mesh */
        parts: GLTFPart[];
        /** @property {Array<GLTFAnimation>} - The animations, play one through createObject's GLTFObject
         *  @type {Array<GLTFAnimation>} */
        animations: Array<GLTFAnimation>;
        /** @type {GLTFNodeTree|undefined} */
        nodeTree: GLTFNodeTree | undefined;
        modelMatrix: Matrix4;
        /** @property {Mesh} - Every part combined, each tinted with its material color; the texture is textureInfo,
         *  and blending and unlit stay with the parts, which createObject draws */
        mesh: Mesh;
        /** @property {TextureInfo|undefined} - The texture to draw mesh with, when every part uses the same one
         *  @type {TextureInfo|undefined} */
        textureInfo: TextureInfo | undefined;
        /** @type {{min: Vector3, max: Vector3}|undefined} */
        bounds: {
            min: Vector3;
            max: Vector3;
        } | undefined;
        /** The box around every part, measured once and again after transform, so change the model through that
         *  @return {{min: Vector3, max: Vector3}} */
        getBounds(): {
            min: Vector3;
            max: Vector3;
        };
        /** Move every part so the center of the model's bounds is on the origin, like Mesh.center
         *  @return {GLTFModel} */
        center(): GLTFModel;
        /** Scale every part evenly so the model's largest extent is a size, like Mesh.fit, for models of unknown units
         *  @param {number} [size]
         *  @return {GLTFModel} */
        fit(size?: number): GLTFModel;
        /** Move, turn or scale every part and the combined mesh together
         *  @param {Matrix4|Vector3} matrix - Transform, or just an offset to move by
         *  @return {GLTFModel} */
        transform(matrix: Matrix4 | Vector3): GLTFModel;
        /** Find an animation by name or number
         *  @param {string|number|GLTFAnimation} animation
         *  @return {GLTFAnimation|undefined} */
        getAnimation(animation: string | number | GLTFAnimation): GLTFAnimation | undefined;
        /** How far each part has moved from its resting place at a time in an animation, one matrix per part
         *  - createObject's GLTFObject calls this as it plays, a game only needs it to pose something by hand
         *  @param {GLTFAnimation} animation
         *  @param {number} time - Seconds into it
         *  @return {Array<Matrix4>} */
        getPose(animation: GLTFAnimation, time: number): Array<Matrix4>;
        partPoses(worldOf: (arg0: number) => Matrix4): Matrix4[];
        /** Free the GPU buffers of every part's mesh and of the combined mesh, and the textures, for a model that is
         *  done with, like a level's models when the next level loads
         *  - Destroy the objects createObject made from it first; a mesh drawn again only uploads again, but a freed
         *    texture is gone */
        dispose(): void;
        /** Make an object at a position with a child per part, so each keeps its own texture, color and blending, and
         *  the model's animations can play on it; the way to show a model with windows or other see through parts,
         *  which the combined mesh draws solid, or one that moves
         *  @param {Vector3} [pos3D]
         *  @return {GLTFObject} - The root, move and turn it and the parts follow */
        createObject(pos3D?: Vector3): GLTFObject;
    }
    /**
     * LittleJS glTF Plugin
     * - Loads glTF 2.0 models: a .gltf with its .bin and images beside it, or a .glb with everything in one file
     * - A model comes back as parts, one Mesh per primitive of every node placed by the node tree, each with its
     *   material's color and base color texture, plus everything combined into one Mesh
     * - Geometry: positions, normals, uvs, vertex colors and indices, and skins, the four strongest joints of a vertex
     *   of up to eight; morph targets are not read
     * - Animations play through the GLTFObject that createObject makes: parts that move, turn and scale, like doors,
     *   wheels and propellers, and skinned characters, their meshes bent by their joints each frame; play takes a
     *   blend time to cross-fade from one animation to the next
     * - Materials give a base color and texture and whether they blend; glass made with KHR_materials_transmission blends too,
     *   and a KHR_materials_unlit material comes in emissive, its own color with no shading
     * - A material's normal map and emissive map load too, with its normal scale and emissive factor, read at the base
     *   color texture's uvs; roughness, metalness and occlusion maps are not loaded
     * - The base color texture reads the uv set its texCoord names, moved by KHR_texture_transform as gltfpack and
     *   Blender write it
     * - An OPAQUE material, the default, ignores its texture's alpha as the format says: its texture loads with alpha
     *   set to 1, so the 3D pass cuts no holes in it, as a copy when a MASK or BLEND material uses the texture too;
     *   MASK always cuts at half by the texture's alpha alone: alphaCutoff, the material's alpha and the vertex alpha
     *   are not read, so a mask goes in the texture, as exporters write it
     * - Material and vertex colors are linear in glTF and are converted to sRGB at load, the space textures are in
     * - glTF and LittleJS agree on the axes, y up and -z forward, on counter clockwise triangles and on uvs running down
     * - Requires the Render3D plugin
     * @namespace GLTF
     * @example
     * const model = await loadGLTF('ship.glb');   // in an async gameInit
     * const ship = model.createObject(vec3(0, 1, 0)); // an object with a child per part, textures and all
     * ship.play('fly');                            // and its animation, by name or number
     * ship.play('land', false, 1, .3);             // then another, cross-faded over .3 seconds
     * new EngineObject3D(vec3(), model.mesh);      // or the whole thing as one mesh, still
     */
    /**
     * GLTFPart - One primitive of a model, placed where its node put it
     * @memberof GLTF
     */
    export class GLTFPart {
        /** Make a part, as the loader does for each primitive
         *  @param {string} name @param {Mesh} mesh @param {Color} color @param {TextureInfo|undefined} textureInfo @param {boolean} transparent */
        constructor(name: string, mesh: Mesh, color: Color, textureInfo: TextureInfo | undefined, transparent: boolean);
        /** @property {string} - The node's name, or its mesh's */
        name: string;
        /** @property {Mesh} - The geometry in model space, the node transforms applied, with the vertex colors the file had;
         *  a node resting at scale 0 is applied at scale 1 there, so an animation can grow it from nothing */
        mesh: Mesh;
        /** @property {Color} - The material's base color, to draw the mesh tinted with */
        color: Color;
        /** @property {TextureInfo|undefined} - The material's base color texture, undefined without one or without WebGL
         *  @type {TextureInfo|undefined} */
        textureInfo: TextureInfo | undefined;
        /** @property {boolean} - The material blends or is glass, so the part belongs in the transparent stage */
        transparent: boolean;
        /** @property {boolean} - Its texture's sampler asks for nearest filtering and no mipmaps, hard edged pixels
         *  near and far, as pixel art and voxel tools export; the object createObject makes draws it pixelated.
         *  Nearest with mipmaps far away is the texture's own pixelated instead */
        pixelated: boolean;
        /** @property {number} - The node it came from, which an animation moves it with */
        node: number;
        /** @property {boolean} - The material is unlit (KHR_materials_unlit), its own color with no shading; the object
         *  createObject makes draws it with emissive 1 */
        unlit: boolean;
        /** @property {TextureInfo|undefined} - The material's normal map, drawn with the base color texture's uvs
         *  @type {TextureInfo|undefined} */
        normalMap: TextureInfo | undefined;
        /** @property {number} - The normal map's strength, its scale in the file */
        normalScale: number;
        /** @property {TextureInfo|undefined} - The material's emissive map, or a white texture when it has an
         *  emissiveFactor and no texture, so it glows all over
         *  @type {TextureInfo|undefined} */
        emissiveMap: TextureInfo | undefined;
        /** @property {Color} - The emissiveFactor, which multiplies the emissive map */
        emissiveMapColor: Color;
        /** @property {number} - The material's roughnessFactor, 0 a mirror to 1 matte, 1 when it has none as the
         *  format says; the object createObject makes takes it as its roughness, which sets its shininess */
        roughness: number;
        /** @property {GLTFSkin|undefined} - For a skinned mesh, what bends it: mesh is its resting pose, and the
         *  object createObject makes bends a copy of its own to each pose
         *  @type {GLTFSkin|undefined} */
        skin: GLTFSkin | undefined;
        /** @type {Array<number>|undefined} */
        vertexSource: Array<number> | undefined;
    }
    /**
     * GLTFObject - A model as an object with a child per part, which plays the model's animations
     * - model.createObject makes one; move, turn and scale it like any EngineObject3D and the parts follow
     * - play starts an animation by name or number, and the object moves its parts each frame as it runs
     * - The parts' meshes stay where they rest, an animation moves the child objects that draw them
     * - Its color multiplies every part's own and transparent makes them all blend, so a hit flash or a fade, by the
     *   color's alpha, is set on the object; the other draw settings it sets away from the default, emissive or shader,
     *   take the parts' place
     * - A see through object casts a shadow only where it is textured, so with transparent set its untextured parts
     *   cast none, whatever the alpha; set it only while it fades
     * @extends EngineObject3D
     * @memberof GLTF
     * @example
     * const door = model.createObject(vec3(0, 0, 5));
     * door.play('open', false); // once, holding the last pose
     */
    export class GLTFObject extends EngineObject3D {
        /** Make the object and its parts, model.createObject is the usual way
         *  @param {GLTFModel} model
         *  @param {Vector3} [pos3D] */
        constructor(model: GLTFModel, pos3D?: Vector3);
        /** @property {GLTFModel} - The model it shows */
        model: GLTFModel;
        /** @property {GLTFAnimation|undefined} - The animation playing, or the last one, undefined for none
         *  @type {GLTFAnimation|undefined} */
        animation: GLTFAnimation | undefined;
        /** @property {number} - Seconds into the animation */
        animationTime: number;
        /** @property {number} - How fast it plays, 1 is as made, negative plays it backward */
        animationSpeed: number;
        /** @property {boolean} - Start again at the end, or stop there and hold the last pose */
        animationLoop: boolean;
        /** @property {boolean} - Whether it is moving through the animation now */
        animationPlaying: boolean;
        blendPlayFrame: number;
        /** @type {{animation?: GLTFAnimation, time?: number, speed?: number, loop?: boolean,
         *  nodes?: Map<number, GLTFNodeTRS>}|undefined} */
        blendFrom: {
            animation?: GLTFAnimation;
            time?: number;
            speed?: number;
            loop?: boolean;
            nodes?: Map<number, GLTFNodeTRS>;
        } | undefined;
        blendTime: number;
        blendElapsed: number;
        /** @type {Map<number, GLTFNodeTRS>|undefined} */
        poseNodes: Map<number, GLTFNodeTRS> | undefined;
        poseMixed: boolean;
        /** @type {(function(number): Matrix4)|undefined} */
        poseWorldOf: ((arg0: number) => Matrix4) | undefined;
        /** @property {Array<EngineObject3D>} - The child that draws each of the model's parts, in the order of
         *  model.parts, which an animation poses; one destroyed or taken off the object is left alone
         *  @type {Array<EngineObject3D>} */
        parts: Array<EngineObject3D>;
        /** Play an animation from its start, at once or cross-faded from the pose it is in
         *  - A play with a blend of the animation already playing goes on with it, so state code may call it each
         *    update, and so does one of an animation that played to its end and stopped while it was called each
         *    update, a death held on its last pose; without a blend it starts the animation again
         *  - Each update means from update code, every update: one called from render, or missed for an update, starts it
         *    again with the fade
         *  - Called each update with a loop or speed that moves the held pose, played backward from its end or set to
         *    loop, it goes on from there, a door closing; the same way again holds it, so an attack held down plays
         *    once, and plays again on a play without a blend or after an update with no play. After stop() it starts
         *    again
         *  @param {string|number|GLTFAnimation} [animation] - Its name, its number in model.animations, or itself
         *  @param {boolean} [loop] - Start again at the end, or stop there
         *  @param {number} [speed] - 1 is as made, negative plays it backward from its end
         *  @param {number} [blend] - Seconds to cross-fade from the pose it is in, 0 to switch at once; the animation
         *    it comes from goes on through the fade, and a fade started during another fades from the mix there */
        play(animation?: string | number | GLTFAnimation, loop?: boolean, speed?: number, blend?: number): void;
        /** Stop the animation where it is, the parts hold that pose; a cross-fade going on stops too, holding the mix */
        stop(): void;
        /** Put the parts where the animation has them at a time, playing or not
         *  @param {number} time - Seconds into the animation */
        setAnimationTime(time: number): void;
        /** A node's matrix in the world as the model is posed now, by its name in the file, to hang something on a
         *  joint, a sword on a hand or a hat on a head; undefined when the model has no node of that name
         *  @param {string} name
         *  @return {Matrix4|undefined} */
        getJointMatrix(name: string): Matrix4 | undefined;
    }
    /**
     * What bends a skinned part: its joints, the nodes that move it, their inverse bind matrices, and for each vertex
     * of its mesh four joints and four weights, with the place and normal each pose bends from
     * @typedef {Object} GLTFSkin
     * @property {Array<number>} joints - The joints, as node numbers
     * @property {Array<Matrix4>} inverseBind - Each joint's inverse bind matrix
     * @property {Uint16Array} vertexJoints - Four joints a vertex, as places in joints
     * @property {Float32Array} vertexWeights - Four weights a vertex, summing to 1
     * @property {Float32Array} bindPoints - Each vertex's place as stored, x y z
     * @property {Float32Array} bindNormals - Each vertex's normal as stored, x y z
     * @memberof GLTF
     */
    /** A node's place as an animation sets it: its translation, rotation as a quaternion x y z w, and scale
     *  @typedef {Object} GLTFNodeTRS
     *  @property {Array<number>} translation
     *  @property {Array<number>} rotation
     *  @property {Array<number>} scale
     *  @memberof GLTF */
    /** A model's nodes as an animation needs them: each as the file has it, its parent, and where it rests
     *  @typedef {Object} GLTFNodeTree
     *  @property {Array<{name?: string, translation?: Array<number>, rotation?: Array<number>,
     *    scale?: Array<number>, matrix?: Array<number>}>} nodes - The file's nodes
     *  @property {Array<number|undefined>} parents - Each node's parent, undefined for a root
     *  @property {Array<Matrix4>} restInverse - The inverse of where each node is baked in the model
     *  @property {Array<Matrix4|undefined>} restPose - From where a node is baked to where it rests, when they differ
     *  @memberof GLTF */
    /** What one channel of an animation moves, as the loader reads it
     *  @typedef {Object} GLTFChannel
     *  @property {number} node - The index of the node it moves
     *  @property {'translation'|'rotation'|'scale'} path - Which of the node's transform
     *  @property {'LINEAR'|'STEP'|'CUBICSPLINE'} interpolation - How to go between keys
     *  @property {ArrayLike<number>} times - The key times in seconds
     *  @property {ArrayLike<number>} values - The key values, components numbers each, and an in and out tangent
     *    around each with CUBICSPLINE
     *  @property {number} components - 4 for a rotation, 3 otherwise
     *  @memberof GLTF */
    /**
     * GLTFAnimation - One animation of a model: keys that move, turn and scale its nodes over time
     * - Play it through the GLTFObject that model.createObject makes
     * @memberof GLTF
     */
    export class GLTFAnimation {
        /** Make an animation from its channels, as the loader does
         *  @param {string} name @param {Array<GLTFChannel>} channels */
        constructor(name: string, channels: Array<GLTFChannel>);
        /** @property {string} - Its name in the file, or 'animation' and its number when it has none */
        name: string;
        /** @property {Array<Object>} - What it moves: for each, a node, which of its translation, rotation or scale,
         *  the key times and values, and how to go between keys, LINEAR, STEP or CUBICSPLINE
         *  @type {Array<GLTFChannel>} */
        channels: Array<GLTFChannel>;
        /** @property {number} - Length in seconds, the time of its last key
         *  @type {number} */
        duration: number;
    }
    /** Parse a model from GLB bytes or glTF JSON, fetching the buffers and images it refers to
     *  - A .gltf names its .bin and image files, which are fetched from baseUrl, or found among files: what a game
     *    has in hand, like the files dropped on the page, by their paths in the drop; with files, baseUrl is the
     *    .gltf's own folder among them ('' or 'models/house/'), its names are read from there, and a name found nowhere
     *    there is taken by its file name alone only when one file of the drop has it; only an http, https or blob uri
     *    is fetched then
     *  - A file the model needs that is not found is named in the error, and an image that can not be read is named in
     *    a warning and left out
     *  @param {ArrayBuffer|ArrayBufferView|Object<string, any>|string} data - GLB bytes, or the glTF JSON as bytes, text or an object
     *  @param {string} [baseUrl] - Where the .bin and image files are, with its trailing slash; loadGLTF passes the file's folder
     *  @param {Map<string, Blob>} [files] - The files it refers to, by their paths, in place of fetching them
     *  @return {Promise<GLTFModel>}
     *  @example
     *  // the files of a drop, a .gltf with its .bin and textures, by their names
     *  const files = new Map([...dataTransfer.files].map((file)=> [file.name, file]));
     *  const gltf = [...files.values()].find((file)=> file.name.endsWith('.gltf'));
     *  const model = await parseGLTF(await gltf.text(), '', files);
     *  @memberof GLTF */
    export function parseGLTF(data: ArrayBuffer | ArrayBufferView | {
        [x: string]: any;
    } | string, baseUrl?: string, files?: Map<string, Blob>): Promise<GLTFModel>;
    /** Load a glTF or GLB model, the .bin and images of a .gltf from beside it
     *  - A texture only OPAQUE materials use loads with its alpha set to 1, so the 3D pass cuts no holes in it
     *  @param {string} url
     *  @return {Promise<GLTFModel>}
     *  @memberof GLTF */
    export function loadGLTF(url: string): Promise<GLTFModel>;
    /** A piece of what exportGLB writes: a mesh with its material, one mesh and node of the file each
     *  - A GLTFPart of a loaded model is one too, its textureInfo read when it has no tileInfo
     *  @typedef {Object} GLTFExportPart
     *  @property {Mesh} mesh - The geometry, as a strip or indexed, left as it is
     *  @property {TileInfo|TextureInfo} [tileInfo] - Its texture, the mesh's uvs across the tile, as an object draws it
     *  @property {TextureInfo} [textureInfo] - A GLTFPart's texture, its uvs across the whole image
     *  @property {Color} [color] - The material's color, multiplies the vertex colors
     *  @property {boolean} [transparent] - Blended, as the transparent stage draws it; a color with alpha under 1 is too
     *  @property {boolean} [pixelated] - Hard edged texture pixels
     *  @memberof GLTF */
    /** Write meshes as a glTF binary file (.glb), which Blender, other engines and parseGLTF read
     *  - Points, normals, uvs and vertex colors, each part a mesh, node and material of its own; a part with no
     *    triangles is left out
     *  - A strip mesh is written through an indexed copy, so the meshes given are never changed
     *  @param {Mesh|GLTFExportPart|GLTFPart|Array<GLTFExportPart|GLTFPart>} parts - A mesh, or the parts to write
     *  @param {TileInfo|TextureInfo} [tileInfo] - The texture of a lone mesh
     *  @param {Color} [color] - The color of a lone mesh
     *  @return {Promise<ArrayBuffer>} - The file's bytes
     *  @example
     *  const bytes = await exportGLB(buildTorus(2), tile(10), hsl(.6, .8, .5));
     *  @memberof GLTF */
    export function exportGLB(parts: Mesh | GLTFExportPart | GLTFPart | Array<GLTFExportPart | GLTFPart>, tileInfo?: TileInfo | TextureInfo, color?: Color): Promise<ArrayBuffer>;
    /** Save meshes as a glTF binary file (.glb), a download, as exportGLB writes them
     *  @param {Mesh|GLTFExportPart|GLTFPart|Array<GLTFExportPart|GLTFPart>} parts - A mesh, or the parts to write
     *  @param {string} [filename] - The file's name, .glb added when it has no such ending
     *  @param {TileInfo|TextureInfo} [tileInfo] - The texture of a lone mesh
     *  @param {Color} [color] - The color of a lone mesh
     *  @return {Promise<void>} - Done once the download is handed to the browser
     *  @example
     *  saveGLB(bakeObjects3D(), 'level');
     *  @memberof GLTF */
    export function saveGLB(parts: Mesh | GLTFExportPart | GLTFPart | Array<GLTFExportPart | GLTFPart>, filename?: string, tileInfo?: TileInfo | TextureInfo, color?: Color): Promise<void>;
    /** Bake 3D objects into the parts exportGLB writes: every mesh where it is in the world, its tint in its vertex
     *  colors, one part for each tile and way of drawing (transparent, pixelated, double sided)
     *  - Takes each object's 3D children too, the parts of a glTF model in its pose and of a prefab, and a voxel map's
     *    blocks; each object once however it is reached
     *  - Leaves out destroyed objects, objects with no mesh, a mesh made with setVertexData, and an InstancedMesh3D, whose
     *    copies it does not bake
     *  - An additive object bakes as a plain part of its color, since glTF has no additive blending
     *  @param {Array<EngineObject>} [objects] - The objects, every object by default
     *  @return {Array<GLTFExportPart>}
     *  @example
     *  saveGLB(bakeObjects3D(), 'level'); // the whole scene as one model
     *  @memberof GLTF */
    export function bakeObjects3D(objects?: EngineObject[]): Array<GLTFExportPart>;
    /** Draw a debug wireframe box
     *  @param {Vector3} pos - Center
     *  @param {Vector3|number} [size] - Full size, a number for a cube
     *  @param {Color|string} [color] - A Color or a CSS color, as '#f00' or 'red'
     *  @param {number} [time] - How long to show it, 0 is one frame
     *  @param {Vector3} [rotation] - vec3(pitch, yaw, roll)
     *  @memberof Render3D */
    export function debugBox3D(pos: Vector3, size?: number | Vector3, color?: string | Color, time?: number, rotation?: Vector3): void;
    /** Draw a debug wireframe sphere as three rings
     *  @param {Vector3} pos - Center
     *  @param {number} [size] - Diameter
     *  @param {Color|string} [color] - A Color or a CSS color, as '#f00' or 'red'
     *  @param {number} [time] - How long to show it, 0 is one frame
     *  @memberof Render3D */
    export function debugSphere3D(pos: Vector3, size?: number, color?: string | Color, time?: number): void;
    /** Draw a debug line
     *  @param {Vector3} posA
     *  @param {Vector3} posB
     *  @param {Color|string} [color] - A Color or a CSS color, as '#f00' or 'red'
     *  @param {number} [width]
     *  @param {number} [time] - How long to show it, 0 is one frame
     *  @memberof Render3D */
    export function debugLine3D(posA: Vector3, posB: Vector3, color?: string | Color, width?: number, time?: number): void;
    /** Draw a debug point as a small cross of three lines
     *  @param {Vector3} pos
     *  @param {Color|string} [color] - A Color or a CSS color, as '#f00' or 'red'
     *  @param {number} [time] - How long to show it, 0 is one frame
     *  @param {number} [size] - Length of the cross
     *  @memberof Render3D */
    export function debugPoint3D(pos: Vector3, color?: string | Color, time?: number, size?: number): void;
    /** Add a type of object, so level3DLoad makes one wherever a level has an object of that type
     *  - The name is a string because minified builds rename classes
     *  - A class, or any function with a prototype, is made with new make(pos3D, properties); an arrow function is
     *    called as make(pos3D, properties), for what is not an object, like a player start
     *  - properties is the defaults with the object's own values over them, and each of the type's own is also set on
     *    what was made; a property the type has no default for is in properties and is not set
     *  - An object default, plain or of a class, takes a level's object member by member, so a member the level leaves
     *    out keeps the default's and {} is the whole default, as 2D's class properties are
     *  - A list over a list default is read item by item as the default's item there, its last past its end, so a list
     *    of vectors or Colors needs a default with one item of that kind, [vec3()], and an empty default, [], takes the
     *    items as written, a vector as a plain array
     *  - Give a class a constructor of its own that takes the position: one that hands every argument on to
     *    EngineObject3D would hand it the properties as its mesh
     *  - An EngineObject3D then gets the object's rotation, and its scale times the scale it was made with
     *  - A constructor may put the body away from the position it is given, lifted by half its height to stand on its
     *    feet: that offset is kept, scaled and turned with the object, through a reload, the 3D editor's moves and
     *    landing, and a prefab; one worked out from where it ends up, as sticking itself to the ground, is kept as the offset it had
     *    when made, so the editor shows it where a move puts it, not where a reload would
     *  - Adding a name again replaces it, Box, Sphere, Cylinder and Light too
     *  @param {string} name - The type the objects have in the level
     *  @param {(function(Vector3, ObjectProperties): unknown)|(function(new: unknown, Vector3, ObjectProperties))} make - A
     *  class made at each object's position, or a function called with it
     *  @param {ObjectProperties} [defaults] - Properties of each one made, the level editor shows inputs for them
     *  @param {TileInfo} [tileInfo] - An icon for the level editor
     *  @memberof Level3D
     *  @example
     *  level3DAddType('Crate', Crate, {health: 3});
     *  level3DAddType('PlayerStart', (pos)=> playerStart = pos); */
    export function level3DAddType(name: string, make: ((arg0: Vector3, arg1: ObjectProperties) => unknown) | (new (arg1: Vector3, arg2: ObjectProperties) => unknown), defaults?: {
        [x: string]: any;
    }, tileInfo?: TileInfo): void;
    /** Add a type that is a mesh and nothing more, a static prop with no class to write, for a built mesh or a model
     *  - Each object has a color, a solid property, which collides as the box around the mesh, and a meshCollision
     *    property, which makes the level's ground and walls of the mesh's own triangles in its place, with a
     *    MeshCollider as its child, so what moves over it follows its shape: a ramp, a rock, a bridge
     *  @param {string} name - The type the objects have in the level
     *  @param {Mesh} mesh - Shared by every object of the type
     *  @param {TileInfo} [tileInfo] - Its texture
     *  @param {Color} [color] - Its color, an object's own color property goes over it
     *  @param {boolean} [meshCollision] - Whether objects of the type collide by the mesh's triangles unless they say not
     *  @memberof Level3D
     *  @example
     *  level3DAddMesh('Tree', treeMesh, tile(4));
     *  level3DAddMesh('Ramp', rampMesh, tile(2), WHITE, true); */
    export function level3DAddMesh(name: string, mesh: Mesh, tileInfo?: TileInfo, color?: Color, meshCollision?: boolean): void;
    /** Make the objects of a level, each from the type added for its name
     *  - The level is an object: {littlejs3D: 1, objects: [{id, type, pos: [x, y, z]}, ...]}, and {} is a new one
     *  - rotation is pitch, yaw and roll in degrees, scale is a number for each axis, both left out when they are
     *    the default, and properties holds what differs from the type's defaults
     *  - A Color property is a #rrggbb or #rrggbbaa string, a Vector2 or Vector3 an array, as the default says
     *  - An object whose type was not added is skipped, with a warning in debug builds
     *  - What a file written by hand gets wrong uses the default: a value that is not of its default's type
     *  - An object over an object default is merged into it member by member, so {} is the whole default, and a vector
     *    member in it is written as an array too
     *  - A list over a list default is read item by item as the default's item there, its last past its end, an item of
     *    another kind keeping the default's with a warning; an empty default takes the items as written
     *  - An object its type can not make is skipped with an error in debug builds, where asserts throw, and the rest
     *    of the level is made
     *  - A level may hold a map of blocks, in a voxels block: pos, its corner, size, its cells along x, y and z, and
     *    blocks, runs of a count and a type along x, then y, then z; it is made a VoxelMap, the first of what is
     *    returned, see level3DVoxelSetup for its sheet
     *  - A level may hold a terrain, in a terrain block: pos, its center, size, its size in the world along x and z,
     *    height, how tall a full height is, color, and heights, rows of 0 to 1 from -z to +z, each from -x to +x; it
     *    is made a HeightMap, returned with what else was made; paint, when it has it, colors its samples: colors, a
     *    list, and cells, runs of a count and a color along the rows, 0 for the terrain's own and 1 the list's first
     *  - A level may hold prefabs of its own, in a prefabs block, each by its name as level3DAddPrefab takes it; they
     *    are added before its objects are made, one the game added itself keeps its place
     *  - A level may set the scene too, in a scene block beside its objects: sky, three colors for straight up, the
     *    horizon and straight down, ambient, how much of them lights the scene, .5 when not given, sunDirection and
     *    sunColor, fog, its start and end, fogColor, the horizon color when not given, shadows, lensFlare, the
     *    sun's lens flare, and skyBox and environment, each six image urls as loadCubeMap takes them, which load in
     *    the background and are set when they have; what the block leaves out stays as the game set it, and the
     *    next level, with a block or none, puts back what this block set, each setting the game has not changed since
     *  - The 3D editor keeps the HeightMap and VoxelMap made here through its edits, so a game may hold them, but a voxel
     *    resize or a terrain of another shape is a new map, and a map whose block is taken out is out of the world
     *    until an undo: a game that holds one takes it again in onRestart, or looks it up when the one it holds is
     *    destroyed or not in engineObjects, as examples/3d does
     *  - In a 3D editing session what the editor places or makes again, its maps too, joins the list this gives back,
     *    and leaves it when taken out, so a game that unloads the level by its list takes the editor's objects with it:
     *    keep this array as given, not a filtered or spread copy, for the editor to add to and take from; an object made
     *    again takes its old one's place in it and one taken out is spliced, so look an object up again rather than
     *    keep its index
     *  @param {Level3D} level - The level, the level editor edits this same object
     *  @return {Array<any>} - What each object's type made, an object of the game's, so the level can be unloaded by
     *    it; a function that made nothing, or gave back a value of the engine's, as a marker's position, is left out
     *  @memberof Level3D */
    export function level3DLoad(level: Level3D): Array<any>;
    /** Add a prefab: a small level, its objects placed about its own origin, to place many times under one name
     *  - It is a type from then on: a level's object of that type, the level editor's Place list and level3DSpawn make
     *    an instance, a Prefab3D; an instance is made of the prefab as it is then, so the level editor, where a prefab
     *    changes, makes its instances again
     *  - The prefab is a level as the level editor saves it, {objects: [...]}, so the editor is the prefab editor too;
     *    only its objects are used, and they may be of other prefabs
     *  - With attached true in it the parts are children of the instance and move with it as one body, without
     *    collision of their own, a prefab inside it too; its handle is at the middle of the box around them and its
     *    size3D is that box, so setCollision makes the body solid where it is seen; otherwise each part is an object of its own in the world and collides as one placed
     *    by hand does
     *  - Adding a name again replaces it
     *  @param {string} name - The type its instances have in a level
     *  @param {Level3DPrefab} prefab - Its objects, about its own origin, and whether they are attached
     *  @memberof Level3D
     *  @example
     *  level3DAddPrefab('Tower', {objects: [{type: 'Box', pos: [0, 1, 0], scale: [2, 2, 2]},
     *      {type: 'Cylinder', pos: [0, 3, 0]}]});
     *  level3DLoad({objects: [{type: 'Tower', pos: [5, 0, 5]}, {type: 'Tower', pos: [-5, 0, 5], rotation: [0, 45, 0]}]}); */
    export function level3DAddPrefab(name: string, prefab: Level3DPrefab): void;
    /** Load a prefab from a file the level editor saved and add it
     *  @param {string} name - The type its instances have in a level
     *  @param {string} url
     *  @return {Promise<void>}
     *  @memberof Level3D */
    export function level3DLoadPrefab(name: string, url: string): Promise<void>;
    /** Make one object of a type added with level3DAddType, level3DAddMesh or level3DAddPrefab, from code, with no
     *  level: a prefab's instance, or a plain type
     *  @param {string} type - The type's name
     *  @param {Vector3} [pos3D]
     *  @param {Vector3} [rotation3D] - In radians, as an object has it
     *  @param {Vector3} [scale3D] - Times the scale the type makes it with
     *  @param {ObjectProperties} [properties] - Over the type's defaults; a color or a vector may be a Color or a vector,
     *    or written as a level file has it, a hex string or an array; a value not of its default's type keeps the default;
     *    each is copied for the object, a list or a plain object with what is in it, as a level file's are, so the object
     *    has its own and not the one passed; a plain object over an object default is merged into it member by member,
     *    and a list over a list default item by item, as a level file's are, and an instance of a class, at any depth,
     *    is copied with its copy method, or shared when it has none; keep defaults to numbers, text, true or false,
     *    Colors, vectors, and lists and plain objects of those
     *  @return {any} - What the type made, a Prefab3D for a prefab, undefined when there is no such type or it made no
     *    object of the game's
     *  @memberof Level3D
     *  @example
     *  level3DAddPrefab('House', await fetchJSON('house.json'));
     *  level3DSpawn('House', vec3(10, 0, 0), vec3(0, PI/2, 0));
     *  level3DSpawn('Crate', vec3(0, 1, 0), undefined, undefined, {color: RED}); */
    export function level3DSpawn(type: string, pos3D?: Vector3, rotation3D?: Vector3, scale3D?: Vector3, properties?: {
        [x: string]: any;
    }): any;
    /**
     * An instance of a prefab, what a prefab's type makes: a handle with no shape of its own, and its parts, what the
     * prefab's objects made
     * - Parts of a prefab that is not attached are objects of their own in the world: moving, turning or sizing the
     *   handle puts them where it now says with its next update, or call placeParts; destroying it destroys them
     * - Parts of an attached prefab are its children and move with it as one body; its color multiplies the color of
     *   the parts that draw their mesh, Box, Sphere, Cylinder, a mesh type and a glTF model, while a part that draws
     *   itself, a class of the game's own, a light's glow or particles, keeps its own
     * @extends EngineObject3D
     * @memberof Level3D
     */
    export class Prefab3D extends EngineObject3D {
        /** Create an instance of a prefab, made by its type: place one with a level or level3DSpawn
         *  @param {Vector3} [pos3D]
         *  @param {string} [prefabName] - A prefab added with level3DAddPrefab */
        constructor(pos3D?: Vector3, prefabName?: string);
        /** @property {string} - The prefab it is an instance of */
        prefabName: string;
        /** @property {boolean} - Are its parts its children, moving with it as one body */
        attached: boolean;
        /** @property {Array<EngineObject3D>} - What the prefab's objects made, in the prefab's order
         *  @type {Array<EngineObject3D>} */
        parts: Array<EngineObject3D>;
        /** @property {Vector3} - From the prefab's origin to the handle, in the prefab's own space: nothing for
         *  separate parts, and for an attached prefab the middle of the box around its parts, where its handle
         *  is, as an object's place is the middle of its body */
        originOffset: Vector3;
        /** @type {Array<Level3DObject>} */
        partObjects: Array<Level3DObject>;
        partsPlaced: string;
        partsMade: boolean;
        /** Put the instance with its prefab's origin at a place, turned and sized as the handle is: where a level's
         *  object or level3DSpawn says it goes; the handle of an attached prefab is then at the middle of its body
         *  @param {Vector3} pos3D */
        placeAt(pos3D: Vector3): void;
        /** Put the parts where the handle is now, making them the first time; called by the handle's update when it
         *  has moved, turned or changed size */
        placeParts(): void;
        placeKey(): string;
        makeParts(): void;
    }
    /** How a level's block map is made: the sheet its blocks show tiles of, and a function to set it up
     *  - A level's voxels block makes a VoxelMap when the level loads, with texture 0 and the default tile size unless
     *    a sheet is given here; a block's type shows that tile of the sheet on every face; a game that has loaded no
     *    image gets plain blocks, a color for each type
     *  - setup is called with each map a level makes, to give block types their own faces or make them see-through
     *  - Call it before level3DLoad; with no arguments the defaults are back
     *  @param {TileInfo} [tileInfo] - The sheet's first tile, as for a VoxelMap
     *  @param {function(VoxelMap): void} [setup]
     *  @example
     *  level3DVoxelSetup(tile(0, 16, 1), (map)=> map.setBlockType(1, {top: 0, side: 1, bottom: 2})); // grass
     *  @memberof Level3D */
    export function level3DVoxelSetup(tileInfo?: TileInfo, setup?: (arg0: VoxelMap) => void): void;
    /**
     * LittleJS Three.js Plugin
     * - Renders a three.js scene on a canvas behind the LittleJS canvases
     * - The three.js module is passed in by the user, nothing is bundled
     * - Keep canvasClearColor transparent so the 3D scene shows through
     * - Aligned camera mode locks the 3D camera to the LittleJS 2D camera
     * - ThreeJSObject lets LittleJS physics drive a three.js mesh
     * - Call new ThreeJSPlugin(THREE) in gameInit to set up
     * @namespace ThreeJS
     */
    /** Global ThreeJS plugin object
     *  @type {ThreeJSPlugin}
     *  @memberof ThreeJS */
    export let threeJS: ThreeJSPlugin;
    /** The three.js module; three.js is the game's own and untyped here, so it is any, named for what it is
     *  @typedef {any} ThreeModule
     *  @memberof ThreeJS */
    /** A three.js WebGLRenderer; three.js is the game's own and untyped here, so it is any, named for what it is
     *  @typedef {any} ThreeRenderer
     *  @memberof ThreeJS */
    /** A three.js Scene; three.js is the game's own and untyped here, so it is any, named for what it is
     *  @typedef {any} ThreeScene
     *  @memberof ThreeJS */
    /** A three.js PerspectiveCamera; three.js is the game's own and untyped here, so it is any, named for what it is
     *  @typedef {any} ThreeCamera
     *  @memberof ThreeJS */
    /** A three.js Object3D, a mesh or a group; three.js is the game's own and untyped here, so it is any, named for what it is
     *  @typedef {any} ThreeObject3D
     *  @memberof ThreeJS */
    /**
     * ThreeJS Plugin - Renders a three.js scene behind the LittleJS canvas
     * @example
     * // in gameInit, with three.js loaded by the user
     * new ThreeJSPlugin(THREE);
     * threeJS.scene.add(new THREE.AmbientLight);
     * @memberof ThreeJS
     */
    export class ThreeJSPlugin {
        /** Set up the three.js rendering layer, call in gameInit
         *  @param {ThreeModule} THREE - The three.js module, supplied by the user
         *  @param {number} [cameraFOV] - Vertical field of view in degrees */
        constructor(THREE: ThreeModule, cameraFOV?: number);
        /** @property {ThreeModule} - The three.js module passed into the constructor
         *  @type {ThreeModule} */
        THREE: ThreeModule;
        /** @property {ThreeRenderer} - The three.js renderer
         *  @type {ThreeRenderer} */
        renderer: ThreeRenderer;
        /** @property {ThreeScene} - The three.js scene, add lights and meshes here
         *  @type {ThreeScene} */
        scene: ThreeScene;
        /** @property {ThreeCamera} - The three.js perspective camera
         *  @type {ThreeCamera} */
        camera: ThreeCamera;
        /** @property {boolean} - Lock the camera to the LittleJS 2D camera so the z=0 plane matches world space */
        cameraAlign2D: boolean | undefined;
        /** @property {number|undefined} - Near plane of the aligned camera before any zoom out, from camera.near on the
         *  first aligned frame; while aligned, change this rather than camera.near
         *  @type {number|undefined} */
        cameraNear: number | undefined;
        /** @property {number|undefined} - Far plane of the aligned camera before any zoom out, from camera.far on the
         *  first aligned frame; while aligned, change this rather than camera.far
         *  @type {number|undefined} */
        cameraFar: number | undefined;
        /** Position the camera so the z=0 plane exactly matches LittleJS world space,
         *  called automatically when cameraAlign2D is set */
        alignCamera2D(): void;
        /** Sync the canvas layout and render the scene, called automatically each frame */
        render(): void;
    }
    /**
     * ThreeJS Object - EngineObject that drives a three.js mesh
     * - LittleJS physics moves the object and the mesh follows automatically: its position and angle only, the size,
     *   color, mirror and renderOrder of the object do nothing to the mesh, set those on the mesh itself
     * - Destroying the object removes the mesh from the scene
     * @extends EngineObject
     * @memberof ThreeJS
     */
    export class ThreeJSObject extends EngineObject {
        /** Create an engine object that drives a three.js mesh
         *  @param {Vector2} [pos] - World space position
         *  @param {Vector2} [size] - World space size
         *  @param {ThreeObject3D} [mesh] - The three.js object3d to drive
         *  @param {number} [z] - Mesh height above the 2D plane */
        constructor(pos?: Vector2, size?: Vector2, mesh?: ThreeObject3D, z?: number);
        /** @property {ThreeObject3D} - The three.js object3d this object drives
         *  @type {ThreeObject3D} */
        mesh: ThreeObject3D;
        /** @property {number} - Mesh height above the 2D plane */
        z: number;
        /** Copy this object's transform to the mesh */
        syncMesh(): void;
    }
    /**
     * LittleJS Texture Sheet Plugin
     * - Packs images into texture sheets as they are loaded
     * - Sprites are placed automatically, callers get a TileInfo
     * - Sheets are created and filled as needed
     * - Sheets fill in call order, images decode in parallel
     * - Animation frames keep layout and wrap across rows as needed
     * - WebGL textures upload once per batch of loads
     * - loadAtlas imports pre-packed atlases (TexturePacker and Aseprite json)
     * - loadTiles packs separate tile images, or several tile sheets, into one tile set for tile layers and maps
     * @namespace TextureSheets
     */
    /** Width and height in pixels of texture sheets created by loadSprite, loadAtlas and loadTiles
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let textureSheetSize: number;
    /** Default padding pixels around each frame packed by loadSprite, loadAtlas and loadTiles
     *  @type {number}
     *  @default
     *  @memberof Settings */
    export let textureSheetPadding: number;
    /** Set width and height in pixels of texture sheets created by loadSprite, loadAtlas and loadTiles
     *  @param {number} size
     *  @memberof Settings */
    export function setTextureSheetSize(size: number): void;
    /** Set default padding pixels around each frame packed by loadSprite
     *  @param {number} padding
     *  @memberof Settings */
    export function setTextureSheetPadding(padding: number): void;
    /** Array of texture sheets created by loadSprite, loadAtlas and loadTiles
     *  @type {Array<TextureSheet>}
     *  @memberof TextureSheets */
    export let textureSheets: Array<TextureSheet>;
    /**
     * Texture Sheet - A texture that images are packed into as they load
     * Uses shelf packing, images are placed left to right then wrap to a new row
     * @memberof TextureSheets
     */
    export class TextureSheet {
        /** Create a texture sheet, called automatically by loadSprite
         *  @param {number} [size] - Width and height of the sheet in pixels */
        constructor(size?: number);
        /** @property {number} - Width and height of the sheet in pixels */
        size: number;
        /** @property {OffscreenCanvasRenderingContext2D} - 2d context for the canvas */
        context: OffscreenCanvasRenderingContext2D | undefined;
        /** @property {OffscreenCanvas} - Canvas holding the packed images */
        canvas: OffscreenCanvas | undefined;
        /** @property {TextureInfo} - The texture info for this sheet */
        textureInfo: TextureInfo;
        /** @property {Vector2} - Where the next image will be packed */
        cursor: Vector2;
        /** @property {number} - Height of the row being packed */
        rowHeight: number;
        /** @property {boolean} - Has the canvas changed since the last webgl upload? */
        glDirty: boolean;
        /** Find a spot for an image on this sheet without drawing it
         *  @param {Vector2} imageSize - Size of the source image in pixels
         *  @param {Vector2} [frameSize] - Size of each frame, or the whole image less its source padding if not passed
         *  @param {number} [padding] - How many pixels padding around each frame
         *  @param {number|Vector2} [sourcePadding] - How many pixels padding around each frame in the source image
         *  @return {TileInfo|undefined} Tile for the packed image, or undefined if the sheet is full */
        tryAdd(imageSize: Vector2, frameSize?: Vector2, padding?: number, sourcePadding?: number | Vector2): TileInfo | undefined;
        /** Draw an image into this sheet at a tile returned by tryAdd
         *  @param {HTMLImageElement|HTMLCanvasElement|OffscreenCanvas|ImageBitmap} image - Source image to copy from
         *  @param {TileInfo} tileInfo - Where to put it, from tryAdd
         *  @param {boolean} [update] - Upload to webgl now, pass false when batching
         *  @param {number|Vector2} [sourcePadding] - How many pixels padding around each frame in the source image */
        drawImage(image: HTMLImageElement | HTMLCanvasElement | OffscreenCanvas | ImageBitmap, tileInfo: TileInfo, update?: boolean, sourcePadding?: number | Vector2): void;
        /** Upload the canvas to webgl if it has changed since the last upload
         *  Only needed after batching, drawImage uploads automatically by default */
        updateTexture(): void;
    }
    /** Load an image and pack it into a texture sheet
     *  - Returns a TileInfo immediately which is filled in when the image loads
     *  - Nothing is visible until it loads, use spritesReady to wait for it
     *  - Pass frameSize for animations, then step through them with TileInfo.frame
     *  - Grid images keep their layout and frames wrap down to the next row
     *  - Pass sourcePadding if the source image has padding baked in around frames
     *  - The same image loaded again with the same settings gives back what the first load did, packed once, unless
     *    that load failed
     *  @param {string} src - Image source path
     *  @param {Vector2|number} [frameSize] - Size of each animation frame in pixels, or the whole image less its
     *  source padding if not passed
     *  @param {number} [padding] - How many pixels padding around each frame
     *  @param {number|Vector2} [sourcePadding] - How many pixels padding around each frame in the source image
     *  @return {TileInfo}
     *  @example
     *  const playerTile = loadSprite('player.png');     // a single sprite
     *  const runTile = loadSprite('run.png', vec2(16)); // a 16x16 frame animation
     *  @memberof TextureSheets */
    export function loadSprite(src: string, frameSize?: number | Vector2, padding?: number, sourcePadding?: number | Vector2): TileInfo;
    /** Load tile images and pack them into texture sheets as one tile set, for tile layers and maps
     *  - Each image is cut into tiles of tileSize, left to right then down, so an image of one tile is one tile and a
     *    sheet is all of its tiles; the tiles are numbered from 0 in the order the images are given
     *  - Returns a tile set at once, a TileInfo whose tiles fill in as the images load; wait for them with spritesReady
     *  - Give it to tileLayersLoad, a TileLayer or a TileCollisionLayer as its tile info: tile n draws tiles[n],
     *    wherever it was packed, and the level editor's palette offers each of them; frame and index do not read the
     *    list, use set.tiles[n] for one tile; make the layers after spritesReady, a layer made before draws nothing
     *  - An image that is not a whole number of tiles gives the whole tiles in it; a sheet with gaps between its tiles
     *    is not read, cut it into its tiles first
     *  - An image that fails to load, or that no sheet can hold, adds no tiles and says so in the console, so the tiles
     *    of the images after it move up
     *  - The same images loaded again with the same settings give back what the first load did, packed once, unless
     *    an image of it failed
     *  @param {Array<string>} sources - Image source paths
     *  @param {Vector2|number} [tileSize] - Size of a tile in pixels
     *  @param {number} [padding] - How many pixels padding around each tile on the sheet
     *  @return {TileInfo}
     *  @example
     *  const tiles = loadTiles(['grass.png', 'dirt.png', 'water.png', 'props.png'], 16);
     *  await spritesReady();
     *  tileLayersLoad(map, tiles); // tile 0 is grass, 1 dirt, 2 water, then the tiles of props.png
     *  @memberof TextureSheets */
    export function loadTiles(sources: Array<string>, tileSize?: number | Vector2, padding?: number): TileInfo;
    /** Load a pre-packed texture atlas and repack it onto texture sheets
     *  - Supports TexturePacker json (hash and array) and Aseprite json
     *  - Returns an empty object which is filled with TileInfos when loaded
     *  - Frames are named by the json, animations are grouped automatically
     *  - Aseprite frame tags become animations, so do names like run_0, run_1, their frames in the file's order
     *    whichever way the tag plays, which parseAtlas gives as the group's direction
     *  - Names numbered with no separator, gem1, gem2, are grouped too, and every frame of a group made from names is
     *    also set under its own name, so atlas.gem2 is atlas.gem.frame(1), as is atlas.run_1 atlas.run.frame(1)
     *  - Trimmed frames are restored to their full source size when packed
     *  - Rotated frames are rotated back upright when packed
     *  - A group of nine frames, panel_0 to panel_8, is packed as a 3 by 3 block, so it is a drawNineSlice start tile
     *  - A frame outside the image is left out, with a warning
     *  - The same atlas loaded again by its paths, with the same padding, gives back what the first load did, packed
     *    once, unless that load failed
     *  @param {string} imageSrc - Atlas image path
     *  @param {string|Object} jsonSrc - Atlas json path, or already parsed json data
     *  @param {number} [padding] - How many pixels padding around each frame
     *  @return {Object<string, TileInfo>} Object mapping frame and animation names to TileInfos
     *  @example
     *  const atlas = loadAtlas('sprites.png', 'sprites.json');
     *  await spritesReady();
     *  drawTile(pos, size, atlas.player);          // a single frame
     *  drawTile(pos, size, atlas.run.frame(2));    // frame 2 of the run animation
     *  @memberof TextureSheets */
    export function loadAtlas(imageSrc: string, jsonSrc: string | any, padding?: number): {
        [x: string]: TileInfo;
    };
    /** Make a SpriteAnimation of an animation in an atlas from loadAtlas, once it has loaded
     *  - Each frame shows for its time in an Aseprite sheet, the frames of other atlases for frameTime
     *  - An Aseprite tag plays its way: pingpong as pingPong, reverse and pingpong_reverse at a speed of -1
     *  - A new animation each call, as each character needs its own; a single sprite is an animation of one frame
     *  @param {Object<string, TileInfo>} atlas - What loadAtlas handed back
     *  @param {string} name - The animation's name, its Aseprite tag or a name like run of run_0, run_1
     *  @param {number} [frameTime] - Seconds each frame shows for, when the atlas gives no times
     *  @return {SpriteAnimation}
     *  @example
     *  const atlas = loadAtlas('hero.png', 'hero.json');
     *  await spritesReady();
     *  const attack = atlasAnimation(atlas, 'attack').play();
     *  @memberof TextureSheets */
    export function atlasAnimation(atlas: {
        [x: string]: TileInfo;
    }, name: string, frameTime?: number): SpriteAnimation;
    /** A frame of an atlas, as parseAtlas reads it, in pixels
     *  @typedef {Object} AtlasFrame
     *  @property {string} name - Its name in the atlas, without the file extension
     *  @property {Vector2} pos - Its place in the image
     *  @property {Vector2} size - Its size in the image, trimmed
     *  @property {Vector2} offset - Where the trimmed frame sits in the untrimmed one
     *  @property {Vector2} sourceSize - Its size before it was trimmed
     *  @property {boolean} rotated - The packer turned it
     *  @property {number} [groupIndex] - Its number in an animation named like run_0, run_1
     *  @property {number} [duration] - Seconds it shows for in an animation, from an Aseprite sheet
     *  @memberof TextureSheets */
    /** Parse atlas json into a list of named frame groups, used by loadAtlas
     *  - Accepts TexturePacker json (hash and array) and Aseprite json
     *  - Frames tagged in Aseprite or named like run_0, run_1, or gem1, gem2, group into animations
     *  - A tag's frames are in the file's order, and its group keeps how Aseprite plays them, its direction: forward,
     *    reverse, pingpong or pingpong_reverse, for the game to play them that way
     *  @param {Object} data - Parsed atlas json data
     *  @return {Array<{name: string, frames: Array<AtlasFrame>, direction?: string, named?: boolean}>} List of
     *    {name, frames} groups in atlas order, a tag's with its direction, one made from its frames' names marked named
     *  @memberof TextureSheets */
    export function parseAtlas(data: any): {
        name: string;
        frames: Array<AtlasFrame>;
        direction?: string;
        named?: boolean;
    }[];
    /** Wait for everything started by loadSprite, loadAtlas and loadTiles to finish packing
     *  @return {Promise<void>}
     *  @example
     *  async function gameInit()
     *  {
     *      playerTile = loadSprite('player.png');
     *      runTile = loadSprite('run.png', vec2(16));
     *      await spritesReady();
     *  }
     *  @memberof TextureSheets */
    export function spritesReady(): Promise<void>;
    /**
     * LittleJS Particle Effects Plugin
     * - Ready made particle effects in one line, particleEffect('fire', pos), and particleEffect3D for 3D
     * - Every built-in effect is tuned around a one unit emitter; options.scale grows it to fit, options.hue and
     *   options.saturation recolor it
     * - Effects are plain data, {name, settings, behaviors}, the format the particle designer saves: load a library the
     *   designer saved with particleEffectsLoad and play its effects by name
     * - The built-in effects draw with a sheet of shapes the plugin draws itself, so they need no image
     * @namespace ParticleEffects
     */
    /** The groups the settings are in, in order
     *  @type {Array<string>}
     *  @memberof ParticleEffects */
    export const particleEffectGroups: Array<string>;
    /** Every setting an effect has: its name, kind (number, checkbox, color or shape), default, the range the designer's
     *  slider covers (min, max, step), the hard limits a typed value is clamped to, and whether it is set after the
     *  emitter is made rather than passed to its constructor (extra)
     *  @type {Array<{group:string, name:string, kind:('number'|'checkbox'|'color'|'shape'),
     *  value:(number|boolean|string|Array<number>), min:number, max:number, step:number,
     *  description:string, hardMin:number, hardMax:number, extra:boolean}>}
     *  @memberof ParticleEffects */
    export const particleEffectSettings: Array<{
        group: string;
        name: string;
        kind: ('number' | 'checkbox' | 'color' | 'shape');
        value: (number | boolean | string | Array<number>);
        min: number;
        max: number;
        step: number;
        description: string;
        hardMin: number;
        hardMax: number;
        extra: boolean;
    }>;
    /** The behaviors an effect can use, each a push applied to every particle every update, with a 2D and a 3D version
     *  @type {Array<{name:string, update:(Function|undefined), update3D:(Function|undefined), min:number, max:number,
     *  value:number, description:string}>}
     *  @memberof ParticleEffects */
    export const particleEffectBehaviors: Array<{
        name: string;
        update: (Function | undefined);
        update3D: (Function | undefined);
        min: number;
        max: number;
        value: number;
        description: string;
    }>;
    /** Names of the shapes the plugin draws, for an effect's shape setting
     *  @type {Array<string>}
     *  @memberof ParticleEffects */
    export const particleEffectShapes: Array<string>;
    /** Any input into a whole effect: missing fields take their defaults, bad ones are dropped or clamped
     *  @param {Object} [raw] - {name, settings, behaviors}, from a library file, the designer or code, checked as it
     *    may be anything
     *  @return {{name:string, settings:ParticleEffectSettings, behaviors:Array<{name:string, strength:number}>}}
     *  @memberof ParticleEffects */
    export function particleEffectSanitize(raw?: any): {
        name: string;
        settings: ParticleEffectSettings;
        behaviors: {
            name: string;
            strength: number;
        }[];
    };
    /** A copy of an effect with its four colors turned around the color wheel and their saturation scaled; lightness and
     *  alpha stay, and gray and white have no hue to turn
     *  @param {ParticleEffect} effect
     *  @param {number} [hue] - How far around the wheel, 1 is all the way
     *  @param {number} [saturation] - Multiplies the saturation, 0 is gray, clamped to 1
     *  @return {ParticleEffect}
     *  @memberof ParticleEffects */
    export function particleEffectRecolor(effect: ParticleEffect, hue?: number, saturation?: number): ParticleEffect;
    /** Add effects to play by name, sanitized; one with the name of an effect already there replaces it, and one with no
     *  settings takes every default
     *  @param {Array<ParticleEffectInput>|ParticleEffectInput} effects
     *  @memberof ParticleEffects */
    export function particleEffectsAdd(effects: Array<ParticleEffectInput> | ParticleEffectInput): void;
    /** The effect with a name, any case, undefined if there is none
     *  @param {string} name
     *  @return {ParticleEffect|undefined}
     *  @memberof ParticleEffects */
    export function particleEffectsGet(name: string): ParticleEffect | undefined;
    /** A library file, or one effect, into sanitized effects; throws on bad input
     *  @param {string} text
     *  @return {Array<ParticleEffect>}
     *  @memberof ParticleEffects */
    export function particleEffectsParse(text: string): Array<ParticleEffect>;
    /** The text of a library file with these effects, what particleEffectsLoad and the designer read
     *  @param {Array<ParticleEffect>} effects
     *  @return {string}
     *  @memberof ParticleEffects */
    export function particleEffectsText(effects: Array<ParticleEffect>): string;
    /** Load a library file the particle designer saved and add its effects
     *  @param {string} url
     *  @return {Promise<Array<ParticleEffect>>} - The effects it had
     *  @memberof ParticleEffects */
    export function particleEffectsLoad(url: string): Promise<Array<ParticleEffect>>;
    /** The tile of a built-in shape, on a sheet the plugin draws once; undefined headless, without a canvas or without
     *  WebGL, where an effect draws untextured squares
     *  @param {string} name - One of particleEffectShapes
     *  @return {TileInfo|undefined}
     *  @memberof ParticleEffects */
    export function particleEffectShapeTile(name: string): TileInfo | undefined;
    /** Play an effect: a 2D emitter set to it, placed, scaled and recolored
     *  - A continuous effect (fire, a torch) goes until destroyed or given an emitTime, a one-shot ends itself
     *  - Any setting in the options replaces the effect's own for this play: {emitTime: .5} for a burst of a continuous
     *    effect, {emitTime: 0, emitRate: 30} to keep a one-shot going, or speed, particleTime and the rest
     *  - Attach it to an object with attach(emitter) to follow it, which keeps its angle, where addChild sets the angle
     *  @param {string|ParticleEffect} nameOrEffect - A built-in or added effect's name, or an effect
     *  @param {Vector2} [pos]
     *  @param {ParticleEffectOptions} [options] - What to change for this play, each left out when not wanted:
     *    scale grows the whole effect, the built-ins fit a one unit object at 1;
     *    hue turns its colors around the color wheel, 1 is all the way;
     *    saturation multiplies its saturation, 0 is gray;
     *    angle is its direction, 0 is up, the effect's own angle when not given;
     *    tileInfo, a TileInfo or a TextureInfo, is the game's own art to draw with in place of the effect's shape,
     *    tinted by its colors, a whole texture drawn as one tile;
     *    and any effect setting by its name, emitTime, emitRate, speed and the rest, replaces the effect's own
     *  @return {ParticleEmitter|undefined} - undefined when there is no such effect
     *  @memberof ParticleEffects */
    export function particleEffect(nameOrEffect: string | ParticleEffect, pos?: Vector2, options?: ParticleEffectOptions): ParticleEmitter | undefined;
    /** Play an effect in 3D: a ParticleEmitter3D set to it, placed, scaled and recolored
     *  - The same effect data as particleEffect, so the look carries across: a circle spawn area becomes a sphere and a
     *    rectangle a box as deep as it is wide, both flat across the way it emits with options.flatten, a disc or a
     *    sheet; a trail becomes a streak of the same length, and the settings the 3D emitter lacks (particleConeAngle,
     *    randomColorLinear, velocityInheritance, localSpace) are left out; the stick behavior becomes the emitter's
     *    stick, its grip where a particle lands
     *  @param {string|ParticleEffect} nameOrEffect - A built-in or added effect's name, or an effect
     *  @param {Vector3} [pos3D]
     *  @param {ParticleEffectOptions} [options] - scale, hue, saturation, angle, tileInfo and any setting as particleEffect; angle turns it
     *    about z, so 0 is up; flatten makes the spawn area flat across the way it emits; roundLighting lights each
     *    particle as a ball, for smoke and clouds a light shines into
     *  @return {ParticleEmitter3D|undefined} - undefined when there is no such effect
     *  @memberof ParticleEffects */
    export function particleEffect3D(nameOrEffect: string | ParticleEffect, pos3D?: Vector3, options?: ParticleEffectOptions): ParticleEmitter3D | undefined;
    /** The names of the built-in effects, in the order a gallery shows them
     *  @type {Array<string>}
     *  @memberof ParticleEffects */
    export const particleEffectsBuiltIn: Array<string>;
    /** Set a 2D emitter to an effect, live, so a running one keeps its particles
     *  @param {ParticleEmitter} emitter
     *  @param {ParticleEffect} effect
     *  @memberof ParticleEffects */
    export function particleEffectApply(emitter: ParticleEmitter, effect: ParticleEffect): void;
    /** Set a 3D emitter to an effect, live, so a running one keeps its particles; its place, scale and flatten stay
     *  @param {ParticleEmitter3D} emitter
     *  @param {ParticleEffect} effect
     *  @memberof ParticleEffects */
    export function particleEffectApply3D(emitter: ParticleEmitter3D, effect: ParticleEffect): void;
    /** An effect with a 2D emitter's settings, to save, build again, or build in 3D with particleEffect3D; its tile is
     *  left out, since a hand made emitter's tile is its own texture and not one an effect can name, and so are its
     *  scale, which an effect does not keep: pass it again with options.scale, and its renderOrder, which an effect takes
     *  from additive; a finished emitter's emit time is the time it emitted for
     *  @param {ParticleEmitter} emitter
     *  @param {string} [name]
     *  @return {ParticleEffect}
     *  @memberof ParticleEffects */
    export function particleEffectFromEmitter(emitter: ParticleEmitter, name?: string): ParticleEffect;
    /** Add a behavior effects can use by name, or replace one
     *  @param {string} name
     *  @param {function(Particle, number): void} update - Pushes a 2D particle, given the strength
     *  @param {function(Particle3D, number): void} [update3D] - The same for a 3D particle, none does nothing in 3D;
     *    it replaces a behavior of the same name whole, its 3D push and range too
     *  @param {number} [min] - Strength range the designer offers, and the range a strength is clamped to
     *  @param {number} [max]
     *  @param {number} [value] - Strength when first added
     *  @param {string} [description]
     *  @memberof ParticleEffects */
    export function particleEffectsAddBehavior(name: string, update: (arg0: Particle, arg1: number) => void, update3D?: (arg0: Particle3D, arg1: number) => void, min?: number, max?: number, value?: number, description?: string): void;
}

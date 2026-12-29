# Re:Green

A low-poly environmental restoration game built with Vite, Three.js and Dexie.

## Run locally

Install Node.js 22 or later, then run `npm ci` and `npm run dev`.
Use `npm run build` to produce the static site in `dist/`.

## Project map

| Directory | Responsibility |
| --- | --- |
| `src/core` | Startup, game loop, input routing, asset loading and state |
| `src/player` | Movement, character animation and third-person camera |
| `src/world` | Medvil scene setup, terrain queries, collisions and lights |
| `src/entities` | Villagers, litter models, planted seeds and flowers |
| `src/systems` | Inventory, recycling, planting, pickup, trading and autosave |
| `src/data` | Item IDs, prices, soil qualities, plant timing and world positions |
| `src/config` | Gameplay constants, control bindings and graphics preferences |
| `src/graphics` | Renderer, water, post-processing, procedural textures and GLSL |
| `src/ui` | Screens, components and shared CSS |
| `public/assets` | Models and images used by the playable build |
| `source-assets` | Editable Blender projects and unused models |
| `docs/assignments` | Local coursework excluded from Git and releases |
| `tests` | Game logic tests and production browser checks |
| `scripts` | Packaging and publication helpers |
| `releases` | Local build ZIP, source bundle and private backups |

Start at `src/main.js` and `src/core/Game.js`. See [the development guide](docs/technical/development.md) for save compatibility, testing and packaging.

## Play

Move with WASD, hold either Shift key to sprint, and press Space to jump.
Click the scene to capture the mouse.
Collect litter with C. Open the backpack with I and right-click waste to recycle it.
Visit a stall and press B to buy supplies. Switch modes with Tab.
Select a plot and use number keys 1–5 to select a hotbar item.
P places soil and S plants a seed or uses one water bucket.

Press V to switch between first and third person, or set View perspective
in **Settings > Graphics**. All shortcuts are listed under **Settings > Controls**.
Touch controls default to on for mobile devices and off for desktop browsers.
The Enable mobile controls checkbox stores an override in this browser.

On touchscreens, drag the left stick to move, swipe the scenery to look around,
and tap the runner to toggle sprint. A highlighted runner means sprint is on.
Tap the up arrow to jump. The eye and portrait switch camera perspectives.
The sprout and compass switch between planting and exploration.
In planting mode, tap a plot and then the action
beside it. In the backpack, tap an item and then its destination to move or swap.
Selecting litter also offers a Recycle button.

Progress is stored locally in IndexedDB. R resets the game and autosaves the reset.

## Graphics

Solar time starts at **06:45** and stays fixed. Under **Settings > Graphics**,
change Solar time or enable Run day cycle for one game minute per second of play.
Graphics preferences are saved in each browser.

The sun and an idealized moon follow a daily orbit. A web worker integrates
Rayleigh and Mie scattering, ozone absorption and Earth shadow along spherical
paths. Higher scattering orders use an isotropic approximation. The resulting
sky irradiance and direct light illuminate the village and the clouds. Exposure
adapts to the available light before ACES tone mapping.

Cumulus clouds use a moving 3D density texture with view and light ray marching.
Dynamic shadows project cloud transmittance onto the village at ground level.
Lower Cloud ray steps or Resolution scale on slower GPUs.

Global illumination combines local screen-space detail with a world-space
light volume. The sky worker estimates diffuse light reflected by the static
village using one-metre cells, vertex colors and the current sun and moon.
Dynamic characters and pickups receive this bounce. They do not contribute
to the static volume. Fine features can lose detail at the grid resolution.

Planar reflections use a second camera mirrored across the river. Its buffer
is half resolution, capped at 768 pixels on the long edge. A clipping plane
excludes submerged geometry. Disable Planar reflections to skip this extra
scene render while retaining ripples, foam, refraction and sky reflections.

Auto exposure meters the visible scene and gradually adapts as the camera moves.
The exposure slider scales the result, or sets a fixed exposure when automatic
metering is off. Set Bloom or Lens flare to zero to disable either effect.
Bloom uses progressively smaller render targets. Sun flare fades behind clouds
and disappears behind opaque scenery.

Pickups use instanced meshes with lower detail at a distance. The camera draws
only visible pickup instances and visible terrain and vegetation cells. Shadow
passes still include offscreen casters, and picking uses the complete terrain.

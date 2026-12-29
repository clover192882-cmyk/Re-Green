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

Move with WASD, click to capture the mouse, and press Space to jump.
Collect litter with C. Open the backpack with I and right-click waste to recycle it.
Visit a stall and press B to buy supplies. Switch modes with Tab.
Select a plot and use number keys 1–5 to select a hotbar item.
P places soil and S plants a seed or uses one water bucket.

Progress is stored locally in IndexedDB. R resets the game and autosaves the reset.

## Graphics

Settings are stored in local storage per browser origin.
The sky integrates Rayleigh and Mie scattering for two directional lights with an
isotropic approximation for higher scattering orders. Indirect lighting and
ambient occlusion sample the visible color and depth buffers. Off-screen surfaces
cannot contribute. Reduce resolution scale or lighting samples on slower GPUs.

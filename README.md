# Re:Green

A low-poly environmental restoration game built with Vite, Three.js and Dexie.

## Run locally

Install Node.js 22 or later, then run `npm ci` and `npm run dev`.
Use `npm run build` to produce the static site in `dist/`.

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

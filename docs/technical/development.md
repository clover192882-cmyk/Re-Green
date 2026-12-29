# Development guide

## Where to make a change

- Set movement, starting balances and inventory sizes in `src/config/gameConfig.js`. Keyboard bindings live in `controlsConfig.js`.
- Edit seeds in `src/data/plants.js` and soils in `src/data/soils.js`. The shop and inventory read the same definitions from `items.js`.
- Put runtime models in `public/assets/models/`. Pass the relative model path without its extension to `loadModel`. Every file in `public/` ships with the playable build.
- Edit UI sizes and colors in `src/ui/styles/variables.css`. Home and pause share `GameMenu.js`.
- Graphics options in `src/config/graphicsConfig.js` drive the settings panel and shader uniforms. Local GLSL includes in `src/graphics/shaders/` use vite-plugin-glsl. Three.js handles its own angle-bracket includes.

## Saved games

Dexie uses the ReGreen database, version 1, games store and record ID 1. Preserve item IDs, hotbar-first inventory order and the pickup order in `spawnPoints.js`. Append new pickups. Reordering pickups or changing the slot layout requires a migration. Plot keys refer to a 1.2-unit grid. Graphics preferences use the regreen.graphics local storage key.

The fixture in `tests/fixtures/` was generated in a fresh browser profile before this refactor. It contains one watered daisy. Browser storage belongs to the current origin, including the port.

## Verification

1. Run `npm ci` with Node.js 22 or newer.
2. Run `npm test` for game logic tests.
3. Run `npm run build` followed by `npm run test:browser`. The browser check starts a temporary Vite preview on port 4180 and launches a fresh Edge profile using Playwright Core. To use installed Chrome, set BROWSER_CHANNEL to chrome.

## Releases

Run `npm run release` with Python 3 available as `python`. It builds the game and verifies `releases/Re-Green-play.zip`. Serve the extracted contents over HTTP. The ZIP uses relative asset paths for subdirectory hosting.

After committing the intended source on main, use `git bundle create releases/Re-Green.bundle main` and `git bundle verify releases/Re-Green.bundle` to refresh the source bundle.

The optional `scripts/Publish-ReGreen.ps1` is for initial GitHub publication. It reads both release files. Review its account and repository settings before use. Private backups may contain coursework and should stay local.

# Mandatory GitHub Pages Sync Protocol (Core Rule)

This repository is hosted directly on **GitHub Pages (`main` branch, `/(root)` folder)** with `.nojekyll`.
GitHub Pages serves root `/index.html` and `/assets/*` directly as static files — it does NOT run Vite.

## Why Stale Pages or White Screens Happen in AI Studio -> GitHub Sync
1. **`compile_applet` does NOT persist filesystem side-effects** to AI Studio's canonical workspace/GitHub store. If `/index.html` and `/assets/*` are only updated inside `compile_applet`, AI Studio reverts `/index.html` to the previous build on GitHub sync (causing **no visible changes on GitHub Pages**).
2. If `/index.html` is updated via `write_to_file` to point to a new `./assets/app-[hash].js` whose file was NOT persisted in the synced workspace, GitHub Pages serves the new `index.html` with a 404 JS bundle (causing a **blank white screen**).

## Required Final Steps After EVERY Code or Data Change
Before finishing ANY turn that modifies `src/`, `app.html`, `vite.config.ts`, or `firebase-applet-config.json`:

1. Run `npm run build` via **`run_command`** (never rely on `compile_applet` alone) so Vite writes fresh hashed bundles to `dist/` and copies them into `/assets/` in the synced workspace.
2. Delete any stale/unreferenced `.js`/`.css` files in `/assets/` using **`delete_file`** so AI Studio removes them from the canonical workspace.
3. Explicitly overwrite `/index.html` using **`write_to_file`** with the exact contents of `/dist/index.html` so AI Studio commits the updated `/index.html` entry point to its canonical workspace.
4. Run `npm run verify:pages` via `run_command` and confirm it exits with `PASSED`.
5. Run `compile_applet` and `lint_applet` to confirm clean TypeScript and production build, then verify the static root `/index.html` renders cleanly without 404s or white screens.

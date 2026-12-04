# SlopRpg

A simple 2D top-down life-sim RPG inspired by StickRPG. The player is a stick figure who walks around a town, enters buildings, trains stats, works jobs, earns money, and works toward a win condition ("become Slop King").

The full roadmap lives in `PLAN.md`. **Read it before starting any task**, and work on one phase at a time.

## Tech stack

- **Engine:** Phaser 3
- **Build tool:** Vite
- **Language:** JavaScript (ES modules)
- **Hosting:** GitHub Pages, deployed by a GitHub Actions workflow on push to `main`
- **Saves:** browser `localStorage`

## Commands

- `npm install`: install dependencies
- `npm run dev`: start the local dev server at http://localhost:5173/SlopRPG/
- `npm run build`: production build into `dist/`
- `npm run preview`: preview the production build

## Project structure

```
src/
  main.js            # Phaser game config and scene list
  config.js          # Shared constants (title, resolution, colors)
  scenes/            # One file per Phaser scene (Boot, Title, Town, Building, UI, ...)
  systems/           # Game logic with no Phaser dependency (stats, time, jobs, inventory, save)
  data/              # JSON game data: buildings, jobs, items, events
  ui/                # HUD and menu helpers
  audio/             # Music player (crossfades between areas; tracks set in src/data/music.json)
public/
  assets/            # Images and sounds (placeholders are fine)
.github/workflows/
  deploy.yml         # Build and deploy to GitHub Pages
vite.config.js       # Vite config (base path /SlopRPG/)
```

## Coding rules

1. **Data-driven content.** Buildings, jobs, items, and events are defined in `src/data/*.json`, not hardcoded. Adding content should mean editing a JSON file, not changing code.
2. **Keep game state in one place.** A single `GameState` object (in `src/systems/`) holds stats, money, energy, time, inventory, and job. Scenes read from it and call system functions to change it; they never mutate it ad hoc.
3. **Separate logic from rendering.** Rules like "training at the gym costs 2 hours and 10 energy and gives +1 strength" live in `src/systems/`, so they're easy to test and tweak.
4. **Placeholder art.** Draw stick figures and buildings with Phaser `Graphics` (lines, circles, rectangles) until Phase 10. Don't add image assets unless asked.
5. **Keep it simple.** Prefer plain, readable code over clever abstractions. This is a hobby project and the owner is learning.
6. **No new dependencies** without asking first.
7. **Game must always run.** After every change, `npm run dev` should start with no console errors.

## Phaser conventions

- One scene per file, default export, class name = scene key (`super('TitleScene')`). Register new scenes in the `scene` array in `src/main.js`.
- Put game-wide constants in `src/config.js`, not hardcoded in scenes.
- Load assets from `public/assets/` with relative paths (`this.load.image('key', 'assets/foo.png')`) so they resolve under the `/SlopRPG/` base path. Never use a leading `/`.
- **Input:** don't read keys or controller buttons directly. Use `createControls(scene)` from `src/ui/controls.js` (actions like `confirm`, `back`, `interact`, `inventory`, and `moveVector()`), and build any list of buttons with `Menu` from `src/ui/Menu.js`, so every screen works with keyboard, mouse and controller.
- Arcade physics is enabled with zero gravity (top-down movement). Resolution is 960x540, scaled with `Phaser.Scale.FIT`.

## Game design reference

- **Stats:** Strength, Intelligence, Charm, Luck (shown as STR / INT / CHA / LUK; Luck has no uses yet; possibly a "Slop" stat later)
- **Resources:** Money, Energy, Time (the day is split into hours, and sleeping ends the day and restores energy)
- **Buildings:** Gym (+Strength), Library (+Intelligence), Bar (+Charm), Job site (money), Store (items), Home (sleep and save), Casino/Bank (optional)
- **Progression:** a job ladder with stat requirements; promotions pay more
- **Goal:** a win condition and an ending screen

## Workflow

- Work on **one phase from `PLAN.md` per task**. Don't jump ahead.
- Start each phase by proposing a short plan before writing code.
- When a phase's "Done when" check passes, tick its checkbox in `PLAN.md`.
- Commit after each working step with a clear message, e.g. `Phase 1: player movement on town map`.
- If something is ambiguous, ask rather than guess.

## Deployment status

GitHub Pages is currently **off** and the deploy workflow is disabled, so testing is local only. To go live: in the repo's Settings → Pages set Source to "GitHub Actions", then run `gh workflow enable "Deploy to GitHub Pages"`. The site will be at https://lozoot.github.io/SlopRPG/. If the repo is renamed, update `base` in `vite.config.js`.

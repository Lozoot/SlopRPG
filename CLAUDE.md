# SlopRpg

A 2D top-down life-sim RPG inspired by StickRPG. The player lives in a small city, managing stats (strength, intelligence, charm), money, and time. They raise stats by visiting buildings (gym, school, bar), earn money at jobs, and spend days pursuing goals. The game is early: currently only a title screen exists.

## Tech stack
- **Phaser 3** (game framework), plain **JavaScript** (ES modules, no TypeScript)
- **Vite** (dev server and bundler)
- Deployed to **GitHub Pages** by GitHub Actions

## Commands
- `npm install`: install dependencies
- `npm run dev`: start the dev server at http://localhost:5173/SlopRPG/
- `npm run build`: production build to `dist/`
- `npm run preview`: serve the production build locally

## Structure
```
.github/workflows/deploy.yml  GitHub Pages deploy (on push to main)
public/assets/                Runtime assets (sprites, tilemaps, audio), copied as-is
src/main.js                   Phaser.Game config and boot
src/config.js                 Shared constants (title, resolution, colors)
src/scenes/                   One Phaser Scene per file
  BootScene.js                Loads assets, then starts TitleScene
  TitleScene.js               Title screen
index.html                    Vite HTML entry (#game container)
vite.config.js                Vite config (base path /SlopRPG/)
```

Planned additions as the game grows: `src/scenes/CityScene.js` (top-down overworld), building interior scenes, `UIScene` (HUD overlay for stats/money/clock), `src/systems/` (stats, day/time cycle, economy, save/load), `src/entities/` (Player, NPCs).

## Conventions
- One scene per file, default export, class name = scene key (`super('TitleScene')`).
- Register new scenes in the `scene` array in `src/main.js`.
- Put game-wide constants in `src/config.js`, not hardcoded in scenes.
- Put runtime assets in `public/assets/` and load them with relative paths (`this.load.image('key', 'assets/foo.png')`), so they resolve under the `/SlopRPG/` base path. Never use a leading `/`.
- Arcade physics is enabled with zero gravity (top-down movement).
- Resolution is 960x540, scaled with `Phaser.Scale.FIT`; `pixelArt: true` for crisp sprites.

## Deployment
Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and deploys `dist/` to https://lozoot.github.io/SlopRPG/. One-time setup: in the repo's Settings → Pages, set Source to "GitHub Actions". If the repo is renamed, update `base` in `vite.config.js`.

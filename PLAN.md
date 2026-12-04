# SlopRpg Development Plan

A 2D top-down life-sim RPG inspired by StickRPG, built with Phaser 3 + Vite and hosted on GitHub Pages.

**Phases 0–5 make a playable game (MVP).** Everything after that is extra.
Work on one phase at a time, and commit and push after each phase works.

---

## Phase 0: Setup ✅ MVP
- [x] Create the Phaser 3 + Vite project (JavaScript)
- [x] Add `.gitignore` (node_modules, dist)
- [x] Add `CLAUDE.md`
- [x] Add a GitHub Actions workflow that builds and deploys to GitHub Pages on push to `main`
- [x] Show a blank game canvas with the title "SlopRpg"

**Done when:** a blank game screen loads at your GitHub Pages URL.
_Status: all tasks done and the blank screen works locally. Waiting on GitHub Pages being turned on to pass this check._

## Phase 1: Walk around ✅ MVP
- [x] Draw a stick-figure player with Phaser Graphics
- [x] Move with WASD and the arrow keys
- [x] Draw a simple town map with buildings as labeled rectangles
- [x] Keep the player inside the map edges and out of building walls
- [x] Camera follows the player if the map is bigger than the screen

**Done when:** you can walk the whole map without leaving its edges.

## Phase 2: Enter buildings ✅ MVP
- [x] Each building has a door zone
- [x] Show an "E to enter" prompt when standing at a door
- [x] Pressing E opens that building's menu or screen
- [x] Pressing Esc (or a Leave button) returns to the town at the door
- [x] Building names and positions come from `src/data/buildings.json`

**Done when:** each building opens its own menu.

## Phase 3: Stats and time ✅ MVP
- [x] Create a single `GameState` holding stats (Strength, Intelligence, Charm), money, energy, day, and hour
- [x] HUD that always shows stats, money, energy, day, and time
- [x] Actions cost time and energy
- [x] Block actions when there isn't enough energy or the building is closed
- [x] Sleeping ends the day, restores energy, and advances the day counter

**Done when:** actions cost time and energy, and sleeping advances the day.

## Phase 4: Core buildings ✅ MVP
- [x] Gym: train for +Strength
- [x] Library: study for +Intelligence
- [x] Bar: socialize for +Charm (costs money)
- [x] Home: sleep
- [x] Opening hours per building in the data file

**Done when:** you can train each stat.

## Phase 5: Jobs ✅ MVP
- [x] Define a job ladder in `src/data/jobs.json` (title, pay per shift, stat requirements)
- [x] Apply for a job at the job site if you meet the requirements
- [x] Work a shift to earn money (costs time and energy)
- [x] Get promoted after enough shifts if your stats qualify

**Done when:** you earn money and get promoted.

---

## Phase 6: Store and inventory
- [x] Items defined in `src/data/items.json`
- [x] Store menu to buy items
- [x] Inventory screen (key: I)
- [x] Items give boosts or unlock things (e.g. energy drink, gym membership)

**Done when:** items persist and do something.

## Phase 6.5: Controller and keyboard menus
- [x] Walk with a controller's left stick or D-pad
- [x] Shared menu helper: a highlighted button you move with the D-pad, stick or arrow keys, confirm with A / Enter, and back out of with B / Esc
- [x] Building screens, the Store and the inventory use it
- [x] Controller buttons to start the game, enter buildings and open the inventory

**Done when:** you can play the whole game with only a controller, or only a keyboard.

## Phase 7: Save/load
- [ ] Save `GameState` to `localStorage` when sleeping at Home
- [ ] Load on startup, with a "Continue" / "New Game" choice
- [ ] Handle missing or corrupted saves

**Done when:** refreshing the page keeps your progress.

## Phase 8: Events and combat
- [ ] Random street encounters while walking (events in `src/data/events.json`)
- [ ] Simple turn-based fight: attack, defend, run, with damage based on Strength
- [ ] Rewards and penalties (money, stats, energy)

**Done when:** there's risk and variety when you walk around.

## Phase 9: Win condition
- [ ] Define the end goal (e.g. "become Slop King")
- [ ] Track progress toward it
- [ ] Ending screen with final stats and days played

**Done when:** the game can be beaten.

## Phase 10: Polish
- [ ] Title screen
- [ ] Sound effects and music
- [ ] Better art (still stick-figure style)
- [ ] Balance tuning (costs, gains, pay)
- [ ] Day/night tint on the town map

**Done when:** you'd show it to a friend.

---

## Content checklist (data files)

| Building | Effect |
|---|---|
| Gym | +Strength |
| Library | +Intelligence |
| Bar | +Charm |
| Job site | Earn money |
| Store | Buy items |
| Home | Sleep and save |
| Casino / Bank | Optional |

## Idea parking lot
Put ideas here instead of building them early.
- "Slop" stat as a theme twist
- Uses for the Luck stat (LUK): Casino odds, random events, combat crits
-

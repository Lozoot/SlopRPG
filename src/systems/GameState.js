// The single source of truth for the player's progress.
// Scenes may read gameState, but only functions in src/systems/ change it.

export const START_HOUR = 8; // you wake up at 8:00 AM
export const DAY_END = 24; // nothing can run past midnight
export const MAX_ENERGY = 100;

export const gameState = {};

export function newGame() {
  Object.assign(gameState, {
    stats: {
      strength: 0,
      intelligence: 0,
      charm: 0,
      luck: 0, // shown in the HUD; nothing uses it yet
    },
    money: 50,
    energy: MAX_ENERGY,
    maxEnergy: MAX_ENERGY,
    day: 1,
    hour: START_HOUR,
    job: null, // id from src/data/jobs.json, or null if unemployed
    shiftsInJob: 0, // shifts worked since the last promotion
    inventory: {}, // item id from src/data/items.json -> how many you have
  });
}

newGame();

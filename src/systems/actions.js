// Rules for doing things in buildings. No Phaser code here.
// Actions are defined in src/data/buildings.json, e.g.
//   { "id": "train", "label": "Train", "hours": 2, "energy": 10, "money": 0,
//     "effects": { "strength": 1 }, "message": "You trained." }
// or { "id": "sleep", "label": "Sleep", "type": "sleep" }
// Types "apply" and "work" are job actions, handled by jobs.js.
import { gameState, START_HOUR, DAY_END } from './GameState.js';
import { currentJob, applyForJob, workShift } from './jobs.js';

export const STAT_NAMES = {
  strength: 'Strength',
  intelligence: 'Intelligence',
  charm: 'Charm',
  luck: 'Luck',
};

// Turns 8 into "8:00 AM", 13 into "1:00 PM", 0 or 24 into "12:00 AM".
export function formatHour(hour) {
  const h = hour % 24;
  const suffix = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:00 ${suffix}`;
}

// Buildings without "open"/"close" in the data are always open.
export function isOpen(building, hour = gameState.hour) {
  if (building.open == null || building.close == null) return true;
  return hour >= building.open && hour < building.close;
}

// e.g. "Open 8:00 AM – 8:00 PM", or "Always open" if the data has no hours.
export function describeHours(building) {
  if (building.open == null || building.close == null) return 'Always open';
  return `Open ${formatHour(building.open)} – ${formatHour(building.close)}`;
}

// Short cost summary for a button, e.g. "2h, 10 energy, $5".
export function describeCost(action) {
  if (action.type === 'sleep') return 'ends the day';
  const parts = [];
  if (action.hours) parts.push(`${action.hours}h`);
  if (action.energy) parts.push(`${action.energy} energy`);
  if (action.money) parts.push(`$${action.money}`);
  return parts.join(', ');
}

// Returns { ok: true } or { ok: false, reason: "..." }.
export function checkAction(building, action) {
  if (action.type === 'sleep') return { ok: true };

  if (!isOpen(building)) {
    return {
      ok: false,
      reason: `${building.name} is closed. Open ${formatHour(building.open)} to ${formatHour(building.close)}.`,
    };
  }
  if (building.close != null && gameState.hour + (action.hours || 0) > building.close) {
    return {
      ok: false,
      reason: `Not enough time. ${building.name} closes at ${formatHour(building.close)}.`,
    };
  }
  if (action.type === 'apply' && currentJob()) {
    return { ok: false, reason: `You already work here as ${currentJob().title}.` };
  }
  if (action.type === 'work' && !currentJob()) {
    return { ok: false, reason: "You don't work here. Apply for a job first." };
  }
  if (gameState.energy < (action.energy || 0)) {
    return { ok: false, reason: 'Not enough energy. Go home and sleep.' };
  }
  if (gameState.money < (action.money || 0)) {
    return { ok: false, reason: 'Not enough money.' };
  }
  if (gameState.hour + (action.hours || 0) > DAY_END) {
    return { ok: false, reason: "It's too late for that. Go home and sleep." };
  }
  return { ok: true };
}

// Tries the action. Returns { ok, message } to show the player.
export function doAction(building, action) {
  const check = checkAction(building, action);
  if (!check.ok) return { ok: false, message: check.reason };

  if (action.type === 'sleep') {
    sleep();
    return { ok: true, message: `You slept. Good morning, it's Day ${gameState.day}.` };
  }

  gameState.hour += action.hours || 0;
  gameState.energy -= action.energy || 0;
  gameState.money -= action.money || 0;

  // Job actions hand off to jobs.js
  if (action.type === 'apply') return { ok: true, message: applyForJob() };
  if (action.type === 'work') return { ok: true, message: workShift() };

  const gains = [];
  for (const [stat, amount] of Object.entries(action.effects || {})) {
    gameState.stats[stat] += amount;
    gains.push(`+${amount} ${STAT_NAMES[stat]}`);
  }

  const message = [action.message, gains.join(', ')].filter(Boolean).join(' ');
  return { ok: true, message };
}

// Ends the day: next day, back to the start hour, full energy.
export function sleep() {
  gameState.day += 1;
  gameState.hour = START_HOUR;
  gameState.energy = gameState.maxEnergy;
}

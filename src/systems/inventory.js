// Items: buying, using, and the bonuses owned items give. No Phaser code here.
// Items are listed in src/data/items.json:
//   "consumable" items stack and are used up (e.g. Energy Drink)
//   "permanent" items are bought once and work automatically:
//     actionBonus: extra effects for an action id, e.g. { "train": { "strength": 1 } }
//     unlocks:     a building id that is then open 24 hours
//     payBonus:    extra money per job shift
import items from '../data/items.json';
import { gameState } from './GameState.js';

export function getItem(id) {
  return items.find((i) => i.id === id);
}

export function countOf(id) {
  return gameState.inventory[id] || 0;
}

export function owns(id) {
  return countOf(id) > 0;
}

// Everything the player has, in the order of items.json: [{ item, count }]
export function ownedItems() {
  return items.filter((i) => owns(i.id)).map((item) => ({ item, count: countOf(item.id) }));
}

// Returns { ok: true } or { ok: false, reason }.
export function checkBuy(item) {
  if (item.kind === 'permanent' && owns(item.id)) {
    return { ok: false, reason: `You already own the ${item.name}.` };
  }
  if (gameState.money < item.price) {
    return { ok: false, reason: `Not enough money. The ${item.name} costs $${item.price}.` };
  }
  return { ok: true };
}

export function buyItem(id) {
  const item = getItem(id);
  const check = checkBuy(item);
  if (!check.ok) return { ok: false, message: check.reason };

  gameState.money -= item.price;
  gameState.inventory[id] = countOf(id) + 1;
  const extra = item.kind === 'permanent' ? ` ${item.short}.` : ' Use it from your inventory (I / Y).';
  return { ok: true, message: `You bought the ${item.name}.${extra}` };
}

export function useItem(id) {
  const item = getItem(id);
  if (!owns(id)) return { ok: false, message: `You don't have any ${item.name}s.` };
  if (item.kind !== 'consumable') {
    return { ok: false, message: `The ${item.name} works automatically.` };
  }

  const energy = (item.use && item.use.energy) || 0;
  if (energy > 0 && gameState.energy >= gameState.maxEnergy) {
    return { ok: false, message: "You're already full of energy." };
  }

  const before = gameState.energy;
  gameState.energy = Math.min(gameState.maxEnergy, gameState.energy + energy);
  gameState.inventory[id] -= 1;
  return { ok: true, message: `You used the ${item.name}. +${gameState.energy - before} energy` };
}

// Extra stat effects owned items add to an action, e.g. { strength: 1 }.
export function actionBonus(actionId) {
  const bonus = {};
  for (const { item } of ownedItems()) {
    const extra = item.actionBonus && item.actionBonus[actionId];
    for (const [stat, amount] of Object.entries(extra || {})) {
      bonus[stat] = (bonus[stat] || 0) + amount;
    }
  }
  return bonus;
}

// Extra money per job shift from owned items.
export function payBonus() {
  return ownedItems().reduce((sum, { item }) => sum + (item.payBonus || 0), 0);
}

// The owned item that keeps this building open 24 hours, or null.
export function unlockingItem(buildingId) {
  const found = ownedItems().find(({ item }) => item.unlocks === buildingId);
  return found ? found.item : null;
}

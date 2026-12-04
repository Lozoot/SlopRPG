// The job ladder: applying, working shifts, and promotions. No Phaser code here.
// Jobs are listed in src/data/jobs.json, lowest first.
import jobData from '../data/jobs.json';
import { gameState } from './GameState.js';
import { payBonus } from './inventory.js';

const STAT_SHORT = { strength: 'STR', intelligence: 'INT', charm: 'CHA', luck: 'LUK' };
export const SHIFTS_FOR_PROMOTION = jobData.shiftsForPromotion;

// A job's pay plus any bonus from owned items (e.g. RGB Keyboard).
export function payFor(job) {
  return job.pay + payBonus();
}

export function currentJob() {
  return jobData.jobs.find((j) => j.id === gameState.job) || null;
}

// The next job up the ladder, the first job if unemployed, or null at the top.
export function nextJob() {
  const index = jobData.jobs.findIndex((j) => j.id === gameState.job);
  return jobData.jobs[index + 1] || null;
}

// Requirements the player doesn't meet yet, e.g. ["STR 3 (you have 1)"].
export function missingRequirements(job) {
  const missing = [];
  for (const [stat, needed] of Object.entries(job.requires)) {
    const have = gameState.stats[stat];
    if (have < needed) missing.push(`${STAT_SHORT[stat]} ${needed} (you have ${have})`);
  }
  return missing;
}

// Only call after checkAction said yes (unemployed). Returns the message.
export function applyForJob() {
  const job = jobData.jobs[0];
  const missing = missingRequirements(job);
  if (missing.length > 0) return `They won't hire you yet. Needs ${missing.join(', ')}.`;

  gameState.job = job.id;
  gameState.shiftsInJob = 0;
  return `You're hired as ${job.title} at ${jobData.company}! $${payFor(job)}/shift.`;
}

// Only call after checkAction said yes (employed). Pays, then checks for a promotion.
export function workShift() {
  const job = currentJob();
  const pay = payFor(job);
  gameState.money += pay;
  gameState.shiftsInJob += 1;
  let message = `You worked a shift. +$${pay}`;

  const next = nextJob();
  if (
    next &&
    gameState.shiftsInJob >= SHIFTS_FOR_PROMOTION &&
    missingRequirements(next).length === 0
  ) {
    gameState.job = next.id;
    gameState.shiftsInJob = 0;
    message += `\nPromoted to ${next.title}! Now $${payFor(next)}/shift.`;
  }
  return message;
}

// One line describing where the player stands on the ladder.
export function jobStatus() {
  const job = currentJob();
  if (!job) {
    const first = jobData.jobs[0];
    return `Unemployed. Apply to start as ${first.title} ($${payFor(first)}/shift).`;
  }

  const next = nextJob();
  if (!next) return `${job.title} ($${payFor(job)}/shift). You're at the top!`;

  const shifts = Math.min(gameState.shiftsInJob, SHIFTS_FOR_PROMOTION);
  const missing = missingRequirements(next);
  const needs = missing.length > 0 ? `needs ${missing.join(', ')}` : 'stats ready';
  return (
    `${job.title} ($${payFor(job)}/shift)\n` +
    `Next: ${next.title}, ${needs} · Shifts ${shifts}/${SHIFTS_FOR_PROMOTION}`
  );
}

// Background music: one looping track at a time, crossfading between areas.
// Which track plays where is set in src/data/music.json; a building can
// override it with its own "music" field in buildings.json.
import Phaser from 'phaser';
import musicData from '../data/music.json';

const VOLUME = 0.5;
const FADE_MS = 800;

let currentKey = null;
let currentSound = null;
let pendingKey = null; // track waiting for the browser to allow audio
let fades = []; // { sound, from, to, elapsed, stopAtEnd }
let tickerStarted = false;

// Call from BootScene.preload() to load every track listed in music.json.
export function loadMusic(scene) {
  for (const [key, path] of Object.entries(musicData.tracks)) {
    scene.load.audio(key, path);
  }
}

// Play the track for an area ("title", "town", "building").
// Pass the building to let its own "music" field win.
export function playAreaMusic(scene, area, building) {
  const key = (building && building.music) || musicData.areas[area];
  playMusic(scene, key);
}

export function playMusic(scene, key) {
  if (!key || key === currentKey) return;
  const game = scene.game;
  const sound = game.sound;

  // Browsers block audio until the first click or key press. Remember the
  // latest track asked for and start it once Phaser unlocks sound.
  if (sound.locked) {
    if (pendingKey === null) {
      sound.once(Phaser.Sound.Events.UNLOCKED, () => {
        const next = pendingKey;
        pendingKey = null;
        playMusic(scene, next);
      });
    }
    pendingKey = key;
    return;
  }

  startTicker(game);

  // Fade out the old track, then stop it
  if (currentSound) fadeTo(currentSound, 0, true);

  // Start the new track silent and fade it in
  currentKey = key;
  currentSound = sound.add(key, { loop: true, volume: 0 });
  currentSound.play();
  fadeTo(currentSound, VOLUME, false);
}

function fadeTo(sound, to, stopAtEnd) {
  fades = fades.filter((f) => f.sound !== sound);
  fades.push({ sound, from: sound.volume, to, elapsed: 0, stopAtEnd });
}

// Fades run on the game's own clock, not a scene's, so they finish even
// when the scene that started them has closed.
function startTicker(game) {
  if (tickerStarted) return;
  tickerStarted = true;

  game.events.on(Phaser.Core.Events.STEP, (time, delta) => {
    for (const f of fades) {
      f.elapsed += delta;
      const t = Math.min(1, f.elapsed / FADE_MS);
      f.sound.setVolume(f.from + (f.to - f.from) * t);
      if (t === 1 && f.stopAtEnd) {
        f.sound.stop();
        f.sound.destroy();
      }
    }
    fades = fades.filter((f) => f.elapsed < FADE_MS);
  });
}

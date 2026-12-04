import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, BACKGROUND_COLOR, GAME_TITLE } from './config.js';
import BootScene from './scenes/BootScene.js';
import TitleScene from './scenes/TitleScene.js';
import TownScene from './scenes/TownScene.js';
import BuildingScene from './scenes/BuildingScene.js';
import InventoryScene from './scenes/InventoryScene.js';
import UIScene from './scenes/UIScene.js';

const config = {
  type: Phaser.AUTO,
  title: GAME_TITLE,
  parent: 'game',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: BACKGROUND_COLOR,
  pixelArt: true,
  input: {
    gamepad: true, // controller support
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 }, // top-down: no gravity
      debug: false,
    },
  },
  scene: [BootScene, TitleScene, TownScene, BuildingScene, InventoryScene, UIScene], // UIScene last so it draws on top
};

export default new Phaser.Game(config);

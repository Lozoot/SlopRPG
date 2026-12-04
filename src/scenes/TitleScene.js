import Phaser from 'phaser';
import { GAME_TITLE } from '../config.js';
import { newGame } from '../systems/GameState.js';
import { playAreaMusic } from '../audio/music.js';
import { createControls } from '../ui/controls.js';

export default class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
  }

  create() {
    const { width, height } = this.scale;

    playAreaMusic(this, 'title');

    this.add
      .text(width / 2, height / 2, GAME_TITLE, {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '72px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height / 2 + 80, 'Press Enter or A to start', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '24px',
        color: '#cccccc',
      })
      .setOrigin(0.5);

    this.controls = createControls(this);
  }

  update() {
    if (this.controls.pressed('start')) {
      newGame();
      this.scene.launch('UIScene'); // HUD bar, stays on top of every scene
      this.scene.start('TownScene');
    }
  }
}

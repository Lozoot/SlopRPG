import Phaser from 'phaser';
import { GAME_TITLE } from '../config.js';

export default class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
  }

  create() {
    const { width, height } = this.scale;

    this.add
      .text(width / 2, height / 2, GAME_TITLE, {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '72px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
      })
      .setOrigin(0.5);
  }
}

import Phaser from 'phaser';
import { GAME_TITLE } from '../config.js';

export default class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
  }

  create() {
    const { width, height } = this.scale;

    this.startMusic();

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
      .text(width / 2, height / 2 + 80, 'Press Enter to start', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '24px',
        color: '#cccccc',
      })
      .setOrigin(0.5);

    this.input.keyboard.once('keydown-ENTER', () => {
      this.scene.start('TownScene');
    });
  }

  // Background music loops for the whole game. Sound belongs to the game,
  // not a scene, so it keeps playing when scenes change.
  startMusic() {
    if (this.sound.get('music')) return; // already playing

    const play = () => this.sound.play('music', { loop: true, volume: 0.5 });

    // Browsers block audio until the player clicks or presses a key.
    // Phaser unlocks sound on that first input, so wait for it if needed.
    if (this.sound.locked) {
      this.sound.once(Phaser.Sound.Events.UNLOCKED, play);
    } else {
      play();
    }
  }
}

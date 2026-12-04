import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    // Load shared assets here, e.g.:
    // this.load.image('player', 'assets/player.png');
  }

  create() {
    this.scene.start('TitleScene');
  }
}

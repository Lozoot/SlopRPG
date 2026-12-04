import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    // Load shared assets here
    this.load.audio('music', 'assets/music.mp3');
  }

  create() {
    this.scene.start('TitleScene');
  }
}

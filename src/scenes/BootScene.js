import Phaser from 'phaser';
import { loadMusic } from '../audio/music.js';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    // Load shared assets here
    loadMusic(this);
  }

  create() {
    this.scene.start('TitleScene');
  }
}

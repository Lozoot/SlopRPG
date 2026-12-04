import Phaser from 'phaser';

export default class BuildingScene extends Phaser.Scene {
  constructor() {
    super('BuildingScene');
  }

  init(data) {
    this.building = data.building;
  }

  create() {
    const { width, height } = this.scale;
    const b = this.building;

    this.cameras.main.setBackgroundColor(b.color);

    this.add
      .text(width / 2, 100, b.name, {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '56px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height / 2, 'Nothing to do here yet.', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '24px',
        color: '#ffffff',
      })
      .setOrigin(0.5);

    // Leave button
    const leave = this.add
      .text(width / 2, height - 90, 'Leave', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '28px',
        color: '#ffffff',
        backgroundColor: '#222222',
        padding: { x: 24, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });
    leave.on('pointerover', () => leave.setBackgroundColor('#444444'));
    leave.on('pointerout', () => leave.setBackgroundColor('#222222'));
    leave.on('pointerdown', () => this.leave());

    this.add
      .text(width / 2, height - 40, 'or press Esc', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '16px',
        color: '#eeeeee',
      })
      .setOrigin(0.5);

    this.input.keyboard.once('keydown-ESC', () => this.leave());
  }

  leave() {
    this.scene.start('TownScene', { exitFrom: this.building.id });
  }
}

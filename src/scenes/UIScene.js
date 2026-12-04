import Phaser from 'phaser';
import { gameState } from '../systems/GameState.js';
import { formatHour } from '../systems/actions.js';

const BAR_HEIGHT = 36;

// The HUD bar across the top. Runs on top of the town and building scenes.
export default class UIScene extends Phaser.Scene {
  constructor() {
    super('UIScene');
  }

  create() {
    const { width } = this.scale;

    this.add.rectangle(0, 0, width, BAR_HEIGHT, 0x000000, 0.65).setOrigin(0);

    this.hudText = this.add
      .text(12, BAR_HEIGHT / 2, '', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '18px',
        color: '#ffffff',
      })
      .setOrigin(0, 0.5);

    this.add
      .text(width - 12, BAR_HEIGHT / 2, '[I / Y] Items', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '18px',
        color: '#ffe066',
      })
      .setOrigin(1, 0.5);
  }

  // Redraw every frame. setText skips the work when nothing changed.
  update() {
    const s = gameState;
    this.hudText.setText(
      `Day ${s.day}  ${formatHour(s.hour)}   |   ` +
        `Energy ${s.energy}/${s.maxEnergy}   |   $${s.money}   |   ` +
        `STR ${s.stats.strength}  INT ${s.stats.intelligence}  ` +
        `CHA ${s.stats.charm}  LUK ${s.stats.luck}`,
    );
  }
}

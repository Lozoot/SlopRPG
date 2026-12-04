import Phaser from 'phaser';
import { doAction, describeCost, describeHours, actionLabel } from '../systems/actions.js';
import { jobStatus } from '../systems/jobs.js';
import Menu from '../ui/Menu.js';
import { createControls } from '../ui/controls.js';
import { playAreaMusic } from '../audio/music.js';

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

    playAreaMusic(this, 'building', b);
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
      .text(width / 2, 150, describeHours(b), {
        fontFamily: 'Arial, sans-serif',
        fontSize: '18px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    // One button per action listed in buildings.json
    const actions = b.actions || [];

    // Buildings with job actions show where you stand on the job ladder
    const hasJobs = actions.some((a) => a.type === 'apply' || a.type === 'work');
    if (hasJobs) {
      this.status = this.add
        .text(width / 2, 195, '', {
          fontFamily: 'Arial, sans-serif',
          fontSize: '18px',
          color: '#ffffff',
          stroke: '#000000',
          strokeThickness: 3,
          align: 'center',
        })
        .setOrigin(0.5);
      this.updateStatus();
    }
    // Many buttons (like the Store) use a smaller, tighter layout
    const compact = actions.length > 3;
    const buttonsTop = hasJobs ? 250 : compact ? 195 : 210;
    const buttonGap = compact ? 48 : 64;
    const buttonFont = compact ? '20px' : '26px';

    // Controls first, so they read input before the menu does each frame
    this.controls = createControls(this);
    this.menu = new Menu(this, this.controls);

    if (actions.length === 0) {
      this.add
        .text(width / 2, height / 2, 'Nothing to do here yet.', {
          fontFamily: 'Arial, sans-serif',
          fontSize: '24px',
          color: '#ffffff',
        })
        .setOrigin(0.5);
    }
    actions.forEach((action, i) => {
      const label = `${actionLabel(action)}  (${describeCost(action)})`;
      this.menu.addButton(width / 2, buttonsTop + i * buttonGap, label, () => {
        const result = doAction(b, action);
        this.showMessage(result.message, result.ok);
        this.updateStatus();
      }, buttonFont);
    });

    // Result of the last action
    this.message = this.add
      .text(width / 2, height - 100, '', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '20px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4,
        align: 'center',
      })
      .setOrigin(0.5);

    this.menu.addButton(width / 2, height - 55, 'Leave', () => this.leave(), '24px');

    this.add
      .text(width / 2, height - 18, 'Arrows + Enter, or click  ·  Esc / B to leave  ·  I / Y for items', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '16px',
        color: '#eeeeee',
      })
      .setOrigin(0.5);

  }

  update() {
    if (this.controls.pressed('back')) {
      this.leave();
    } else if (this.controls.pressed('inventory')) {
      this.scene.launch('InventoryScene', { from: this.scene.key });
    }
  }

  updateStatus() {
    if (this.status) this.status.setText(jobStatus());
  }

  showMessage(text, ok) {
    this.message.setText(text).setColor(ok ? '#b8ffb8' : '#ffb8b8');
  }

  leave() {
    this.scene.start('TownScene', { exitFrom: this.building.id });
  }
}

import Phaser from 'phaser';
import { ownedItems, useItem } from '../systems/inventory.js';
import Menu from '../ui/Menu.js';
import { createControls } from '../ui/controls.js';

const TOP = 36; // below the HUD bar

// Inventory overlay. Opens on top of the town or a building and pauses it.
export default class InventoryScene extends Phaser.Scene {
  constructor() {
    super('InventoryScene');
  }

  init(data) {
    this.from = data.from; // scene to pause and return to
  }

  create() {
    const { width, height } = this.scale;

    this.scene.pause(this.from);

    this.add.rectangle(0, TOP, width, height - TOP, 0x111111, 0.97).setOrigin(0);

    this.add
      .text(width / 2, 80, 'Inventory', {
        fontFamily: 'Arial Black, Arial, sans-serif',
        fontSize: '44px',
        color: '#ffffff',
      })
      .setOrigin(0.5);

    this.controls = createControls(this);
    this.menu = new Menu(this, this.controls);
    this.rows = this.add.group();
    this.drawRows();

    this.message = this.add
      .text(width / 2, height - 80, '', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '20px',
        color: '#ffffff',
        align: 'center',
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height - 30, 'Press I / Y or Esc / B to close', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '16px',
        color: '#cccccc',
      })
      .setOrigin(0.5);

  }

  update() {
    if (this.controls.pressed('back') || this.controls.pressed('inventory')) this.close();
  }

  // One row per owned item: name, count, what it does, and a Use button for consumables.
  drawRows() {
    const { width, height } = this.scale;
    this.rows.clear(true, true);
    this.menu.clear();

    const owned = ownedItems();
    if (owned.length === 0) {
      this.rows.add(
        this.add
          .text(width / 2, height / 2 - 20, "You don't own anything yet.\nBuy things at the Store.", {
            fontFamily: 'Arial, sans-serif',
            fontSize: '22px',
            color: '#dddddd',
            align: 'center',
          })
          .setOrigin(0.5),
      );
      return;
    }

    owned.forEach(({ item, count }, i) => {
      const y = 150 + i * 52;
      const name = item.kind === 'consumable' ? `${item.name} x${count}` : item.name;

      this.rows.add(
        this.add
          .text(150, y, `${name}  ·  ${item.short}`, {
            fontFamily: 'Arial, sans-serif',
            fontSize: '20px',
            color: '#ffffff',
          })
          .setOrigin(0, 0.5),
      );

      if (item.kind === 'consumable') {
        this.menu.addButton(width - 170, y, 'Use', () => {
          const result = useItem(item.id);
          this.message.setText(result.message).setColor(result.ok ? '#b8ffb8' : '#ffb8b8');
          // Redraw next tick, not while this button is still handling its click
          this.time.delayedCall(0, () => this.drawRows());
        }, '18px');
      }
    });
  }

  close() {
    this.scene.resume(this.from);
    this.scene.stop();
  }
}

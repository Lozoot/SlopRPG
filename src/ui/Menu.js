// A list of buttons with one highlighted. Up/down moves the highlight
// (wrapping around), confirm presses it. The mouse still works: hovering
// moves the highlight and clicking presses.
//
//   const menu = new Menu(this, controls);
//   menu.addButton(x, y, 'Train', () => { ... }, '26px');
import { makeButton } from './button.js';

const NORMAL = { background: '#222222', color: '#ffffff' };
const SELECTED = { background: '#ffe066', color: '#000000' };

export default class Menu {
  constructor(scene, controls) {
    this.controls = controls;
    this.items = []; // { button, onClick }
    this.index = 0;

    const update = () => this.update();
    scene.events.on('update', update);
    scene.events.once('shutdown', () => scene.events.off('update', update));
    this.scene = scene;
  }

  addButton(x, y, label, onClick, fontSize) {
    const button = makeButton(this.scene, x, y, label, onClick, fontSize);
    const position = this.items.length;

    // Replace the button's own hover colours with the menu highlight
    button.off('pointerover');
    button.off('pointerout');
    button.on('pointerover', () => this.select(position));

    this.items.push({ button, onClick });
    this.refresh();
    return button;
  }

  select(index) {
    if (this.items.length === 0) return;
    this.index = (index + this.items.length) % this.items.length;
    this.refresh();
  }

  // Removes every button (e.g. to rebuild the list), keeping the highlight
  // position if it still fits.
  clear() {
    for (const { button } of this.items) button.destroy();
    this.items = [];
  }

  refresh() {
    this.items.forEach(({ button }, i) => {
      const style = i === this.index ? SELECTED : NORMAL;
      button.setBackgroundColor(style.background).setColor(style.color);
    });
  }

  update() {
    if (this.items.length === 0) return;
    // The list may have been rebuilt shorter (e.g. last drink used up)
    if (this.index >= this.items.length) this.select(this.items.length - 1);
    if (this.controls.pressed('up')) this.select(this.index - 1);
    if (this.controls.pressed('down')) this.select(this.index + 1);
    if (this.controls.pressed('confirm')) this.items[this.index].onClick();
  }
}

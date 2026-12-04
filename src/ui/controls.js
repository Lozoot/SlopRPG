// Turns keyboard and controller input into game actions, so scenes can ask
// "was confirm just pressed?" instead of checking specific keys or buttons.
//
//   const controls = createControls(this);   // in a scene's create()
//   controls.pressed('confirm')              // true only on the frame it was pressed
//   controls.moveVector()                    // { x, y } for walking, length 0..1
//
// Actions: up, down, confirm, back, interact, inventory, start
//
// Controller buttons use the browser's "standard" layout (Xbox names):
const PAD = { A: 0, B: 1, X: 2, Y: 3, START: 9, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
const STICK_DEADZONE = 0.25; // ignore tiny stick drift when walking
const STICK_MENU = 0.5; // how far to push the stick to move a menu highlight

export function createControls(scene) {
  const keys = scene.input.keyboard.addKeys({
    w: 'W', a: 'A', s: 'S', d: 'D',
    up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT',
    enter: 'ENTER', space: 'SPACE', esc: 'ESC', e: 'E', i: 'I',
  });

  // The first controller that is connected, if any
  function pad() {
    const gamepad = scene.input.gamepad;
    if (!gamepad) return null;
    return gamepad.getAll().find((p) => p && p.connected) || null;
  }

  function button(p, index) {
    return Boolean(p && p.buttons[index] && p.buttons[index].pressed);
  }

  function stick(p) {
    if (!p || p.axes.length < 2) return { x: 0, y: 0 };
    return { x: p.axes[0].getValue(), y: p.axes[1].getValue() };
  }

  // Which actions are held down right now
  function readHeld() {
    const p = pad();
    const s = stick(p);
    return {
      up: keys.up.isDown || keys.w.isDown || button(p, PAD.UP) || s.y < -STICK_MENU,
      down: keys.down.isDown || keys.s.isDown || button(p, PAD.DOWN) || s.y > STICK_MENU,
      confirm: keys.enter.isDown || keys.space.isDown || button(p, PAD.A),
      back: keys.esc.isDown || button(p, PAD.B),
      interact: keys.e.isDown || button(p, PAD.A),
      inventory: keys.i.isDown || button(p, PAD.Y),
      start: keys.enter.isDown || button(p, PAD.A) || button(p, PAD.START),
    };
  }

  let held = {};
  let previous = {};
  // On the first frame after the scene starts or resumes, only record what is
  // held. Otherwise the press that opened this screen would count again here.
  let fresh = true;

  function update() {
    previous = fresh ? readHeld() : held;
    held = readHeld();
    fresh = false;
  }

  // Runs before the scene's own update() each frame
  scene.events.on('update', update);
  scene.events.on('resume', () => (fresh = true));
  scene.events.once('shutdown', () => scene.events.off('update', update));

  return {
    pressed(action) {
      return Boolean(held[action] && !previous[action]);
    },

    // Walking direction from WASD/arrows, D-pad, or the left stick.
    moveVector() {
      const p = pad();
      let x = 0;
      let y = 0;
      if (keys.left.isDown || keys.a.isDown || button(p, PAD.LEFT)) x -= 1;
      if (keys.right.isDown || keys.d.isDown || button(p, PAD.RIGHT)) x += 1;
      if (keys.up.isDown || keys.w.isDown || button(p, PAD.UP)) y -= 1;
      if (keys.down.isDown || keys.s.isDown || button(p, PAD.DOWN)) y += 1;

      const s = stick(p);
      if (x === 0 && y === 0 && Math.hypot(s.x, s.y) > STICK_DEADZONE) {
        x = s.x;
        y = s.y;
      }

      // Same speed in every direction, diagonals included
      const length = Math.hypot(x, y);
      return length > 0 ? { x: x / length, y: y / length } : { x: 0, y: 0 };
    },
  };
}

import Phaser from 'phaser';
import { PLAYER_SPEED } from '../config.js';

const TEXTURE_KEY = 'player-stick';
const WIDTH = 24;
const HEIGHT = 40;

// Draws the stick figure once and saves it as a texture the sprite can use.
function makeStickFigureTexture(scene) {
  if (scene.textures.exists(TEXTURE_KEY)) return;

  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  g.lineStyle(3, 0x111111);

  // Head
  g.fillStyle(0xffffff);
  g.fillCircle(12, 8, 6);
  g.strokeCircle(12, 8, 6);

  // Body, arms, legs
  g.lineBetween(12, 14, 12, 28);
  g.lineBetween(3, 20, 21, 20);
  g.lineBetween(12, 28, 5, 38);
  g.lineBetween(12, 28, 19, 38);

  g.generateTexture(TEXTURE_KEY, WIDTH, HEIGHT);
  g.destroy();
}

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    makeStickFigureTexture(scene);
    super(scene, x, y, TEXTURE_KEY);

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);

    this.keys = scene.input.keyboard.addKeys({
      up: 'W',
      down: 'S',
      left: 'A',
      right: 'D',
      arrowUp: 'UP',
      arrowDown: 'DOWN',
      arrowLeft: 'LEFT',
      arrowRight: 'RIGHT',
    });
  }

  // Call this every frame from the scene's update().
  move() {
    const k = this.keys;
    const direction = new Phaser.Math.Vector2(0, 0);

    if (k.left.isDown || k.arrowLeft.isDown) direction.x -= 1;
    if (k.right.isDown || k.arrowRight.isDown) direction.x += 1;
    if (k.up.isDown || k.arrowUp.isDown) direction.y -= 1;
    if (k.down.isDown || k.arrowDown.isDown) direction.y += 1;

    // normalize() keeps diagonal movement the same speed as straight movement
    direction.normalize().scale(PLAYER_SPEED);
    this.setVelocity(direction.x, direction.y);

    // Face the direction you're walking
    if (direction.x < 0) this.setFlipX(true);
    else if (direction.x > 0) this.setFlipX(false);
  }
}

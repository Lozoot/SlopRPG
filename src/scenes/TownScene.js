import Phaser from 'phaser';
import { MAP_WIDTH, MAP_HEIGHT } from '../config.js';
import buildings from '../data/buildings.json';
import Player from '../entities/Player.js';

const GRASS_COLOR = 0x6ab04c;
const ROAD_COLOR = 0x7f8c8d;
const ROAD_WIDTH = 80;

export default class TownScene extends Phaser.Scene {
  constructor() {
    super('TownScene');
  }

  create() {
    // Ground and roads
    this.add.rectangle(0, 0, MAP_WIDTH, MAP_HEIGHT, GRASS_COLOR).setOrigin(0);
    this.add.rectangle(0, 600, MAP_WIDTH, ROAD_WIDTH, ROAD_COLOR).setOrigin(0);
    this.add.rectangle(920, 0, ROAD_WIDTH, MAP_HEIGHT, ROAD_COLOR).setOrigin(0);

    // Buildings: drawn as labeled rectangles, and solid so the player can't walk through them
    this.walls = this.physics.add.staticGroup();
    for (const b of buildings) {
      const color = Phaser.Display.Color.HexStringToColor(b.color).color;
      const rect = this.add
        .rectangle(b.x, b.y, b.width, b.height, color)
        .setOrigin(0)
        .setStrokeStyle(4, 0x222222);
      this.walls.add(rect);

      this.add
        .text(b.x + b.width / 2, b.y + b.height / 2, b.name, {
          fontFamily: 'Arial, sans-serif',
          fontSize: '28px',
          color: '#ffffff',
          stroke: '#000000',
          strokeThickness: 5,
        })
        .setOrigin(0.5);
    }

    // Player starts on the road below Home
    this.player = new Player(this, 250, 640);
    this.physics.add.collider(this.player, this.walls);

    // Keep the player inside the map, and the camera following them
    this.physics.world.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT);
    this.cameras.main.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT);
    this.cameras.main.startFollow(this.player, true);
  }

  update() {
    this.player.move();
  }
}

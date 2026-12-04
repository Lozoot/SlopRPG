import Phaser from 'phaser';
import { MAP_WIDTH, MAP_HEIGHT } from '../config.js';
import buildings from '../data/buildings.json';
import {
  getBuilding,
  getDoor,
  getExitPoint,
  findBuildingAtDoor,
} from '../systems/buildings.js';
import { isOpen, formatHour } from '../systems/actions.js';
import Player from '../entities/Player.js';
import { createControls } from '../ui/controls.js';
import { playAreaMusic } from '../audio/music.js';

const GRASS_COLOR = 0x6ab04c;
const ROAD_COLOR = 0x7f8c8d;
const ROAD_WIDTH = 80;
const DOOR_COLOR = 0x3b2414;
const START_POSITION = { x: 250, y: 640 }; // on the road below Home

export default class TownScene extends Phaser.Scene {
  constructor() {
    super('TownScene');
  }

  // data.exitFrom is the id of the building the player just left (if any)
  init(data) {
    this.exitFrom = data.exitFrom;
  }

  create() {
    playAreaMusic(this, 'town');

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

      const door = getDoor(b);
      this.add
        .rectangle(door.x, door.y, door.width, door.height, DOOR_COLOR)
        .setOrigin(0);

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

    // Player starts outside the building they just left, or at the start point
    const exitBuilding = this.exitFrom && getBuilding(this.exitFrom);
    const start = exitBuilding ? getExitPoint(exitBuilding) : START_POSITION;
    this.player = new Player(this, start.x, start.y);
    this.physics.add.collider(this.player, this.walls);

    // Keep the player inside the map, and the camera following them
    this.physics.world.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT);
    this.cameras.main.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT);
    this.cameras.main.startFollow(this.player, true);

    // "Press E to enter" prompt, fixed to the bottom of the screen
    const { width, height } = this.scale;
    this.prompt = this.add
      .text(width / 2, height - 40, '', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '22px',
        color: '#ffffff',
        backgroundColor: '#000000aa',
        padding: { x: 16, y: 8 },
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setVisible(false);

    this.controls = createControls(this);
  }

  update() {
    this.player.move(this.controls.moveVector());

    // I / Y opens the inventory on top of the town (and pauses it)
    if (this.controls.pressed('inventory')) {
      this.player.setVelocity(0, 0);
      this.scene.launch('InventoryScene', { from: this.scene.key });
      return;
    }

    const building = findBuildingAtDoor(this.player.x, this.player.y);
    if (building) {
      if (!isOpen(building)) {
        this.prompt
          .setText(`${building.name} is closed (opens ${formatHour(building.open)})`)
          .setVisible(true);
      } else {
        this.prompt.setText(`Press E / A to enter ${building.name}`).setVisible(true);
      }
      if (isOpen(building) && this.controls.pressed('interact')) {
        this.scene.start('BuildingScene', { building });
      }
    } else {
      this.prompt.setVisible(false);
    }
  }
}

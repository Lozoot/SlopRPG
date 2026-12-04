// Door math for buildings. No Phaser code here, just numbers.
import buildings from '../data/buildings.json';

export const DOOR_WIDTH = 40;
export const DOOR_HEIGHT = 12;
// How far the "E to enter" zone reaches out from the door
const ZONE_DEPTH = 50;
// How far from the wall the player stands when leaving a building
const EXIT_DISTANCE = 35;

export function getBuilding(id) {
  return buildings.find((b) => b.id === id);
}

// The door rectangle, drawn on the middle of the building's doorSide wall.
export function getDoor(building) {
  const x = building.x + building.width / 2 - DOOR_WIDTH / 2;
  const y =
    building.doorSide === 'top'
      ? building.y
      : building.y + building.height - DOOR_HEIGHT;
  return { x, y, width: DOOR_WIDTH, height: DOOR_HEIGHT };
}

// The strip just outside the door where the player can press E.
export function getDoorZone(building) {
  const door = getDoor(building);
  const x = door.x - 10;
  const width = DOOR_WIDTH + 20;
  const y =
    building.doorSide === 'top'
      ? building.y - ZONE_DEPTH
      : building.y + building.height;
  return { x, y, width, height: ZONE_DEPTH };
}

// Where the player appears when leaving the building.
export function getExitPoint(building) {
  const x = building.x + building.width / 2;
  const y =
    building.doorSide === 'top'
      ? building.y - EXIT_DISTANCE
      : building.y + building.height + EXIT_DISTANCE;
  return { x, y };
}

// Returns the building whose door zone contains the point, or null.
export function findBuildingAtDoor(px, py) {
  for (const b of buildings) {
    const z = getDoorZone(b);
    if (px >= z.x && px <= z.x + z.width && py >= z.y && py <= z.y + z.height) {
      return b;
    }
  }
  return null;
}

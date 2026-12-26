export type TileType = "floor" | "wall" | "door" | "yard";

export interface TileDefinition {
  type: TileType;
  walkable: boolean;
  color: number;
}

export const TILE_SIZE = 16;
export const MAP_WIDTH = 42;
export const MAP_HEIGHT = 28;

export const TILE_DEFINITIONS: Record<TileType, TileDefinition> = {
  floor: { type: "floor", walkable: true, color: 0x777b70 },
  wall: { type: "wall", walkable: false, color: 0x394454 },
  door: { type: "door", walkable: true, color: 0xb88b50 },
  yard: { type: "yard", walkable: true, color: 0x657c59 }
};

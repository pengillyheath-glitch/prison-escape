import Phaser from "phaser";
import { prisonMap } from "../data/prison-map";
import { MAP_HEIGHT, MAP_WIDTH, TILE_DEFINITIONS, TILE_SIZE, type TileType } from "../types";

export class PrisonScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private moving = false;

  constructor() {
    super("prison");
  }

  create(): void {
    this.drawMap();
    this.createPlayer();
    this.configureCamera();
    this.configureInput();
    this.createHud();
  }

  private drawMap(): void {
    const graphics = this.add.graphics();

    for (let y = 0; y < MAP_HEIGHT; y += 1) {
      for (let x = 0; x < MAP_WIDTH; x += 1) {
        const tile: TileType = prisonMap[y]?.[x] ?? "wall";
        const definition = TILE_DEFINITIONS[tile];

        graphics.fillStyle(definition.color, 1);
        graphics.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        graphics.lineStyle(1, tile === "wall" ? 0x465365 : 0x686c62, 0.7);
        graphics.strokeRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      }
    }
  }

  private createPlayer(): void {
    this.player = this.add.rectangle(
      6 * TILE_SIZE + TILE_SIZE / 2,
      5 * TILE_SIZE + TILE_SIZE / 2,
      11,
      13,
      0xe5bd79
    );
    this.player.setStrokeStyle(2, 0x45362b);
    this.player.setDepth(2);
  }

  private configureCamera(): void {
    this.cameras.main.setBounds(0, 0, MAP_WIDTH * TILE_SIZE, MAP_HEIGHT * TILE_SIZE);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(2);
  }

  private configureInput(): void {
    if (!this.input.keyboard) {
      throw new Error("Keyboard input is unavailable.");
    }

    this.keys = this.input.keyboard.addKeys(
      "W,A,S,D,UP,DOWN,LEFT,RIGHT"
    ) as Record<string, Phaser.Input.Keyboard.Key>;
  }

  private createHud(): void {
    this.add.text(8, 8, "INMATE 001  •  CELL BLOCK", {
      fontFamily: "monospace",
      fontSize: "8px",
      color: "#f3ead6",
      backgroundColor: "#202a35",
      padding: { x: 5, y: 4 }
    }).setScrollFactor(0).setDepth(10);

    this.add.text(8, 25, "PHASE 1 PROTOTYPE", {
      fontFamily: "monospace",
      fontSize: "7px",
      color: "#c8d2dc"
    }).setScrollFactor(0).setDepth(10);
  }

  update(): void {
    if (this.moving) return;

    const dx =
      (this.keys.D.isDown || this.keys.RIGHT.isDown ? 1 : 0) -
      (this.keys.A.isDown || this.keys.LEFT.isDown ? 1 : 0);
    const dy =
      (this.keys.S.isDown || this.keys.DOWN.isDown ? 1 : 0) -
      (this.keys.W.isDown || this.keys.UP.isDown ? 1 : 0);

    // Prevent diagonal movement so each input advances exactly one grid tile.
    if (Math.abs(dx) + Math.abs(dy) !== 1) return;

    const currentX = Math.round((this.player.x - TILE_SIZE / 2) / TILE_SIZE);
    const currentY = Math.round((this.player.y - TILE_SIZE / 2) / TILE_SIZE);
    const nextX = currentX + dx;
    const nextY = currentY + dy;

    if (nextX < 0 || nextY < 0 || nextX >= MAP_WIDTH || nextY >= MAP_HEIGHT) return;

    const nextTile = prisonMap[nextY]?.[nextX] ?? "wall";
    if (!TILE_DEFINITIONS[nextTile].walkable) return;

    this.moving = true;
    this.tweens.add({
      targets: this.player,
      x: nextX * TILE_SIZE + TILE_SIZE / 2,
      y: nextY * TILE_SIZE + TILE_SIZE / 2,
      duration: 105,
      ease: "Linear",
      onComplete: () => {
        this.moving = false;
      }
    });
  }
}

import Phaser from "phaser";
import "./style.css";

const TILE = 16;
const MAP_W = 42;
const MAP_H = 28;

// 0 = floor, 1 = wall, 2 = door, 3 = yard.
const layout = [
  "111111111111111111111111111111111111111111",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100011111100000000000000001111110000000001",
  "100010000100000000000000001000010000000001",
  "100010000100000000000000001000010000000001",
  "100010000100000000000000001000010000000001",
  "100011111100000000000000001111110000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "111111111111110011111111111111110011111111",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "111111111111110011111111111111110011111111",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "100000000000000000000000000000000000000001",
  "111111111111111111111111111111111111111111"
];

class PrisonScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private moving = false;
  private status!: Phaser.GameObjects.Text;

  constructor() { super("prison"); }

  create() {
    const graphics = this.add.graphics();
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const cell = Number(layout[y]?.[x] ?? 1);
        const color = cell === 1 ? 0x394454 : 0x777b70;
        graphics.fillStyle(color, 1);
        graphics.fillRect(x * TILE, y * TILE, TILE, TILE);
        graphics.lineStyle(1, cell === 1 ? 0x465365 : 0x686c62, 0.7);
        graphics.strokeRect(x * TILE, y * TILE, TILE, TILE);
      }
    }

    // Cell-block dividers and doors are deliberately simple placeholders.
    for (const [x, y] of [[14, 10], [15, 10], [16, 10], [30, 10], [31, 10], [32, 10], [14, 17], [15, 17], [16, 17], [30, 17], [31, 17], [32, 17]]) {
      graphics.fillStyle(0xb88b50, 1);
      graphics.fillRect(x * TILE, y * TILE, TILE, TILE);
    }

    this.player = this.add.rectangle(6 * TILE + TILE / 2, 5 * TILE + TILE / 2, 11, 13, 0xe5bd79);
    this.player.setStrokeStyle(2, 0x45362b);
    this.player.setDepth(2);

    this.cameras.main.setBounds(0, 0, MAP_W * TILE, MAP_H * TILE);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(2);

    this.keys = this.input.keyboard!.addKeys("W,A,S,D,UP,DOWN,LEFT,RIGHT") as Record<string, Phaser.Input.Keyboard.Key>;
    this.status = this.add.text(8, 8, "INMATE 001  •  CELL BLOCK", {
      fontFamily: "monospace", fontSize: "8px", color: "#f3ead6",
      backgroundColor: "#202a35", padding: { x: 5, y: 4 }
    }).setScrollFactor(0).setDepth(10);

    this.add.text(8, 25, "PROTOTYPE BUILD", {
      fontFamily: "monospace", fontSize: "7px", color: "#c8d2dc"
    }).setScrollFactor(0).setDepth(10);
  }

  update() {
    if (this.moving) return;
    const dx = (this.keys.D.isDown || this.keys.RIGHT.isDown ? 1 : 0) -
               (this.keys.A.isDown || this.keys.LEFT.isDown ? 1 : 0);
    const dy = (this.keys.S.isDown || this.keys.DOWN.isDown ? 1 : 0) -
               (this.keys.W.isDown || this.keys.UP.isDown ? 1 : 0);
    if (dx === 0 && dy === 0) return;

    // One tile per input, with a short tween for smooth grid movement.
    const nx = Math.round(this.player.x / TILE) + dx;
    const ny = Math.round(this.player.y / TILE) + dy;
    if (nx < 0 || ny < 0 || nx >= MAP_W || ny >= MAP_H) return;
    if (Number(layout[ny]?.[nx] ?? 1) === 1) return;

    this.moving = true;
    this.tweens.add({
      targets: this.player,
      x: nx * TILE + TILE / 2,
      y: ny * TILE + TILE / 2,
      duration: 105,
      ease: "Linear",
      onComplete: () => { this.moving = false; }
    });
  }
}

const root = document.querySelector<HTMLMainElement>("#game-root")!;
root.innerHTML = `
  <header class="game-heading">
    <h1>PRISON ESCAPE — PROTOTYPE</h1>
    <p>Phase 1 · Movement &amp; camera</p>
  </header>
  <div id="game"></div>
  <p class="help">Move: WASD or arrow keys · Grid movement with smooth step animation</p>
`;

new Phaser.Game({
  type: Phaser.CANVAS,
  parent: "game",
  width: 672,
  height: 448,
  backgroundColor: "#171b24",
  pixelArt: true,
  roundPixels: true,
  antialias: false,
  scene: [PrisonScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
});

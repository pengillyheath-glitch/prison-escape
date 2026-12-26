import Phaser from "phaser";
import { PrisonScene } from "./game/PrisonScene";
import "./style.css";

const root = document.querySelector<HTMLElement>("#game-root");
if (!root) throw new Error('Missing required element "#game-root".');

root.innerHTML = `
  <header class="game-heading">
    <div>
      <h1>PRISON ESCAPE — PROTOTYPE</h1>
      <p>Phase 1 · Movement and prison environment foundation</p>
    </div>
  </header>
  <div id="game"></div>
  <p class="help">Move: WASD or arrow keys · One tile per step · Walls block movement</p>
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
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }
});

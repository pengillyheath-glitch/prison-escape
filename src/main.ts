import Phaser from "phaser";
import { PrisonScene } from "./game/PrisonScene";
import "./style.css";

const root = document.querySelector<HTMLMainElement>("#game-root");
if (!root) throw new Error('Missing required element "#game-root".');

root.innerHTML = `
  <header class="game-heading">
    <h1>PRISON ESCAPE — PROTOTYPE</h1>
    <p>Phase 1 · Movement &amp; camera</p>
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

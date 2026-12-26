# Prison Escape — Browser Game Prototype

An original top-down pixel-art prison escape game prototype. This is a spiritual successor in genre and design approach, with original characters, prisons, artwork, and writing.

## Design decisions

- Browser-first, desktop-first
- Phaser 3 + TypeScript + Vite
- Classic top-down camera
- Grid-based movement with smooth step animation
- Pixel-art rendering scaled to fit the browser
- Multiple authored prisons plus player-created prisons (planned)
- Integrated prison editor (planned)

## Phase 1 status

- [x] Phaser game bootstrap
- [x] Placeholder prison map
- [x] WASD / arrow-key movement
- [x] Wall collision
- [x] Follow camera
- [x] Pixel-art rendering and browser scaling
- [x] Separate map data, tile definitions, and scene logic
- [ ] Original character sprites and walk animations
- [ ] Interactable doors and furniture

The current player and environment use placeholder geometric artwork. Replace these with original spritesheets and tilesets as the art direction is finalized.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  data/
    prison-map.ts
  game/
    PrisonScene.ts
  types.ts
  main.ts
  style.css
public/
  assets/   # Original game art and audio will go here
```

## Next milestones

1. Create original pixel-art player sprites and idle/walk animation states.
2. Add interactable doors and furniture.
3. Move the player and world to a reusable map/collision model.
4. Build the integrated editor on top of the same map format used by gameplay.

## Asset and IP policy

Use original or appropriately licensed assets only. Do not copy sprites, maps, audio, character designs, names, logos, or other protected material from existing games.

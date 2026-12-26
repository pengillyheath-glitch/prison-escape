# Prison Escape — Browser Game Prototype

An original top-down pixel-art prison escape game prototype. This project is a spiritual successor in genre and design approach, with original characters, prisons, artwork, and writing.

## Current design decisions

- Browser-first, desktop-first
- Phaser 3 + TypeScript + Vite
- Classic top-down camera
- Grid-based movement with smooth step animation
- Pixel-art rendering scaled to fit the browser
- Multiple authored prisons plus user-created prisons (planned)
- Integrated prison editor (planned)

## Phase 1 prototype

The current starter includes:
- Phaser game bootstrapping
- A small placeholder prison map
- Player movement with WASD or arrow keys
- Wall collision
- Camera follow
- Pixel-perfect canvas scaling

The artwork is placeholder geometry. Replace it with original sprite sheets and tilesets as the art direction is finalized.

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

## Planned architecture

```text
src/
  game/
    scenes/
    entities/
    systems/
    world/
  editor/
    tools/
    panels/
    validation/
  data/
    maps/
    items/
    characters/
  ui/
  main.ts
public/
  assets/
    characters/
    environments/
    furniture/
    items/
    audio/
```

## Initial development milestones

1. Establish movement, camera, tile grid, and collision.
2. Replace placeholder geometry with original pixel-art tiles and player animations.
3. Add interactable doors and furniture.
4. Introduce a reusable map data format.
5. Build the in-game map editor on top of that same map format.

## Asset and IP policy

Use original or appropriately licensed assets only. Do not copy sprites, maps, audio, character designs, names, logos, or other protected material from existing games.

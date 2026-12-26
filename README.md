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
- [x] Character profile and background-based attribute data model
- [x] Preset-based appearance options defined
- [x] One-character-per-save data structure defined
- [ ] Character creation screen and appearance preview
- [ ] Original character sprites and walk animations
- [ ] Persistent save/load implementation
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

## Character creation and save design

- Each save slot contains one character and that character's prison progress.
- Appearance customization uses selectable presets for face, hairstyle, and outfit.
- Character background automatically assigns starting attributes; players do not distribute points manually.
- Initial backgrounds: Athlete, Mechanic, Con Artist, and Everyman.
- Attributes: strength, intelligence, speed, charisma, and stealth (currently represented on a 1–10 scale).
- Character data and save data are separated from the Phaser scene so the creator, gameplay, and future map editor can share the same models.
- The current preset identifiers are data placeholders; original sprite assets and the visual creator are later implementation tasks.

## Next milestones

1. Add original pixel-art player sprites and idle/walk animation states, using the appearance preset identifiers.
2. Build a character creation screen with name, background, face, hairstyle, and outfit selection.
3. Add persistent save/load for one character per save slot.
4. Add interactable doors and furniture.
5. Move the player and world to a reusable map/collision model.
6. Build the integrated editor on top of the same map format used by gameplay.

## Asset and IP policy

Use original or appropriately licensed assets only. Do not copy sprites, maps, audio, character designs, names, logos, or other protected material from existing games.

## Cloudflare Pages hosting

The project is configured for static hosting on Cloudflare Pages. Account authentication has been removed; save persistence will be selected and implemented separately.

### Cloudflare configuration

- Pages project: `prison-escape`
- Build command: `npm run build`
- Build output directory: `dist`
- Wrangler configuration: `wrangler.jsonc`
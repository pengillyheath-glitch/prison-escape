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

## Cloudflare Pages and account saves

The project is configured for Cloudflare Pages with Pages Functions and a D1 database.

### Cloudflare configuration

- Pages project: `prison-escape`
- Build command: `npm run build`
- Build output directory: `dist`
- Wrangler configuration: `wrangler.jsonc`
- D1 binding: `DB`
- Database: `prison-escape-saves`

Apply the schema in `migrations/0001_initial.sql` to the production D1 database before enabling account saves. The initial schema has a unique Google subject per player and one save row per player.

### Required environment values

Set these values in Cloudflare Pages > Settings > Variables and Secrets for both Production and Preview as appropriate:

- `GOOGLE_CLIENT_ID` — Google OAuth Web application client ID, used by the server to validate ID tokens.
- `VITE_GOOGLE_CLIENT_ID` — the same client ID, exposed to the Vite frontend at build time.
- `SESSION_SECRET` — a long, random secret used to sign secure session cookies. Store it as a secret, not a plain text variable.

The Google OAuth web client must list the deployed Pages hostname as an authorized JavaScript origin. Use the exact production URL and any preview origins you intend to test.

### Google sign-in setup

1. Create a Google Cloud project and configure the OAuth consent screen.
2. Create an OAuth Client ID with application type **Web application**.
3. Add the Cloudflare Pages production URL under **Authorized JavaScript origins**.
4. Copy the client ID into both Cloudflare variables above.
5. Generate a long random session secret and add it as `SESSION_SECRET`.
6. Redeploy after setting the variables.

The current sign-in UI keeps the prototype playable when Google sign-in has not yet been configured. Cloud saves remain unavailable until the Google client ID and session secret are configured.

### Account API

- `POST /api/auth/google` — verify a Google ID token and establish a signed, HttpOnly session.
- `GET /api/session` — return the current account and whether it has a save.
- `POST /api/auth/logout` — clear the session cookie.
- `GET /api/save` — load the signed-in player's save.
- `PUT /api/save` — replace the signed-in player's single save.

The API derives the player identity from the verified session, not from a client-supplied player ID.

## Troubleshooting notes — 2026-12-26

- Confirmed Cloudflare Pages build and Functions bundle compile successfully at the current Pages retry deployment.
- The Vite build emitted a non-fatal bundle-size warning because Phaser produces a large JavaScript bundle.
- Cloudflare's retry logs showed "Build environment variables: (none found)" even though Pages Function runtime variables were configured. Build-time Vite variables and Function runtime variables are distinct; the Client ID must be configured in the Pages build environment too, or injected by a secure build configuration.
- Google sign-in cannot be considered tested until a real browser completes Google Identity Services login and the session endpoint responds with an authenticated account.
- Save API must be integrated with character creation and gameplay before cloud saves are actually used by the game.

import { getPlayer } from "../_shared/session.js";

const MAX_SAVE_BYTES = 128 * 1024;

export async function onRequestGet({ request, env }) {
  const player = await getPlayer(request, env);
  if (!player) return Response.json({ error: "Sign in required." }, { status: 401 });

  const row = await env.DB.prepare("SELECT save_json, updated_at FROM saves WHERE player_id = ?")
    .bind(player.id).first();
  if (!row) return Response.json({ save: null, updatedAt: null }, { headers: { "Cache-Control": "no-store" } });

  return Response.json({ save: JSON.parse(row.save_json), updatedAt: row.updated_at }, {
    headers: { "Cache-Control": "no-store" }
  });
}

export async function onRequestPut({ request, env }) {
  const player = await getPlayer(request, env);
  if (!player) return Response.json({ error: "Sign in required." }, { status: 401 });

  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_SAVE_BYTES) {
    return Response.json({ error: "Save file is too large." }, { status: 413 });
  }

  let save;
  try {
    save = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Save data must be valid JSON." }, { status: 400 });
  }

  if (!save || typeof save !== "object" || Array.isArray(save) || !save.character || typeof save.character !== "object" || Array.isArray(save.character)) {
    return Response.json({ error: "Save data must contain one character." }, { status: 400 });
  }

  const character = save.character;
  if (
    typeof character.firstName !== "string" ||
    typeof character.lastName !== "string" ||
    typeof character.background !== "string" ||
    !["athlete", "mechanic", "con-artist", "everyman"].includes(character.background) ||
    !character.appearance || typeof character.appearance !== "object" || Array.isArray(character.appearance) ||
    !character.attributes || typeof character.attributes !== "object" || Array.isArray(character.attributes)
  ) {
    return Response.json({ error: "Character data is incomplete." }, { status: 400 });
  }

  if (character.firstName.length > 40 || character.lastName.length > 40) {
    return Response.json({ error: "Character name is too long." }, { status: 400 });
  }

  const serialized = JSON.stringify(save);
  await env.DB.prepare(
    "INSERT INTO saves (player_id, save_json) VALUES (?, ?) " +
    "ON CONFLICT(player_id) DO UPDATE SET save_json = excluded.save_json, updated_at = datetime('now')"
  ).bind(player.id, serialized).run();

  return Response.json({ saved: true }, { headers: { "Cache-Control": "no-store" } });
}

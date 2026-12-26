import { getPlayer } from "../_shared/session.js";

export async function onRequestGet({ request, env }) {
  const player = await getPlayer(request, env);
  if (!player) return Response.json({ authenticated: false }, { headers: { "Cache-Control": "no-store" } });

  const saved = await env.DB.prepare("SELECT updated_at FROM saves WHERE player_id = ?")
    .bind(player.id).first();

  return Response.json({
    authenticated: true,
    player: { email: player.email, displayName: player.display_name },
    hasSave: Boolean(saved),
    updatedAt: saved?.updated_at ?? null
  }, { headers: { "Cache-Control": "no-store" } });
}

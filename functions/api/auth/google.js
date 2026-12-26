import { createSessionCookie } from "../../_shared/session.js";

export async function onRequestPost({ request, env }) {
  if (!env.DB || !env.GOOGLE_CLIENT_ID || !env.SESSION_SECRET) {
    return Response.json({ error: "Authentication is not configured yet." }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const credential = typeof body?.credential === "string" ? body.credential : "";
  if (!credential || credential.length > 10000) {
    return Response.json({ error: "Missing or invalid Google credential." }, { status: 400 });
  }

  let google;
  try {
    const response = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    );
    if (!response.ok) return Response.json({ error: "Google sign-in could not be verified." }, { status: 401 });
    google = await response.json();
  } catch {
    return Response.json({ error: "Google sign-in verification is temporarily unavailable." }, { status: 503 });
  }

  const issuerValid = google.iss === "https://accounts.google.com" || google.iss === "accounts.google.com";
  const audienceValid = google.aud === env.GOOGLE_CLIENT_ID;
  const notExpired = Number(google.exp) > Math.floor(Date.now() / 1000);
  const verifiedEmail = google.email_verified === true || google.email_verified === "true";
  const email = typeof google.email === "string" ? google.email.slice(0, 254) : "";
  const googleSub = typeof google.sub === "string" ? google.sub.slice(0, 255) : "";
  if (!issuerValid || !audienceValid || !notExpired || !verifiedEmail || !googleSub || !email) {
    return Response.json({ error: "Google credential is invalid or expired." }, { status: 401 });
  }

  const displayName = (google.name || google.given_name || "Player").slice(0, 100);
  await env.DB.prepare(
    "INSERT INTO players (google_sub, email, display_name) VALUES (?, ?, ?) " +
    "ON CONFLICT(google_sub) DO UPDATE SET email = excluded.email, display_name = excluded.display_name"
  ).bind(googleSub, email, displayName).run();

  const player = await env.DB.prepare(
    "SELECT id, email, display_name FROM players WHERE google_sub = ?"
  ).bind(googleSub).first();

  return Response.json(
    { authenticated: true, player: { email: player.email, displayName: player.display_name } },
    { headers: { "Set-Cookie": await createSessionCookie(player.id, env.SESSION_SECRET), "Cache-Control": "no-store" } }
  );
}

const COOKIE_NAME = "pe_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7;

function toBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function sign(value, secret) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
}

export async function createSessionCookie(playerId, secret) {
  const payload = toBase64Url(new TextEncoder().encode(JSON.stringify({
    playerId, expiresAt: Math.floor(Date.now() / 1000) + SESSION_SECONDS
  })));
  const signature = toBase64Url(await sign(payload, secret));
  return `${COOKIE_NAME}=${payload}.${signature}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_SECONDS}`;
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

export async function getPlayer(request, env) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match || !env.SESSION_SECRET) return null;

  const [payload, signature] = match[1].split(".");
  if (!payload || !signature) return null;

  const expected = await sign(payload, env.SESSION_SECRET);
  const supplied = fromBase64Url(signature);
  if (expected.length !== supplied.length) return null;
  let difference = 0;
  for (let i = 0; i < expected.length; i += 1) difference |= expected[i] ^ supplied[i];
  if (difference !== 0) return null;

  try {
    const session = JSON.parse(new TextDecoder().decode(fromBase64Url(payload)));
    if (!Number.isInteger(session.playerId) || !Number.isInteger(session.expiresAt) || session.expiresAt < Math.floor(Date.now() / 1000)) return null;
    return await env.DB.prepare(
      "SELECT id, email, display_name FROM players WHERE id = ?"
    ).bind(session.playerId).first();
  } catch {
    return null;
  }
}

import { clearSessionCookie } from "../../_shared/session.js";

export async function onRequestPost() {
  return Response.json({ authenticated: false }, {
    headers: { "Set-Cookie": clearSessionCookie(), "Cache-Control": "no-store" }
  });
}

import Phaser from "phaser";
import { PrisonScene } from "./game/PrisonScene";
import "./style.css";

type GoogleCredentialResponse = { credential: string };
type GoogleIdentity = {
  accounts: {
    id: {
      initialize(options: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
      }): void;
      renderButton(element: HTMLElement, options: Record<string, unknown>): void;
    };
  };
};

declare global {
  interface Window { google?: GoogleIdentity; }
}

const root = document.querySelector<HTMLElement>("#game-root");
if (!root) throw new Error('Missing required element "#game-root".');

const googleClientId = (import.meta as ImportMeta & {
  env: { VITE_GOOGLE_CLIENT_ID?: string };
}).env.VITE_GOOGLE_CLIENT_ID;

root.innerHTML = `
  <header class="game-heading">
    <div>
      <h1>PRISON ESCAPE — PROTOTYPE</h1>
      <p>Phase 1 · Movement, camera &amp; account-save foundation</p>
    </div>
    <div class="account-panel">
      <div id="account-status" class="account-status">Checking save account…</div>
      <div id="google-signin"></div>
      <button id="signout" class="signout-button" hidden>Sign out</button>
    </div>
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

const status = document.querySelector<HTMLElement>("#account-status")!;
const signInContainer = document.querySelector<HTMLElement>("#google-signin")!;
const signOutButton = document.querySelector<HTMLButtonElement>("#signout")!;

function setSignedIn(displayName: string): void {
  status.textContent = `Save sync ready · ${displayName}`;
  signInContainer.hidden = true;
  signOutButton.hidden = false;
}

async function refreshSession(): Promise<boolean> {
  try {
    const response = await fetch("/api/session", { credentials: "same-origin" });
    const session = await response.json();
    if (session.authenticated) {
      setSignedIn(session.player.displayName || session.player.email);
      return true;
    }
  } catch {
    // The game remains playable while account services are unavailable.
  }
  status.textContent = googleClientId
    ? "Sign in to enable cloud saves"
    : "Cloud saves need Google sign-in setup";
  return false;
}

async function acceptGoogleCredential(response: GoogleCredentialResponse): Promise<void> {
  status.textContent = "Verifying Google account…";
  try {
    const result = await fetch("/api/auth/google", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential: response.credential })
    });
    const data = await result.json();
    if (!result.ok) throw new Error(data.error || "Sign-in failed.");
    setSignedIn(data.player.displayName || data.player.email);
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : "Sign-in failed.";
  }
}

function loadGoogleIdentity(): void {
  if (!googleClientId) {
    status.textContent = "Google Client ID required to enable cloud saves";
    return;
  }

  const script = document.createElement("script");
  script.src = "https://accounts.google.com/gsi/client";
  script.async = true;
  script.defer = true;
  script.onload = () => {
    if (!window.google) {
      status.textContent = "Google sign-in could not be loaded.";
      return;
    }
    window.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: acceptGoogleCredential,
      auto_select: false,
      cancel_on_tap_outside: true
    });
    window.google.accounts.id.renderButton(signInContainer, {
      theme: "filled_black",
      size: "medium",
      shape: "rectangular",
      text: "signin_with"
    });
    void refreshSession();
  };
  script.onerror = () => { status.textContent = "Google sign-in could not be loaded."; };
  document.head.appendChild(script);
}

signOutButton.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
  signOutButton.hidden = true;
  signInContainer.hidden = false;
  status.textContent = "Signed out · Sign in to enable cloud saves";
});

loadGoogleIdentity();

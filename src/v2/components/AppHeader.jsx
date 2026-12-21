import React from "react";
import { getAuthState } from "../lib/authApi.js";

/**
 * AppHeader — the Stillform wordmark, the top chrome on every surface.
 *
 * June 23 2026 (Arlin): the wordmark is the consistent identity + HOME link on
 * every page, and Sign in lives in the header (not buried in Settings). This
 * updates canon §10's "home header is one wordmark and nothing else" per
 * Arlin's direction — restraint kept (the wordmark + a quiet text "Sign in,"
 * no icons; she clarified the wordmark-as-home-link is the consistent identity
 * she has asked for, not an override).
 *
 * Props (all optional, backward-compatible — no props = the original silent
 * wordmark):
 *   onHome   — when provided, the wordmark is a home-link button. Omit on the
 *              home surface itself (identity only; nothing to link to).
 *   onSignIn — when provided, renders a quiet "Sign in" at the right, routing
 *              to where auth lives (currently Settings → Account; a dedicated
 *              login surface is a flagged refinement).
 */
export default function AppHeader({ onHome, onSignIn, onCrisis }) {
  // 2026-12-14 (first native sign-in, Arlin): the label must reflect the real
  // state. Signed in → "Account" (same destination: backup, subscription,
  // sign out). Signed out → "Log in". Before this it said Log in forever.
  const signedIn = (() => { try { return !!getAuthState()?.signedIn; } catch { return false; } })();
  const wordmark = (
    <>
      <span style={{ fontWeight: 300 }}>Still</span>
      <span style={{ fontWeight: 300, fontStyle: "italic", color: "var(--sf-accent)" }}>form</span>
    </>
  );
  const wordmarkStyle = {
    fontFamily: "var(--sf-font-serif)",
    fontSize: "22px",
    lineHeight: 1,
    letterSpacing: 0,
    color: "var(--sf-text-cream)",
  };

  return (
    <header
      className="sf-app-header"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--sf-space-16)",
        padding:
          "calc(var(--sf-space-24) + var(--sf-safe-top)) calc(var(--sf-space-24) + var(--sf-safe-right)) 0 calc(var(--sf-space-24) + var(--sf-safe-left))",
        maxWidth: "640px",
        margin: "0 auto",
      }}
    >
      {typeof onHome === "function" ? (
        <button
          type="button"
          onClick={onHome}
          aria-label="Stillform — home"
          style={{
            ...wordmarkStyle,
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          {wordmark}
        </button>
      ) : (
        <div style={wordmarkStyle} aria-label="Stillform">
          {wordmark}
        </div>
      )}

      {/* J9 (2026-07-14): the crisis door, standing on every surface the header
          touches — quiet, never loud, always ≤2 taps from wherever they are. */}
      <div style={{ display: "flex", alignItems: "center", gap: "var(--sf-space-16)" }}>
        {typeof onCrisis === "function" ? (
          <button
            type="button"
            onClick={onCrisis}
            className="sf-foot-link"
            aria-label="Support and crisis resources"
            style={{
              background: "none", border: "none", padding: "var(--sf-space-4)", cursor: "pointer",
              color: "var(--sf-text-faint)", fontFamily: "var(--sf-font-mono)", fontSize: "9px",
              letterSpacing: "0.16em", textTransform: "uppercase", WebkitTapHighlightColor: "transparent",
            }}
          >
            Support
          </button>
        ) : null}
      {typeof onSignIn === "function" ? (
        <button
          type="button"
          onClick={onSignIn}
          className="sf-foot-link"
          style={{
            background: "none",
            border: "none",
            padding: "var(--sf-space-4)",
            cursor: "pointer",
            color: "var(--sf-text-faint)",
            fontFamily: "var(--sf-font-mono)",
            fontSize: "9px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            position: "relative",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          {signedIn ? "Account" : "Log in"}
        </button>
      ) : null}
      </div>
    </header>
  );
}

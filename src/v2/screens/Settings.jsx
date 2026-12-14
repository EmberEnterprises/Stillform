import React, { useState, useEffect } from "react";
import { getProtectedBlocks, protectBlock, unprotectBlock } from "../lib/protectedBlocks.js";
import { downloadRecord } from "../lib/dataExport.js";
import { getAuthState } from "../lib/authApi.js";
import { getCustomerPortalUrl } from "../lib/subscriptionApi.js";
import { hasPin, setPin as savePin, verifyPin, clearPin } from "../lib/pinLock.js";
import EditorialBlock from "../components/EditorialBlock.jsx";
import CollapsibleSection from "../components/CollapsibleSection.jsx";
import CalendarImport from "../components/CalendarImport.jsx";
import WeatherConsent from "../components/WeatherConsent.jsx";
import Button from "../components/Button.jsx";
import MonoLabel from "../components/MonoLabel.jsx";
import HairlineDivider from "../components/HairlineDivider.jsx";
import { getA11y, setA11y } from "../lib/a11y.js";
import { getPref, setPref } from "../lib/userPrefs.js";

/**
 * Settings — the user's setup surface.
 *
 * REBUILD v1 (scope locked May 30, 2026). This screen exposes ONLY what the
 * live build can actually do, so it never promises a capability the code
 * can't keep:
 *   1. Access      — subscription status + refresh (subscriptionApi, install-id
 *                    based, no auth required).
 *   2. Your data   — read-only summary of what's stored on this device.
 *   3. Clear data  — wipes this device's stored data (confirm-gated). This is a
 *                    LOCAL wipe, NOT server account deletion: storage is
 *                    local-first (plain localStorage), and the server
 *                    account-delete needs an authed user this build doesn't
 *                    have yet. `stillform_install_id` is preserved so a paid
 *                    subscription isn't stranded.
 *   4. Privacy     — privacy policy + contact links.
 *
 * DEFERRED (added when their features rebuild — see SETTINGS_REWRITE_SPEC.md):
 * server account deletion UI, integrations, re-run calibration, FAQ button,
 * theme / tone toggles, biometric lock.
 * (Account sign-in + cloud backup/restore landed June 2 2026 — accounts arc
 * A3; accessibility toggles landed June 2 as the DISPLAY section.)
 *
 * GUARDRAILS (do not soften):
 *   - No section claims a capability that isn't wired. No "your data is
 *     encrypted," no "sync," no "sign in" until those actually land.
 *   - "Clear data" is destructive and irreversible — always confirm-gated,
 *     and the copy states plainly what it removes and what it keeps.
 *   - Framing-law clean: this is a plain setup surface, not a "wellness" or
 *     "regulation" panel. Utilitarian copy.
 *
 * @param {function(): void} onExit — called when the user taps back to home.
 */
export default function Settings({ onExit, onNavigate }) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [hapticPacing, setHapticPacing] = useState(() => { try { return !!getPref("practice.hapticPacing"); } catch { return false; } });
  const [pinSet, setPinSet] = useState(() => hasPin());
  const [pinPanel, setPinPanel] = useState(false);
  const [pinNew, setPinNew] = useState("");
  const [pinCurrent, setPinCurrent] = useState("");
  const [cleared, setCleared] = useState(false);
  const [summary, setSummary] = useState(() => readDeviceSummary());
  const [a11y, setA11yState] = useState(() => getA11y());
  // Item 9 (settings depth): the dials the user owns. Defaults = shipped
  // behavior; every default flagged for Arlin's picks in userPrefs.js.
  const [prefs, setPrefs] = useState(() => ({
    breathing: getPref("practice.defaultBreathing"),
    hapticPacing: getPref("practice.hapticPacing"),
    volume: getPref("concierge.volume"),
    directness: getPref("ai.directness"),
    addressAs: getPref("ai.addressAs"),
    meetingPrompts: getPref("concierge.meetingPrompts"),
    forecasts: getPref("concierge.forecasts"),
    eveningDecompression: getPref("concierge.eveningDecompression"),
    lessonNudges: getPref("concierge.lessonNudges"),
  }));
  // Scan pace: the existing key BodyScan already reads — one source of truth.
  const [scanPace, setScanPace] = useState(() => {
    try { return localStorage.getItem("stillform_scan_pace") || "standard"; } catch { return "standard"; }
  });
  const pickScanPace = (v) => {
    try { localStorage.setItem("stillform_scan_pace", v); setScanPace(v); } catch { /* fail-silent */ }
  };
  const pickPref = (path, key, value) => {
    if (setPref(path, value)) setPrefs((p) => ({ ...p, [key]: value }));
  };

  function toggleA11y(k, onVal) {
    const next = setA11y(k, a11y[k] === onVal ? "default" : onVal);
    setA11yState(next);
  }

  function clearDeviceData() {
    try {
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf("stillform") === 0 && k !== "stillform_install_id") toRemove.push(k);
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
    } catch {
      /* best-effort — a storage exception shouldn't crash the screen */
    }
    setConfirmClear(false);
    setCleared(true);
    setSummary(readDeviceSummary());
  }

  return (
    <>
      <div className="sf-home-aura" aria-hidden="true" />
      <div className="sf-home-grain" aria-hidden="true" />
      <main className="sf-page" style={{ paddingTop: "var(--sf-space-32)", position: "relative", zIndex: 1 }}>
      <button type="button" onClick={onExit} aria-label="Back to home" style={BACK_BTN}>
        ← back
      </button>

      <EditorialBlock
        label="Settings"
        headline="Your setup"
        headlineSize="md"
        body={
          <>
            What's connected, what's stored, and how to clear it. More appears here as the
            features behind it come online.
          </>
        }
        rule
      />

      {/* DISPLAY — accessibility (contrast / text size), app-wide via a11y.js */}
      <CollapsibleSection label="Display">
        <div style={SECTION}>
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>High contrast</span>
            <button
              type="button"
              onClick={() => toggleA11y("contrast", "high")}
              style={a11y.contrast === "high" ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={a11y.contrast === "high"}
              aria-label="Toggle high contrast"
            >
              {a11y.contrast === "high" ? "On" : "Off"}
            </button>
          </div>
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>Larger text</span>
            <button
              type="button"
              onClick={() => toggleA11y("textSize", "large")}
              style={a11y.textSize === "large" ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={a11y.textSize === "large"}
              aria-label="Toggle larger text"
            >
              {a11y.textSize === "large" ? "On" : "Off"}
            </button>
          </div>
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>Reduced motion</span>
            <button
              type="button"
              onClick={() => toggleA11y("motion", "reduced")}
              style={a11y.motion === "reduced" ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={a11y.motion === "reduced"}
              aria-label="Toggle reduced motion"
            >
              {a11y.motion === "reduced" ? "On" : "Off"}
            </button>
          </div>
          {/* A7 (2026-07-14): reading-friendly spacing for dyslexia / brain fog. */}
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>Reading spacing</span>
            <button
              type="button"
              onClick={() => toggleA11y("reading", "spacious")}
              style={a11y.reading === "spacious" ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={a11y.reading === "spacious"}
              aria-label="Toggle reading-friendly spacing"
            >
              {a11y.reading === "spacious" ? "On" : "Off"}
            </button>
          </div>
          {/* W5 (2026-07-09): eyes-free pacing — the breath, felt not watched.
              A distinct tap per phase (in/top-off/out). Default OFF. */}
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>Eyes-free pacing</span>
            <button
              type="button"
              onClick={() => { const v = !hapticPacing; setHapticPacing(v); try { setPref("practice.hapticPacing", v); } catch { /* fine */ } }}
              style={hapticPacing ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={hapticPacing}
              aria-label="Toggle eyes-free vibration pacing for breathing"
            >
              {hapticPacing ? "On" : "Off"}
            </button>
          </div>
          <p style={{ margin: "4px 0 0", fontSize: "12px", color: "var(--sf-text-faint)", fontFamily: "var(--sf-font-serif)", fontStyle: "italic", fontWeight: 300 }}>
            A gentle tap marks each phase of the breath — the session works with your eyes closed. Android phones only.
          </p>
          {/* W8 web tier (2026-07-12): the app lock. Her design: one clasp on
              the whole diary; forgot = erase-and-start-over only. */}
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>App lock (PIN)</span>
            <button
              type="button"
              onClick={() => setPinPanel((v) => !v)}
              style={pinSet ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={pinSet}
              aria-label="Configure the app lock PIN"
            >
              {pinSet ? "On" : "Off"}
            </button>
          </div>
          {pinPanel ? (
            <div style={{ padding: "8px 0 4px" }}>
              {pinSet ? (
                <>
                  <input type="password" inputMode="numeric" value={pinCurrent} onChange={(e) => setPinCurrent(e.target.value)} placeholder="Current PIN" aria-label="Current PIN" style={PIN_INPUT} />
                  <button type="button" className="sf-link-quiet" style={{ marginLeft: 12 }} onClick={async () => { if (await verifyPin(pinCurrent)) { clearPin(); setPinSet(false); setPinPanel(false); setPinCurrent(""); } }}>
                    Remove lock
                  </button>
                </>
              ) : (
                <>
                  <input type="password" inputMode="numeric" value={pinNew} onChange={(e) => setPinNew(e.target.value)} placeholder="New PIN (4+ digits)" aria-label="New PIN" style={PIN_INPUT} />
                  <button type="button" className="sf-link-quiet" style={{ marginLeft: 12 }} onClick={async () => { if (pinNew.length >= 4 && (await savePin(pinNew))) { setPinSet(true); setPinPanel(false); setPinNew(""); } }}>
                    Set lock
                  </button>
                </>
              )}
              <p style={{ margin: "8px 0 0", fontSize: "12px", color: "var(--sf-text-faint)", fontFamily: "var(--sf-font-serif)", fontStyle: "italic", fontWeight: 300 }}>
                The whole practice locks behind it. If it's ever forgotten, the only way through is erasing this device's data — your words are deleted, never exposed. On your phone, your fingerprint will open it instead.
              </p>
            </div>
          ) : null}
        </div>
      </CollapsibleSection>

      {/* THE PRACTICE (item 9) — the user's default breathing pattern.
          Explicit pick beats the beat-driven offer; untouched = design wins. */}
      <CollapsibleSection label="The practice">
        <div style={SECTION}>
          <p style={{ fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontStyle: "italic", fontSize: "13px", lineHeight: 1.6, color: "var(--sf-text-faint)", margin: "0 0 var(--sf-space-12)" }}>
            The breath the practice reaches for first. Until you choose, each part of the day offers its own.
          </p>
          {[
            ["quick-reset", "Quick Reset", "~1 minute — a fast settle"],
            ["box", "Box Breath", "~1 minute — steady, still engaged"],
            ["deep-regulate", "Deep Regulate", "~3 minutes — a full downshift"],
            ["cyclic-sighing", "Cyclic Sighing", "~5 minutes — the deepest lever"],
          ].map(([id, name, desc]) => (
            <div style={ROW} key={id}>
              <span style={{ color: "var(--sf-text-primary)" }}>{name}
                <span style={{ color: "var(--sf-text-faint)", fontSize: "12px", marginLeft: "8px" }}>{desc}</span>
              </span>
              <button
                type="button"
                onClick={() => pickPref("practice.defaultBreathing", "breathing", id)}
                style={prefs.breathing === id ? TOGGLE_ON : TOGGLE_OFF}
                aria-pressed={prefs.breathing === id}
                aria-label={`Default to ${name}`}
              >
                {prefs.breathing === id ? "Default" : "Set"}
              </button>
            </div>
          ))}
          <p style={{ fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontStyle: "italic", fontSize: "13px", lineHeight: 1.6, color: "var(--sf-text-faint)", margin: "var(--sf-space-16) 0 var(--sf-space-12)" }}>
            Body Scan pace — how long each hold runs.
          </p>
          {[["fast", "Fast", "~half-length holds"], ["standard", "Standard", "the full holds"], ["slow", "Slow", "longer, deeper holds"]].map(([id, name, desc]) => (
            <div style={ROW} key={`pace-${id}`}>
              <span style={{ color: "var(--sf-text-primary)" }}>{name}
                <span style={{ color: "var(--sf-text-faint)", fontSize: "12px", marginLeft: "8px" }}>{desc}</span>
              </span>
              <button type="button" onClick={() => pickScanPace(id)}
                style={scanPace === id ? TOGGLE_ON : TOGGLE_OFF}
                aria-pressed={scanPace === id} aria-label={`Scan pace ${name}`}>
                {scanPace === id ? "On" : "Set"}
              </button>
            </div>
          ))}
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>Eyes-free pacing
              <span style={{ color: "var(--sf-text-faint)", fontSize: "12px", marginLeft: "8px" }}>a pulse marks each breath phase — screen optional</span>
            </span>
            <button type="button" onClick={() => pickPref("practice.hapticPacing", "hapticPacing", !prefs.hapticPacing)}
              style={prefs.hapticPacing ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={!!prefs.hapticPacing} aria-label="Toggle eyes-free pacing">
              {prefs.hapticPacing ? "On" : "Off"}
            </button>
          </div>
        </div>
      </CollapsibleSection>

      {/* THE AI (item 9 depth) — delivery dials the user owns. The doctrine
          holds at every setting; these shape delivery, never the rules. */}
      <CollapsibleSection label="The AI">
        <div style={SECTION}>
          <p style={{ fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontStyle: "italic", fontSize: "13px", lineHeight: 1.6, color: "var(--sf-text-faint)", margin: "0 0 var(--sf-space-12)" }}>
            How the Reframe voice lands. Same honesty at every setting — this shapes the delivery, never the rules.
          </p>
          {[["gentle", "Gentle", "more space, softer edges"], ["standard", "Standard", "the shipped voice"], ["direct", "Direct", "fewer cushions, straighter naming"]].map(([id, name, desc]) => (
            <div style={ROW} key={`dir-${id}`}>
              <span style={{ color: "var(--sf-text-primary)" }}>{name}
                <span style={{ color: "var(--sf-text-faint)", fontSize: "12px", marginLeft: "8px" }}>{desc}</span>
              </span>
              <button type="button" onClick={() => pickPref("ai.directness", "directness", id)}
                style={prefs.directness === id ? TOGGLE_ON : TOGGLE_OFF}
                aria-pressed={prefs.directness === id} aria-label={`AI directness ${name}`}>
                {prefs.directness === id ? "On" : "Set"}
              </button>
            </div>
          ))}
          <p style={{ fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontStyle: "italic", fontSize: "13px", lineHeight: 1.6, color: "var(--sf-text-faint)", margin: "var(--sf-space-16) 0 var(--sf-space-8)" }}>
            What should it call you? Optional — used sparingly, only where natural.
          </p>
          <input
            type="text"
            value={prefs.addressAs}
            onChange={(e) => pickPref("ai.addressAs", "addressAs", e.target.value)}
            placeholder="your name, or nothing"
            aria-label="How the AI addresses you"
            maxLength={24}
            style={{
              width: "100%", boxSizing: "border-box", padding: "10px 12px",
              background: "var(--sf-ground-elev)", border: "0.5px solid var(--sf-border-hairline)",
              color: "var(--sf-text-primary)", fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontSize: "15px",
            }}
          />
        </div>
      </CollapsibleSection>

      {/* THE CONCIERGE (item 9) — the master volume the user owns. Two
          options by design: adaptive (shipped) or always-soft. No "loud" —
          adaptation only ever backs off (Arlin's doctrine). */}
      <CollapsibleSection label="The concierge">
        <div style={SECTION}>
          {typeof onNavigate === "function" && (
            <button type="button" className="sf-link-quiet" onClick={() => onNavigate("concierge-setup")} style={{ display: "block", marginBottom: "var(--sf-space-16)" }}>
              How the concierge works, and setting it up →
            </button>
          )}
          <p style={{ fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontStyle: "italic", fontSize: "13px", lineHeight: 1.6, color: "var(--sf-text-faint)", margin: "0 0 var(--sf-space-12)" }}>
            How the app speaks up — the meeting prompts, the pattern forecasts, the evening offers. It always backs off on a heavy day; here you can make soft the rule.
          </p>
          <ProtectedBlocksManager />
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>Reads the day
              <span style={{ color: "var(--sf-text-faint)", fontSize: "12px", marginLeft: "8px" }}>softer when you're low</span>
            </span>
            <button type="button" onClick={() => pickPref("concierge.volume", "volume", "adaptive")}
              style={prefs.volume === "adaptive" ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={prefs.volume === "adaptive"} aria-label="Concierge reads the day">
              {prefs.volume === "adaptive" ? "On" : "Set"}
            </button>
          </div>
          <div style={ROW}>
            <span style={{ color: "var(--sf-text-primary)" }}>Always soft
              <span style={{ color: "var(--sf-text-faint)", fontSize: "12px", marginLeft: "8px" }}>one gentle line, easy to pass</span>
            </span>
            <button type="button" onClick={() => pickPref("concierge.volume", "volume", "soft")}
              style={prefs.volume === "soft" ? TOGGLE_ON : TOGGLE_OFF}
              aria-pressed={prefs.volume === "soft"} aria-label="Concierge always soft">
              {prefs.volume === "soft" ? "On" : "Set"}
            </button>
          </div>
          <p style={{ fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontStyle: "italic", fontSize: "13px", lineHeight: 1.6, color: "var(--sf-text-faint)", margin: "var(--sf-space-16) 0 var(--sf-space-12)" }}>
            Each voice, individually. Off means that voice stays silent — everything else keeps working.
          </p>
          {[
            ["concierge.meetingPrompts", "meetingPrompts", "Meeting prompts", "ahead of flagged events"],
            ["concierge.forecasts", "forecasts", "Pattern forecasts", "when your own pattern is live"],
            ["concierge.eveningDecompression", "eveningDecompression", "Evening set-down", "the day's heaviest moment, at close"],
            ["concierge.lessonNudges", "lessonNudges", "Lesson nudges", "the next rep, when earned"],
          ].map(([path, key, name, desc]) => (
            <div style={ROW} key={key}>
              <span style={{ color: "var(--sf-text-primary)" }}>{name}
                <span style={{ color: "var(--sf-text-faint)", fontSize: "12px", marginLeft: "8px" }}>{desc}</span>
              </span>
              <button type="button" onClick={() => pickPref(path, key, !prefs[key])}
                style={prefs[key] ? TOGGLE_ON : TOGGLE_OFF}
                aria-pressed={!!prefs[key]} aria-label={`Toggle ${name}`}>
                {prefs[key] ? "On" : "Off"}
              </button>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* YOUR DATA — read-only summary + destructive clear (confirm-gated) */}
      {/* W7 (2026-07-09): the crisis door — quiet, standing, one tap from
          Settings which is one tap from home. The screen itself is in the
          bundle, so it works offline once the app has loaded once. */}
      <button
        type="button"
        className="sf-link-quiet"
        onClick={() => onNavigate && onNavigate("crisis-resources")}
        style={{ display: "block", margin: "0 0 var(--sf-space-24)" }}
      >
        In a hard moment — real support, one tap →
      </button>

      <CollapsibleSection label="Your data">
        <div style={SECTION}>
          <p style={ROW}>
            {summary.sessions} session{summary.sessions === 1 ? "" : "s"} logged · {summary.items} item
            {summary.items === 1 ? "" : "s"} stored on this device.
          </p>
          <p style={FAINT}>
            Everything lives on this device. Nothing leaves it except the anonymous check that
            confirms your access.
          </p>
        </div>
        <div style={{ ...SECTION, marginTop: "var(--sf-space-16)" }}>
          <MonoLabel size="xs" tone="faint">CLEAR DATA</MonoLabel>
          {cleared ? (
            <p style={ROW}>Your data on this device has been cleared.</p>
          ) : !confirmClear ? (
            <>
              <p style={FAINT}>
                Removes your sessions, saved reframes, and profiles from this device. This can't be
                undone. Your access stays intact.
              </p>
              <Button variant="ghost" onClick={() => setConfirmClear(true)}>
                Clear all data from this device
              </Button>
            </>
          ) : (
            <>
              <p style={ROW}>Clear everything on this device? This can't be undone.</p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Button variant="ghost" onClick={clearDeviceData}>
                  Yes, clear it
                </Button>
                <Button variant="secondary" onClick={() => setConfirmClear(false)}>
                  Cancel
                </Button>
              </div>
            </>
          )}
        </div>
      </CollapsibleSection>

      {/* CALENDAR — consent-gated .ics import (forward-compatible producer;
          a native pull writes the same store later). First-pass copy = Arlin's. */}
      <CollapsibleSection label="Calendar">
        <div style={SECTION}>
          <CalendarImport />
        </div>
      </CollapsibleSection>

      {/* AMBIENT WEATHER — opt-in producer (geolocation + free API). Off by
          default; feeds the read/brief quietly. Moon side needs no user action.
          First-pass copy = Arlin's. */}
      <CollapsibleSection label="Ambient weather">
        <div style={SECTION}>
          <WeatherConsent />
        </div>
      </CollapsibleSection>

      {/* PRIVACY + CONTACT */}
      <CollapsibleSection label="Privacy & contact">
        <div style={{ ...SECTION, marginBottom: "var(--sf-space-32)" }}>
          <p style={ROW}>
            <a href="/privacy.html" style={LINK}>
              Privacy policy
            </a>
          </p>
          {/* Tier-2 data portability: download the whole on-device record as JSON.
              Your data is yours — this makes that literal. Excludes auth tokens. */}
          <p style={ROW}>
            <button type="button" onClick={() => downloadRecord()} className="sf-link-quiet" style={LINK}>
              Download my record
            </button>
          </p>
          {/* TIER-1 store requirement: Manage / cancel subscription. Links to
              the Lemon Squeezy customer portal; honest unavailable state until
              the URL is configured (getCustomerPortalUrl returns null). */}
          <p style={ROW}>
            {getCustomerPortalUrl() ? (
              <a href={getCustomerPortalUrl()} target="_blank" rel="noopener noreferrer" style={LINK}>
                Manage or cancel subscription
              </a>
            ) : (
              <span style={{ color: "var(--sf-text-faint)" }}>
                Manage or cancel subscription — available once billing is live
              </span>
            )}
          </p>
          {/* TIER-1 store requirement: Terms of Service. CONTENT IS ARLIN'S TO
              PROVIDE (legal — not Claude's to fabricate). Until public/terms.html
              exists, show an honest not-yet state rather than a 404 link. When
              the file lands, flip this span to: <a href="/terms.html" style={LINK}>Terms of Service</a> */}
          <p style={ROW}>
            <a href="/terms.html" style={LINK}>
              Terms of Service
            </a>
          </p>
          <p style={ROW}>
            <a href="mailto:ARAembersllc@proton.me" style={LINK}>
              ARAembersllc@proton.me
            </a>
          </p>
          {/* S6 / #1: in-app account deletion. Only shown when signed in — a
              deletion needs an authed user. Web deletion path (deletion.html)
              covers the store Data Safety requirement for everyone else. */}
          <p style={ROW}>
            {(() => { try { return getAuthState()?.email; } catch { return null; } })() ? (
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("delete-account")}
                className="sf-link-quiet"
                style={{ color: "var(--sf-text-quiet)" }}
              >
                Delete my account
              </button>
            ) : (
              <a href="/deletion.html" style={LINK}>
                How to delete your account
              </a>
            )}
          </p>
        </div>
      </CollapsibleSection>

      </main>
    </>
  );
}

/**
 * Read a defensive, read-only summary of what's stored on this device.
 * Never throws — a malformed value just yields a conservative count.
 */
function readDeviceSummary() {
  let sessions = 0;
  let items = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf("stillform") === 0 && k !== "stillform_install_id") items++;
    }
    const raw =
      localStorage.getItem("stillform_v2_sessions") || localStorage.getItem("stillform_sessions");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) sessions = parsed.length;
      else if (parsed && Array.isArray(parsed.sessions)) sessions = parsed.sessions.length;
    }
  } catch {
    /* best-effort summary */
  }
  return { sessions, items };
}

const BACK_BTN = {
  background: "transparent",
  border: "none",
  color: "var(--sf-text-faint)",
  fontFamily: "var(--sf-font-mono)",
  fontSize: "11px",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  cursor: "pointer",
  padding: "8px 0",
  marginBottom: "var(--sf-space-24)",
  WebkitTapHighlightColor: "transparent",
};


const INPUT = {
  background: "var(--sf-ground-elev)",
  border: "0.5px solid var(--sf-border-emphasis, rgba(255,255,255,0.14))",
  borderRadius: "12px",
  color: "var(--sf-text-primary)",
  fontFamily: "var(--sf-font-sans)",
  fontSize: "16px",
  padding: "12px 14px",
  minHeight: "48px",
  width: "100%",
  maxWidth: "320px",
};

/* P24 — mark blocks as yours. Three common presets, each a daily window. When a
   calendar event collides with an on block, the concierge hands it back moved to
   the next free slot (getProtectedBlockRescue). Opt-in, removable. We never write
   the calendar; we hand. */
const PROTECT_PRESETS = [
  { label: "Lunch", startMin: 12 * 60, endMin: 12 * 60 + 45 },
  { label: "A walk", startMin: 15 * 60, endMin: 15 * 60 + 30 },
  { label: "A quiet hour", startMin: 17 * 60, endMin: 18 * 60 },
];

function ProtectedBlocksManager() {
  const [blocks, setBlocks] = useState(() => { try { return getProtectedBlocks(); } catch { return []; } });
  const refresh = () => { try { setBlocks(getProtectedBlocks()); } catch { /* noop */ } };
  const isOn = (label) => blocks.some((b) => b.label === label);
  const toggle = (preset) => {
    try {
      const existing = blocks.find((b) => b.label === preset.label);
      if (existing) { unprotectBlock(existing.id); }
      else { protectBlock({ label: preset.label, startMin: preset.startMin, endMin: preset.endMin }); }
      refresh();
    } catch { /* fail-silent */ }
  };
  const fmt = (min) => {
    const h = Math.floor(min / 60); const m = min % 60;
    const clock = h === 0 ? "12" : h <= 12 ? String(h) : String(h - 12);
    const ap = h < 12 ? "AM" : "PM";
    return m === 0 ? `${clock} ${ap}` : `${clock}:${String(m).padStart(2, "0")} ${ap}`;
  };
  return (
    <div style={{ marginTop: "var(--sf-space-16)" }}>
      <p style={{ fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontStyle: "italic", fontSize: "13px", color: "var(--sf-text-faint)", margin: "0 0 var(--sf-space-8)" }}>
        Mark a block as yours. When something on your calendar lands on it, the concierge hands it back moved to the next free slot &mdash; it never writes your calendar.
      </p>
      {PROTECT_PRESETS.map((preset) => (
        <div key={preset.label} style={ROW}>
          <span style={{ color: "var(--sf-text-primary)" }}>{preset.label}
            <span style={{ color: "var(--sf-text-faint)", fontSize: "12px", marginLeft: "8px" }}>
              {fmt(preset.startMin)}&ndash;{fmt(preset.endMin)}
            </span>
          </span>
          <button type="button" onClick={() => toggle(preset)}
            style={isOn(preset.label) ? TOGGLE_ON : TOGGLE_OFF}
            aria-pressed={isOn(preset.label)} aria-label={`Protect ${preset.label}`}>
            {isOn(preset.label) ? "Protected" : "Protect"}
          </button>
        </div>
      ))}
    </div>
  );
}

const SECTION = {
  marginTop: "var(--sf-space-32)",
  marginBottom: "var(--sf-space-32)",
};

const PIN_INPUT = {
  background: "transparent", border: "0.5px solid var(--sf-border-hairline)",
  borderRadius: 6, color: "var(--sf-text-primary)", fontSize: 15,
  padding: "8px 10px", width: 160, outline: "none",
};
const ROW = {
  fontSize: "15px",
  lineHeight: 1.5,
  margin: "0 0 12px",
};

const TOGGLE_BASE = {
  minWidth: "64px",
  minHeight: "40px",
  borderRadius: "12px",
  fontFamily: "var(--sf-font-mono)",
  fontSize: "12px",
  letterSpacing: "0.06em",
  cursor: "pointer",
  WebkitTapHighlightColor: "transparent",
};
const TOGGLE_ON = {
  ...TOGGLE_BASE,
  background: "var(--sf-text-primary)",
  color: "var(--sf-ground-deep)",
  border: "0.5px solid var(--sf-text-primary)",
};
const TOGGLE_OFF = {
  ...TOGGLE_BASE,
  background: "transparent",
  color: "var(--sf-text-quiet)",
  border: "0.5px solid var(--sf-border-emphasis)",
};

const FAINT = {
  color: "var(--sf-text-faint)",
  fontSize: "13px",
  lineHeight: 1.5,
  margin: "0 0 16px",
};

const LINK = {
  color: "inherit",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
};

import React from "react";
import EditorialBlock from "../components/EditorialBlock.jsx";
import MonoLabel from "../components/MonoLabel.jsx";
import { getSignalLog } from "../lib/signalLog.js";

/**
 * NamingLedger — the user's own record of naming, shown back (cohesion audit
 * 0a, 2026-07-02: the app's most frequent act had no surface). A quiet ledger:
 * their named states, their words, grouped by day, newest first. Nothing
 * derived, nothing judged — the raw record, theirs. Honest-empty when new.
 */
/** "2026-12-21" (signal-log day key, 1-based month) → "Dec 21", like every other screen. */
function dayLabel(key) {
  const m = String(key).match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!m) return key;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return d.toLocaleDateString(undefined, sameYear ? { month: "short", day: "numeric" } : { month: "short", day: "numeric", year: "numeric" });
}

export default function NamingLedger({ onExit }) {
  let entries = [];
  try { entries = getSignalLog().entries || []; } catch { entries = []; }
  const byDay = new Map();
  [...entries].reverse().forEach((e) => {
    if (!e || !e.dateKey) return;
    if (!byDay.has(e.dateKey)) byDay.set(e.dateKey, []);
    byDay.get(e.dateKey).push(e);
  });

  return (
    <main className="sf-page" style={{ paddingTop: "var(--sf-space-32)" }}>
      <button type="button" onClick={onExit} aria-label="Back to My Progress" className="sf-back">
        ← back
      </button>
      <EditorialBlock
        label="My Progress"
        headline="Your naming, day by day"
        headlineSize="md"
        body="Every state you've named, in your words, exactly as you said it. This is the raw record the rest of the practice is built from — kept on your device, shown to no one."
        rule
      />
      {byDay.size === 0 ? (
        <p style={LINE}>Nothing named yet. The ledger writes itself as you practice.</p>
      ) : (
        <div style={{ marginTop: "var(--sf-space-24)" }}>
          {[...byDay.entries()].map(([day, list]) => (
            <section key={day} style={{ marginBottom: "var(--sf-space-24)" }}>
              <MonoLabel size="xs" tone="faint">{dayLabel(day)}</MonoLabel>
              {list.map((e) => (
                <p key={e.id} style={LINE}>
                  {e.chip ? e.chip : null}
                  {e.body && e.body.length ? `${e.chip ? " · " : ""}${Array.isArray(e.body) ? e.body.join(", ") : e.body}` : null}
                  {e.triggers && e.triggers.length ? ` · ${Array.isArray(e.triggers) ? e.triggers.join(", ") : e.triggers}` : null}
                </p>
              ))}
            </section>
          ))}
        </div>
      )}
    </main>
  );
}

const LINE = {
  fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontSize: "15px",
  lineHeight: 1.7, color: "var(--sf-text-secondary)", margin: "var(--sf-space-8) 0 0",
};

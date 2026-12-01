import React, { useState } from "react";
import { getSessionCount, getDistinctPracticeDays, getRecentSessions } from "../lib/sessions.js";
import EditorialBlock from "../components/EditorialBlock.jsx";
import MonoLabel from "../components/MonoLabel.jsx";
import GrowthArbor from "../components/GrowthArbor.jsx";
import { getBiasProfile, patternConfidence } from "../lib/biasProfile.js";
import MediationQueue from "../components/MediationQueue.jsx";
import { getPendingProposals } from "../lib/mediationApi.js";
import { getNamingGrowth } from "../lib/namingGrowth.js";
import DiscoveryFindingCard from "../components/DiscoveryFindingCard.jsx";
import { getPendingCandidate } from "../lib/vulnerabilities.js";
import { getPendingCandidate as getPendingMove } from "../lib/protectiveMoves.js";
import { getPendingCandidate as getPendingStrength } from "../lib/strengths.js";
import { getPendingCandidate as getPendingValue } from "../lib/values.js";
import { getObserverSeatCount } from "../lib/observerSeat.js";
import { getShiftLine } from "../lib/shiftLog.js";
import { getOtherReadEffect } from "../lib/beliefRating.js";
import { getTriggerProfile, getTriggerDecay } from "../lib/triggerProfile.js";
import { getSeasonReview } from "../lib/seasonReview.js";
import { getProgressStatus, markSectionSeen } from "../lib/progressStatus.js";

/**
 * MyProgress — the record, folded (Arlin 2026-11-28: "at first glance it's
 * overwhelming"; "lets do it" 2026-12-01).
 *
 * Before: 26 rows in five open sections, every description visible.
 * Now: three status tiles, then eight CLOSED rows, each one line with a
 * signal dot on the left and a short hint on the right where one is earned.
 * Tap a row and it opens in place; everything inside is the same entries,
 * same copy, same routes as before. Nothing was removed.
 *
 * Signal dots (lib/progressStatus.js): solid gold = live now · gold ring =
 * waiting on you · grey = new since you last opened it · empty = quiet.
 * All derived from stores the app already keeps; honest absence otherwise.
 *
 * Routing unchanged: AppV2 passes onExit (home) and onNavigate(id).
 *
 * @param {function(): void} onExit
 * @param {function(string): void} onNavigate
 */
export default function MyProgress({ onExit, onNavigate }) {
  const handleNavigate = (target) => {
    if (typeof onNavigate === "function") onNavigate(target);
  };
  const pendingVuln = getPendingCandidate();
  const pendingMove = getPendingMove();
  const pendingStrength = getPendingStrength();
  const pendingValue = getPendingValue();
  const observerSeatCount = getObserverSeatCount();

  const status = (() => { try { return getProgressStatus(); } catch { return null; } })();

  const [open, setOpen] = useState({});
  const toggle = (id) => {
    setOpen((o) => {
      const next = { ...o, [id]: !o[id] };
      if (next[id]) { try { markSectionSeen(id); } catch { /* fail-silent */ } }
      return next;
    });
  };

  // J8 (2026-07-14): greet before asking — one true line from their own record.
  const greeting = (() => {
    try {
      const total = getSessionCount();
      if (!total) return "Nothing here yet — this fills as you practice. No rush.";
      const thisWeek = getRecentSessions(50).filter((x) => x?.ts && (Date.now() - x.ts) / 86400000 <= 7).length;
      const mornings = getRecentSessions(50).filter((x) => x?.ts && new Date(x.ts).getHours() < 12 && (Date.now() - x.ts) / 86400000 <= 7).length;
      if (thisWeek >= 2 && mornings >= 2 && mornings >= thisWeek - 1) {
        return `This week: ${thisWeek} reps, mostly mornings. The record's holding the shape.`;
      }
      if (thisWeek >= 1) return `This week: ${thisWeek} ${thisWeek === 1 ? "rep" : "reps"} on the record.`;
      const days = getDistinctPracticeDays();
      return `${total} on the record across ${days} ${days === 1 ? "day" : "days"}. Pick up wherever.`;
    } catch {
      return null;
    }
  })();

  const tiles = status?.tiles || { lastLanding: null, month: null, open: 0 };

  return (
    <main className="sf-page" style={{ paddingTop: "var(--sf-space-32)" }}>
      <div className="sf-home-aura" aria-hidden="true" />
      <div className="sf-home-grain" aria-hidden="true" />
      <button
        type="button"
        onClick={onExit}
        aria-label="Back to home"
        style={{
          background: "transparent", border: "none", color: "var(--sf-text-faint)",
          fontFamily: "var(--sf-font-mono)", fontSize: "11px", letterSpacing: "0.14em",
          textTransform: "uppercase", cursor: "pointer", padding: "8px 0",
          marginBottom: "var(--sf-space-24)", WebkitTapHighlightColor: "transparent",
        }}
      >
        ← back
      </button>

      <EditorialBlock
        label="Your state"
        headline="Where you stand, at a glance."
        headlineSize="md"
        body={greeting ? <>{greeting}</> : null}
        rule
      />

      {/* Status tiles — the state of things before any row. */}
      <div className="sf-state-tiles" role="list" aria-label="Status">
        <StatusTile label="Last landing" value={tiles.lastLanding || "—"} empty={!tiles.lastLanding} />
        <StatusTile label="This month" value={tiles.month ? `${tiles.month.softer} of ${tiles.month.total}` : "—"} sub={tiles.month ? "softer" : null} empty={!tiles.month} />
        <StatusTile label="Open" value={String(tiles.open)} empty={!tiles.open} />
      </div>

      {/* Keystone Step 2: the discovery confirm surface. Self-gating. */}
      <DiscoveryFindingCard />

      {/* D4: growth surfaces carry the specimen. */}
      <div style={{ margin: "var(--sf-space-16) 0 var(--sf-space-8)" }}>
        <GrowthArbor />
      </div>

      <div className="sf-state-list">

        {/* ── Watching ───────────────────────────────────────────────── */}
        <StateRow
          id="watching"
          title="Watching"
          signal={status?.watching?.signal || "quiet"}
          hint={status?.watching?.hint}
          open={!!open.watching}
          onToggle={toggle}
        >
          {status?.watching?.live?.length ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--sf-space-8)", marginBottom: "var(--sf-space-12)" }}>
              {status.watching.live.map((w) => (
                <div key={w.chipId} style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "var(--sf-space-12)" }}>
                  <span style={{ fontFamily: "var(--sf-font-serif)", fontSize: "17px", color: "var(--sf-text-cream)" }}>{w.label}</span>
                  <MonoLabel size="xs" tone="faint">{w.encounterCount} {w.encounterCount === 1 ? "catch" : "catches"}</MonoLabel>
                </div>
              ))}
            </div>
          ) : (
            <p className="sf-sec-lead">Nothing on watch yet. Patterns you confirm in Bias Profile show up here while they're live.</p>
          )}
          {(() => {
            let retiredCount = 0;
            try {
              retiredCount = getBiasProfile().watchList.filter(
                (e) => patternConfidence({ encounterCount: e.encounterCount, lastSeen: e.lastSeen }).tier === "retired"
              ).length;
            } catch { retiredCount = 0; }
            if (retiredCount < 1) return null;
            return (
              <div style={{ fontFamily: "var(--sf-font-serif)", fontStyle: "italic", fontSize: "15px", lineHeight: 1.5, color: "var(--sf-text-secondary)", marginBottom: "var(--sf-space-16)" }}>
                {retiredCount === 1 ? "1 pattern has gone quiet since you started watching it." : `${retiredCount} patterns have gone quiet since you started watching them.`}
              </div>
            );
          })()}
          {(() => {
            let quietTriggers = [];
            try { quietTriggers = getTriggerProfile().triggers.filter((t) => getTriggerDecay(t).tier === "retired"); } catch { quietTriggers = []; }
            if (quietTriggers.length < 1) return null;
            return (
              <div style={{ fontFamily: "var(--sf-font-serif)", fontStyle: "italic", fontSize: "15px", lineHeight: 1.5, color: "var(--sf-text-secondary)", marginBottom: "var(--sf-space-16)" }}>
                {quietTriggers.length === 1 ? `A trigger you named — “${quietTriggers[0].label}” — has gone quiet.` : `${quietTriggers.length} triggers you named have gone quiet.`}
              </div>
            );
          })()}
          <ProgressEntry mark="03" title="Bias Profile" description="Recurring shapes your thinking takes — the patterns you've put on a watch list for the Reframe AI to notice and help loosen over time." onTap={() => handleNavigate("bias-profile")} />
          <ProgressEntry mark="02" title="Trigger Profile" description="External situations you've named as consistently hitting hard — performance reviews, hard conversations, certain people." onTap={() => handleNavigate("trigger-profile")} />
          <ProgressEntry mark="04" title="Where your triggers concentrate" description="The layer above your triggers — where the load pools across everything you've named, and which ones actually carry the weight." onTap={() => handleNavigate("trigger-meta")} />
        </StateRow>

        {/* ── What shifted ───────────────────────────────────────────── */}
        <StateRow
          id="shifted"
          title="What shifted"
          signal={status?.shifted?.signal || "quiet"}
          hint={status?.shifted?.hint}
          bar={status?.shifted?.ratio}
          open={!!open.shifted}
          onToggle={toggle}
        >
          {(() => { let l = null; try { l = getShiftLine(); } catch { l = null; } return l ? (
            <p style={{ margin: "0 0 var(--sf-space-16)", fontFamily: "var(--sf-font-serif)", fontWeight: 300, fontSize: "15px", lineHeight: 1.55, color: "var(--sf-text-quiet)" }} aria-label="Where you land after sessions">{l}</p>
          ) : <p className="sf-sec-lead">After three sessions with a landing tapped at Close, one line appears here about where you land.</p>; })()}
          {(() => {
            let eff = null;
            try { eff = getOtherReadEffect(); } catch { eff = null; }
            if (!eff) return null;
            const pts = (v) => `${v > 0 ? "+" : ""}${v} pt${Math.abs(v) === 1 ? "" : "s"}`;
            return (
              <div style={{ margin: "0 0 var(--sf-space-16)" }}>
                <MonoLabel size="xs" tone="faint">
                  Other read &middot; belief changed {pts(eff.withOtherRead.avgDelta)} on average where you took it, {pts(eff.withoutOtherRead.avgDelta)} where you didn&rsquo;t. What you&rsquo;ve noticed, not proof.
                </MonoLabel>
              </div>
            );
          })()}
          <ProgressEntry mark="19" title="Practice Evidence" description="Short exercises on the functions the practice trains — measured over time, against your own past, as honest evidence it's working." onTap={() => handleNavigate("practice-evidence")} />
          <ProgressEntry mark="13" title="Growth mirror" description="The four capacities Stillform trains — Sense, Settle, Seeing yourself, Seeing others — reflected back as you do the work." onTap={() => handleNavigate("capacities-mirror")} />
          <ProgressEntry mark="15" title="What Didn't Come True" description="What you were sure would go wrong that didn't — the disconfirmations your mind otherwise forgets to count." onTap={() => handleNavigate("prediction-mirror")} />
          <ProgressEntry mark="18" title="Your Arc" description="The through-line of your practice — your own named moments, in order, with the patterns that recur and the predictions that didn't come true." onTap={() => handleNavigate("narrative-arc")} />
        </StateRow>

        {/* ── Unresolved ─────────────────────────────────────────────── */}
        <StateRow
          id="unresolved"
          title="Unresolved"
          signal={status?.unresolved?.signal || "quiet"}
          hint={status?.unresolved?.hint}
          open={!!open.unresolved}
          onToggle={toggle}
        >
          {status?.unresolved?.count ? null : <p className="sf-sec-lead">Nothing waiting on you.</p>}
          <ProgressEntry mark="16" title="What You Bet On" description={status?.unresolved?.bets ? `${status.unresolved.bets} ${status.unresolved.bets === 1 ? "bet" : "bets"} still open — what you were sure of, waiting for what actually happened.` : "What you were sure of, next to what actually happened. The gap is the data."} onTap={() => handleNavigate("what-you-bet-on")} />
          <ProgressEntry mark="17" title="Thought Record" description="Take one thought, rate how much you believe it, look at the evidence, then re-rate. The drop is the work." onTap={() => handleNavigate("thought-record")} />
          {getPendingProposals().length > 0 ? (
            <section style={{ marginTop: "var(--sf-space-16)" }} aria-label="Proposed updates">
              <MediationQueue inline />
            </section>
          ) : null}
        </StateRow>

        {/* ── Your naming ────────────────────────────────────────────── */}
        <StateRow
          id="naming"
          title="Your naming"
          signal={status?.naming?.signal || "quiet"}
          hint={status?.naming?.hint}
          strip={status?.naming?.days}
          open={!!open.naming}
          onToggle={toggle}
        >
          {(() => {
            let g;
            try { g = getNamingGrowth(); } catch { g = null; }
            if (!g || !g.ready) return null;
            return (
              <div style={{ marginBottom: "var(--sf-space-16)" }}>
                {g.hasGrowth && g.earlyExample && g.recentExample ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--sf-space-12)", marginBottom: "var(--sf-space-12)" }}>
                    <div>
                      <MonoLabel size="xs" tone="faint">EARLY ON</MonoLabel>
                      <p style={{ margin: "var(--sf-space-4) 0 0", fontFamily: "var(--sf-font-serif)", fontSize: "20px", lineHeight: 1.3, color: "var(--sf-text-faint)", fontStyle: "italic" }}>&ldquo;{g.earlyExample}&rdquo;</p>
                    </div>
                    <div>
                      <MonoLabel size="xs" tone="faint">LATELY</MonoLabel>
                      <p style={{ margin: "var(--sf-space-4) 0 0", fontFamily: "var(--sf-font-serif)", fontSize: "20px", lineHeight: 1.3, color: "var(--sf-text-cream)" }}>&ldquo;{g.recentExample}&rdquo;</p>
                    </div>
                  </div>
                ) : null}
                <p style={{ margin: 0, fontFamily: "var(--sf-font-sans)", fontSize: "14px", lineHeight: "var(--sf-leading-body)", color: "var(--sf-text-quiet)", fontWeight: 300 }}>{g.headline}</p>
              </div>
            );
          })()}
          <ProgressEntry title="Your naming, day by day" description="Every state you've named, in your words — the raw record the practice is built from." glyph="◱" onTap={() => handleNavigate("naming-ledger")} />
        </StateRow>

        {/* ── Prepare & review ───────────────────────────────────────── */}
        <StateRow id="prepare" title="Prepare & review" signal="quiet" open={!!open.prepare} onToggle={toggle}>
          <ProgressEntry title="Prep for something coming up" description="A meeting, a call, a room you're about to walk into. A brief to carry in — what to hold, what to watch, how to land after." glyph="↗" onTap={() => handleNavigate("pre-event-brief")} />
          {getSeasonReview() !== null && (
            <ProgressEntry title="Read the season" description="A look back over the last three months — what you did, what moved, what's gone quiet. Written from your own record." glyph="◑" onTap={() => handleNavigate("season-review")} />
          )}
          <ProgressEntry title="Break down something that just happened" description="A meeting, a call, a moment — while it's fresh. What worked, what didn't, what to keep for next time." glyph="↺" onTap={() => handleNavigate("post-event")} />
          <ProgressEntry title="Re-read a memory" description="A moment you carry in a one-sided telling. Open it, see the wider frame, and put back a version that costs less to hold. ~5 minutes, written." glyph="⟲" onTap={() => handleNavigate("re-read")} />
          <ProgressEntry title="Who you're becoming" description="Name the qualities you're moving toward. The record answers with real moments where you already acted with them." glyph="◈" onTap={() => handleNavigate("becoming")} />
        </StateRow>

        {/* ── Who you are ────────────────────────────────────────────── */}
        <StateRow
          id="who"
          title="Who you are"
          signal={status?.whoYouAre?.signal || "quiet"}
          hint={status?.whoYouAre?.hint}
          open={!!open.who}
          onToggle={toggle}
        >
          <ProgressEntry mark="01" title="Context Profile" description="Ambient conditions you've noticed correlate with how you feel — weather, hydration, the kind of conversation you just left." onTap={() => handleNavigate("context-profile")} />
          <ProgressEntry mark="05" title="Your Vulnerabilities" description={pendingVuln ? "Reframe noticed something — a charged part of you, with both its edges, waiting for you to look at." : "The charged parts of how you're built — each shown with both its edges: where it tips you, and where it serves you. Named by you, or surfaced by Reframe from your own words for you to confirm."} onTap={() => handleNavigate("vulnerabilities")} />
          <ProgressEntry mark="06" title="Your protective moves" description={pendingMove ? "Reframe noticed something — a move you make under pressure, with both its edges, waiting for you to look at." : "The moves you make under pressure — each shown with both its edges: where it protected you, and where it costs you now. Named by you, or surfaced by Reframe from your own words for you to confirm."} onTap={() => handleNavigate("protective-moves")} />
          <ProgressEntry mark="09" title="What's strong in you" description={pendingStrength ? "Reframe noticed a strength of yours — where it shows, and a way to lean on it — waiting for you to confirm." : "The bright pole — what you're genuinely good at, where it already shows, and one way to lean on it on purpose. Named by you, or surfaced by Reframe from your own words."} onTap={() => handleNavigate("strengths")} />
          <ProgressEntry mark="10" title="What you're moving toward" description={pendingValue ? "Reframe heard a direction in your words — what it looks like, and a step — waiting for you to confirm." : "The compass — a direction you choose to move toward, what living it looks like, and one step. Named by you, or surfaced by Reframe from your own words. The choosing stays yours."} onTap={() => handleNavigate("values")} />
          <ProgressEntry mark="14" title="Where You Lean" description="Where you take risk and where you hold back, across the parts of a life — a value-neutral picture of your shape, nothing to fix." onTap={() => handleNavigate("risk-profile")} />
        </StateRow>

        {/* ── How you process ────────────────────────────────────────── */}
        <StateRow id="process" title="How you process" signal="quiet" open={!!open.process} onToggle={toggle}>
          <ProgressEntry mark="07" title="Your window" description="The zone where you can think clearly — and which way you tip when you're pushed past it (too revved, or too shut-down), with the correction that matches. Plus your earliest signal: where you catch it first." onTap={() => handleNavigate("window")} />
          <ProgressEntry mark="08" title="Body, or the story?" description="When a feeling lands hard, a body running low — depleted, no sleep, in pain, a hormonal shift — colors the read. Check the body before you trust the story; see the moments it had a hand in." onTap={() => handleNavigate("body-vs-story")} />
          <ProgressEntry mark="11" title="Reframing, or holding it in?" description="Two ways to handle a hard feeling — reframe it, or hold it in and carry it. See which way you lean, and turn the holding into the cue to reframe." onTap={() => handleNavigate("reframe-vs-hold")} />
          <ProgressEntry mark="12" title="The observer seat" description={observerSeatCount > 0 ? `Taken ${observerSeatCount} ${observerSeatCount === 1 ? "time" : "times"}. Step out of a thought and watch it instead of being run by it — the words don't change, your distance from them does.` : "Step out of a thought and watch it instead of being run by it. The words don't change — your distance from them does, and that gap is where the choice lives."} onTap={() => handleNavigate("observer-seat")} />
        </StateRow>

        {/* ── About the practice ─────────────────────────────────────── */}
        <StateRow id="about" title="About the practice" signal="quiet" open={!!open.about} onToggle={toggle}>
          <ProgressEntry mark="20" title="How this works" description="The model you're working inside — why naming sharpens you, why the reps compound, and why working a live trigger rewrites it instead of papering over it. The map you stand on." onTap={() => handleNavigate("the-model")} />
        </StateRow>
      </div>

      <div className="sf-state-key" aria-label="What the dots mean">
        <span><i className="sf-state-dot sf-state-dot--live" aria-hidden="true" />live now</span>
        <span><i className="sf-state-dot sf-state-dot--waiting" aria-hidden="true" />waiting on you</span>
        <span><i className="sf-state-dot sf-state-dot--new" aria-hidden="true" />new since you looked</span>
        <span><i className="sf-state-dot sf-state-dot--quiet" aria-hidden="true" />quiet</span>
      </div>
    </main>
  );
}

function StatusTile({ label, value, sub, empty }) {
  return (
    <div className="sf-state-tile" role="listitem" aria-label={`${label}: ${value}${sub ? ` ${sub}` : ""}`}>
      <span className="sf-state-tile-lbl">{label}</span>
      <span className="sf-state-tile-val" style={empty ? { color: "var(--sf-text-faint)" } : undefined}>{value}</span>
      {sub ? <span className="sf-state-tile-sub">{sub}</span> : null}
    </div>
  );
}

/**
 * StateRow — one closed line that opens in place. Signal dot on the left,
 * optional hint / bar / strip on the right, chevron. Children render only
 * when open, so nothing inside runs until the person asks for it.
 */
function StateRow({ id, title, signal = "quiet", hint, bar, strip, open, onToggle, children }) {
  const signalWord = { live: "live now", waiting: "waiting on you", new: "new since you looked", quiet: "quiet" }[signal] || "quiet";
  return (
    <div className={`sf-state-row${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="sf-state-row-btn"
        aria-expanded={open}
        aria-controls={`sf-state-${id}`}
        aria-label={`${title}, ${signalWord}${hint ? `, ${hint}` : ""}`}
        onClick={() => onToggle(id)}
      >
        <i className={`sf-state-dot sf-state-dot--${signal}`} aria-hidden="true" />
        <span className="sf-state-row-title">{title}</span>
        <span className="sf-state-row-right" aria-hidden="true">
          {typeof bar === "number" ? (
            <span className="sf-state-bar"><span className="sf-state-bar-fill" style={{ width: `${Math.round(Math.max(0, Math.min(1, bar)) * 100)}%` }} /></span>
          ) : null}
          {Array.isArray(strip) ? (
            <span className="sf-state-strip">
              {strip.map((d, i) => <span key={i} className={`sf-state-strip-day${d ? " is-on" : ""}${i === strip.length - 1 ? " is-today" : ""}`} />)}
            </span>
          ) : null}
          {hint && typeof bar !== "number" ? <span className="sf-state-hint">{hint}</span> : null}
          <span className="sf-state-chev">{open ? "▾" : "›"}</span>
        </span>
      </button>
      {open ? (
        <div id={`sf-state-${id}`} className="sf-state-row-body">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/**
 * ProgressEntry — single tappable row (unchanged). Serif title + sans body +
 * a brass anchor (mark = index numeral, glyph = an action) + brass arrow.
 */
function ProgressEntry({ title, description, onTap, mark, glyph }) {
  return (
    <button type="button" onClick={onTap} aria-label={title} className="sf-sec-row">
      {glyph ? (
        <span className="sf-sec-glyph" aria-hidden="true">{glyph}</span>
      ) : mark ? (
        <span className="sf-sec-mark" aria-hidden="true">{mark}</span>
      ) : null}
      <span className="sf-sec-row-main">
        <span className="sf-sec-row-top">
          <span className="sf-sec-name">{title}</span>
        </span>
        {description ? <span className="sf-sec-sub">{description}</span> : null}
      </span>
      <span aria-hidden="true" className="sf-sec-arrow">→</span>
    </button>
  );
}

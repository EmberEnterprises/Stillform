/**
 * progressStatus.js — the indicators for the collapsed My Progress
 * (Arlin: "lets do it", 2026-12-01; mockup 2026-11-28).
 *
 * One pure read per row. Nothing here writes, nothing here calls the network,
 * and every function returns a plain object the screen can render without
 * further logic. Every number comes from a store the app already keeps:
 *   sessions, shiftLog, biasProfile (watch list), predictionLog,
 *   vulnerabilities / protectiveMoves / strengths / values pending candidates,
 *   mediation proposals.
 *
 * Signal vocabulary (the dot on the left of each row):
 *   "live"    solid gold   — something is happening now
 *   "waiting" gold ring    — the person's move
 *   "new"     grey         — new data since they last looked
 *   "quiet"   empty        — nothing to flag
 *
 * "Since they last looked" is tracked per section in localStorage under
 * PROGRESS_SEEN_KEY: { [sectionId]: tsMs }. markSectionSeen() is called when
 * a section is opened. Honest absence: with no data, a row is "quiet".
 */

import { getSessionCount, getRecentSessions } from "./sessions.js";
import { getShiftSummary } from "./shiftLog.js";
import { getBiasProfile, patternConfidence } from "./biasProfile.js";
import { getChipById } from "./biasChips.js";
import { getPendingPredictions } from "./predictionLog.js";
import { getPendingCandidate as getPendingVuln } from "./vulnerabilities.js";
import { getPendingCandidate as getPendingMove } from "./protectiveMoves.js";
import { getPendingCandidate as getPendingStrength } from "./strengths.js";
import { getPendingCandidate as getPendingValue } from "./values.js";
import { getPendingProposals } from "./mediationApi.js";

export const PROGRESS_SEEN_KEY = "stillform_v2_progress_seen";
const DAY = 86400000;

function readSeen() {
  try { const r = localStorage.getItem(PROGRESS_SEEN_KEY); const o = r ? JSON.parse(r) : {}; return o && typeof o === "object" ? o : {}; }
  catch { return {}; }
}
export function markSectionSeen(id, now = Date.now()) {
  try { const o = readSeen(); o[id] = now; localStorage.setItem(PROGRESS_SEEN_KEY, JSON.stringify(o)); } catch { /* fail-silent */ }
}
export function getSectionSeen(id) { const v = readSeen()[id]; return typeof v === "number" ? v : 0; }

function safe(fn, fallback) { try { return fn(); } catch { return fallback; } }

/** Top tiles. */
export function getStatusTiles({ now = Date.now() } = {}) {
  const shifts = safe(() => getShiftSummary({ now }), { total: 0, softer: 0, same: 0, harder: 0, lastFive: [] });
  const lastDir = shifts.lastFive.length ? shifts.lastFive[shifts.lastFive.length - 1] : null;
  const pendingBets = safe(() => getPendingPredictions().length, 0);
  const pendingCandidates = safe(() => [getPendingVuln(), getPendingMove(), getPendingStrength(), getPendingValue()].filter(Boolean).length, 0);
  const proposals = safe(() => getPendingProposals().length, 0);
  const open = pendingBets + pendingCandidates + proposals;
  return {
    lastLanding: lastDir, // "softer" | "same" | "harder" | null
    month: shifts.total ? { softer: shifts.softer, total: shifts.total } : null,
    open,
  };
}

/** Watching: live watch-list patterns (confirmed/emerging, not retired). */
export function getWatchingStatus({ now = Date.now() } = {}) {
  const list = safe(() => getBiasProfile().watchList, []) || [];
  const scored = list.map((e) => {
    const conf = safe(() => patternConfidence({ encounterCount: e.encounterCount, lastSeen: e.lastSeen }), { tier: "provisional" });
    const chip = safe(() => getChipById(e.chipId), null);
    const seenMs = e.lastSeen ? Date.parse(e.lastSeen) : 0;
    return { chipId: e.chipId, label: chip?.label || e.chipId, tier: conf.tier, lastSeenMs: seenMs, encounterCount: e.encounterCount || 0 };
  });
  const live = scored.filter((s) => s.tier === "confirmed" || s.tier === "emerging");
  const recent = live.filter((s) => s.lastSeenMs && now - s.lastSeenMs <= 7 * DAY);
  const retired = scored.filter((s) => s.tier === "retired").length;
  let signal = "quiet";
  if (recent.length) signal = "live";
  else if (live.length) signal = "new";
  const hint = recent.length ? `${recent.length} live` : live.length ? `${live.length} watched` : retired ? `${retired} quiet` : null;
  return { signal, hint, live, recent, retired, total: scored.length };
}

/** What shifted: landings this month. */
export function getShiftedStatus({ now = Date.now() } = {}) {
  const s = safe(() => getShiftSummary({ now }), { total: 0, softer: 0, same: 0, harder: 0, lastFive: [] });
  if (!s.total) return { signal: "quiet", hint: null, ratio: null, summary: s };
  const ratio = s.softer / s.total;
  const lastSeen = getSectionSeen("shifted");
  const latest = safe(() => { const all = JSON.parse(localStorage.getItem("stillform_v2_shift_log") || "[]"); return all.length ? all[all.length - 1].ts : 0; }, 0);
  const signal = latest > lastSeen ? "new" : "quiet";
  return { signal, hint: `${s.softer} of ${s.total}`, ratio, summary: s };
}

/** Unresolved: open bets + candidates waiting on the person + proposals. */
export function getUnresolvedStatus({ now = Date.now() } = {}) {
  const bets = safe(() => getPendingPredictions(), []) || [];
  const candidates = safe(() => [getPendingVuln(), getPendingMove(), getPendingStrength(), getPendingValue()].filter(Boolean).length, 0);
  const proposals = safe(() => getPendingProposals().length, 0);
  const count = bets.length + candidates + proposals;
  if (!count) return { signal: "quiet", hint: null, count: 0, bets: 0, candidates: 0, proposals: 0 };
  // Oldest open bet drives the hint; it's the one most likely overdue.
  const oldest = bets.length ? bets[bets.length - 1] : null;
  let hint = `${count} open`;
  if (oldest && oldest.loggedAt) {
    const ageDays = Math.floor((now - Date.parse(oldest.loggedAt)) / DAY);
    if (ageDays >= 1) hint = `${count} open · oldest ${ageDays}d`;
  }
  return { signal: "waiting", hint, count, bets: bets.length, candidates, proposals };
}

/** Your naming: last seven days of chips, one slot per day (newest last). */
export function getNamingStatus({ now = Date.now() } = {}) {
  const sessions = safe(() => getRecentSessions(60), []) || [];
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const start = new Date(now - i * DAY); start.setHours(0, 0, 0, 0);
    const end = start.getTime() + DAY;
    const hit = sessions.find((s) => s?.ts >= start.getTime() && s.ts < end);
    days.push(hit ? (hit.selectedChip || "named") : null);
  }
  const named = days.filter(Boolean).length;
  const total = safe(() => getSessionCount(), 0);
  const lastSeen = getSectionSeen("naming");
  const latestTs = sessions.length ? sessions[0].ts : 0;
  const signal = !total ? "quiet" : latestTs > lastSeen ? "new" : "quiet";
  return { signal, hint: named ? `${named} of 7 days` : null, days, total };
}

/** Who you are: profiles with something waiting (a Reframe candidate to confirm). */
export function getWhoYouAreStatus() {
  const pending = safe(() => [getPendingVuln(), getPendingMove(), getPendingStrength(), getPendingValue()].filter(Boolean).length, 0);
  if (pending) return { signal: "waiting", hint: `${pending} to confirm`, pending };
  return { signal: "quiet", hint: null, pending: 0 };
}

/** Everything the screen needs in one call. */
export function getProgressStatus(opts = {}) {
  return {
    tiles: getStatusTiles(opts),
    watching: getWatchingStatus(opts),
    shifted: getShiftedStatus(opts),
    unresolved: getUnresolvedStatus(opts),
    naming: getNamingStatus(opts),
    whoYouAre: getWhoYouAreStatus(),
  };
}

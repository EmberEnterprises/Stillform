/**
 * learningTrack.js — the Learning Track's lesson registry (rep-then-name, deep).
 *
 * The Track is the thesis made concrete: "expand cognitive capacity via
 * neuroplasticity -> self-mastery" is a claim until the user DOES the move and
 * watches their own mind do it. Each lesson is a full PRACTICE UNIT.
 *
 * The Track teaches the DOABLE moves (each has a firsthand rep). The rest of the
 * science stays in the Library to read — not every vetted concept is a move you
 * drill. Every lesson's conceptId maps to a REAL scienceLibrary entry; no new
 * science is invented here.
 *
 * DEEP MOVE-TEMPLATE (approved; mockup-reviewed). Order of a move:
 *   intro/title   "The move"        · workedExample "Watch it once"
 *   rep           the anchor drill (the user DOES it)
 *   drills        foundation / further (further = harder, desirable difficulty)
 *   name          "what you just did" · runLive · notice · whenHard
 *   deeperCut     why / trap / when / pairsWith
 *   levels        the rungs it climbs · transfer "Where it carries"
 *   conceptId     "Where to check it" (Library) · comeBack (spaced retrieval)
 *
 * TRANSFER DISCIPLINE (locked): far transfer is rare and NOT automatic
 * (Detterman 1993; Sala & Gobet 2017; Barnett & Ceci 2002). The transfer beat
 * names the SAME move across domains by explicit abstraction (high-road
 * transfer; Salomon & Perkins 1989). NEVER a promise this practice makes you
 * better at an unrelated skill. Same overclaim-refusal family as the
 * learning-styles ban below.
 *
 * HARD GUARDRAIL: NO learning-styles / VAK / brain-type matching (Pashler 2008).
 * NO gamification: no scores, streaks, points, pep. Reps are not graded/stored.
 *
 * COPY STATUS: ALL prose is FIRST-PASS DRAFT — Arlin's curriculum voice to set.
 * The structure, transfer mechanic, spaced come-back, and disciplines are the
 * build; the wording is hers.
 *
 * HELD FOR SIGN-OFF (not in LESSONS): a "Reading others" chapter + a microbiases
 * move ("check your read when you're running low") is drafted but withheld —
 * same interpersonal-sensitivity gate as B1 (Arlin sign-off before live ship).
 *
 * Rep `kind`: "word" | "twoline" | "choice" | "breath" | "do" (instruction-only;
 * the user does the action, Continue acts as done — uses rep.doneLabel).
 */

import { NAMING_LESSONS } from "./lessons/naming.js";
import { STEPPING_BACK_LESSONS } from "./lessons/stepping-back.js";
import { THE_BODY_LESSONS } from "./lessons/the-body.js";
import { HARD_QUESTIONS_LESSONS } from "./lessons/hard-questions.js";

export const CHAPTERS = [
  {
    id: "naming",
    title: "Naming",
    blurb: "Putting the precise word on a state \u2014 the first handle on anything you want to work with.",
  },
  {
    id: "stepping-back",
    title: "Stepping back",
    blurb: "Getting outside a thought or a pattern so it stops being the air you breathe and becomes something you can see.",
  },
  {
    id: "the-body",
    title: "The body",
    blurb: "The levers you carry in your own physiology \u2014 the fastest, most portable way to shift a state.",
  },
  {
    id: "hard-questions",
    title: "Hard questions",
    blurb: "Old questions with no easy answer \u2014 practiced not for the answers, but for what holding them builds. The reasoning is the workout.",
  },
];

// Lessons live one file per chapter (./lessons/). The registry keeps the exact
// order it has always had (the "next lesson" nudge walks it in order): the ids
// below, then any lesson not yet listed, in file order.
const REGISTRY_ORDER = [
  "naming-a-feeling",
  "getting-more-precise",
  "check-the-hardware",
  "stepping-outside-a-thought",
  "watching-the-watcher",
  "spot-a-repeat",
  "ride-the-urge",
  "the-exhale-lever",
  "drop-into-the-body",
  "scan-once",
  "catching-the-wander",
  "letting-it-pass",
  "the-mismatch-move",
  "body-before-story",
  "shifting-gears",
  "the-steelman",
  "the-map-and-the-territory",
  "the-ship-of-theseus",
];
const ALL_LESSONS = [
  ...NAMING_LESSONS,
  ...STEPPING_BACK_LESSONS,
  ...THE_BODY_LESSONS,
  ...HARD_QUESTIONS_LESSONS,
].filter(Boolean);
export const LESSONS = [
  ...REGISTRY_ORDER.map((id) => ALL_LESSONS.find((l) => l.id === id)).filter(Boolean),
  ...ALL_LESSONS.filter((l) => !REGISTRY_ORDER.includes(l.id)),
];

/** Lookup one lesson by id, or null. */
export function getLesson(id) {
  if (!id || typeof id !== "string") return null;
  return LESSONS.find((l) => l.id === id) || null;
}

/** Lessons for a chapter id, in registry order. */
export function getLessonsForChapter(chapterId) {
  if (!chapterId || typeof chapterId !== "string") return [];
  return LESSONS.filter((l) => l.chapter === chapterId);
}

/** Chapters that actually have at least one lesson (honest-empty: no empty chapters). */
export function getPopulatedChapters() {
  return CHAPTERS.filter((c) => LESSONS.some((l) => l.chapter === c.id));
}

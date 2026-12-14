#!/usr/bin/env node
/**
 * check-undef — the undefined-name guard (added 2026-12-14).
 *
 * Why: Settings.jsx shipped on 2026-07-15 calling getCustomerPortalUrl()
 * without importing it. Vite builds that just fine; the screen crashed on open
 * for five months and no gate noticed, because none of them render Settings.
 * The same run found two more (NoteCompose, SmartScreen) and four cards whose
 * hooks ran after an early return.
 *
 * What: runs ESLint's no-undef (plus dupe-key and import-assign) over the app,
 * the functions and the scripts, with a dependency-free config file (eslint.config.mjs) —
 * the linter is fetched on demand so package-lock stays untouched. Zero
 * output is a pass. Any hit is a runtime crash waiting to happen.
 */
import { spawnSync } from "node:child_process";

const args = [
  "--yes", "eslint@9",
  "--config", "eslint.config.mjs",
  "--quiet",
  "src/", "netlify/functions/", "scripts/",
];
const r = spawnSync("npx", args, { stdio: "inherit", shell: process.platform === "win32" });
if (r.status !== 0) { console.error("\ncheck-undef: FAIL — a name is used that was never defined or imported."); process.exit(1); }

// Second guard (same day): a "→"-style escape written in JSX TEXT is not
// an escape — it renders as the literal characters. The first, regex-based
// version of this check missed 19 of them (multi-line text, text after an
// expression); scripts/check-jsx-escapes.mjs uses the real parser instead.
const j = spawnSync(process.execPath, ["scripts/check-jsx-escapes.mjs"], { stdio: "inherit" });
if (j.status !== 0) { console.error("check-undef: FAIL — a \\uXXXX escape in JSX text renders literally (node scripts/check-jsx-escapes.mjs --fix)."); process.exit(1); }

// Third guard: a doubled backslash ("\\u2014") inside a JS string or template
// is the same bug in plain code — the user sees the backslash. Two lib files
// shipped that way (chronotype, protectedBlocks).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
function walk(dir, out = []) {
  for (const n of readdirSync(dir)) { const p = join(dir, n); statSync(p).isDirectory() ? (n === "__tests__" || walk(p, out)) : /\.(m?js|jsx)$/.test(n) && out.push(p); }
  return out;
}
const bad = [];
for (const f of [...walk("src"), ...walk("netlify/functions")]) {
  readFileSync(f, "utf8").split("\n").forEach((ln, i) => { if (/\\\\u[0-9a-fA-F]{4}/.test(ln)) bad.push(`${f}:${i + 1}: ${ln.trim()}`); });
}
if (bad.length) { console.error("check-undef: FAIL — a doubled-backslash \\\\uXXXX in a string renders literally:\n  " + bad.join("\n  ")); process.exit(1); }
console.log("check-undef: PASS (no undefined names, no literal escapes in JSX text or strings)");

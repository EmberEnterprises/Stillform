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
console.log("check-undef: PASS (no undefined names)");

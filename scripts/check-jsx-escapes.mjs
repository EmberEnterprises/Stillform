#!/usr/bin/env node
// check-jsx-escapes — fails when a \uXXXX escape sequence is written inside
// JSX *text* (between tags) or a JSX attribute string, where JSX does not decode it and the user sees a
// literal "—" on screen. Uses the real parser (@babel/parser, already in
// node_modules via @vitejs/plugin-react), so string literals, template
// literals and {"—"} expressions are correctly ignored.
//
//   node scripts/check-jsx-escapes.mjs          # report
//   node scripts/check-jsx-escapes.mjs --fix    # rewrite the escapes in place
//
// Exit 1 on any finding (without --fix) so it can gate a build.
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { parse } from "@babel/parser";

const FIX = process.argv.includes("--fix");
const ROOT = new URL("..", import.meta.url).pathname;
const RE = /\\u([0-9a-fA-F]{4})/g;

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else if (/\.jsx$/.test(n)) out.push(p);
  }
  return out;
}

let findings = 0;
for (const file of walk(join(ROOT, "src"))) {
  const src = readFileSync(file, "utf8");
  let ast;
  try {
    ast = parse(src, { sourceType: "module", plugins: ["jsx"] });
  } catch (e) {
    console.error(`PARSE ERROR ${file}: ${e.message}`);
    process.exitCode = 1;
    continue;
  }
  const hits = [];
  (function visit(node) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) { node.forEach(visit); return; }
    // JSX text AND JSX attribute strings (body="... — ...") are both
    // undecoded by JSX; only JS string literals inside braces decode escapes.
    if (node.type === "JSXText" && RE.test(node.value)) hits.push(node);
    if (node.type === "JSXAttribute" && node.value && node.value.type === "StringLiteral" && RE.test(node.value.extra?.raw || "")) hits.push(node.value);
    RE.lastIndex = 0;
    for (const k of Object.keys(node)) {
      if (k === "loc" || k === "start" || k === "end") continue;
      const v = node[k];
      if (v && typeof v === "object") visit(v);
    }
  })(ast.program);
  if (!hits.length) continue;
  findings += hits.length;
  for (const h of hits) {
    const line = src.slice(0, h.start).split("\n").length;
    const raw = h.type === "JSXText" ? h.value : (h.extra?.raw || "");
    console.log(`${file.replace(ROOT, "")}:${line}: JSX ${h.type === "JSXText" ? "text" : "attribute"} contains ${raw.match(RE).join(" ")}`);
  }
  if (FIX) {
    // Replace from the end so earlier offsets stay valid.
    let out = src;
    for (const h of hits.sort((a, b) => b.start - a.start)) {
      const fixed = out.slice(h.start, h.end).replace(RE, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
      out = out.slice(0, h.start) + fixed + out.slice(h.end);
    }
    writeFileSync(file, out);
  }
}

if (findings && !FIX) {
  console.log(`\nFAIL: ${findings} \\uXXXX escape(s) in JSX text (run with --fix to rewrite).`);
  process.exit(1);
}
console.log(findings ? `Fixed ${findings} escape(s).` : "PASS: no \\uXXXX escapes in JSX text.");

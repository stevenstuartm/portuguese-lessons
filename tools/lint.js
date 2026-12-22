#!/usr/bin/env node
// Checks every data file against CONVENTIONS.md.
//   node tools/lint.js           errors and warnings
//   node tools/lint.js --dups    also list every phrase that appears in more than one topic
//   node tools/lint.js --sizes   also list every topic's item count against its size target
// Exits with code 1 if there are errors. Warnings are things to look at, not necessarily wrong.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const DATA = path.join(ROOT, "data");
const args = new Set(process.argv.slice(2));
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

// ---------- load ----------
const topics = {};
const sandbox = { PT: { register(t) { (sandbox.PT._last = t); } } };
sandbox.window = sandbox;
vm.createContext(sandbox);
function run(file) {
  const code = fs.readFileSync(file, "utf8");
  vm.runInContext(code, sandbox, { filename: path.relative(ROOT, file) });
}

run(path.join(DATA, "manifest.js"));
const manifest = sandbox.PT.manifest;
const ids = new Set();
const entries = [];
for (const g of manifest) {
  for (const e of g.items) {
    if (ids.has(e.id)) err("manifest.js", `id "${e.id}" is listed twice`);
    ids.add(e.id);
    entries.push({ ...e, group: g.group });
  }
}
let unbuilt = 0;
for (const e of entries) {
  if (!e.file) { unbuilt++; continue; }
  const file = path.join(DATA, e.file);
  if (!fs.existsSync(file)) { err("manifest.js", `"${e.id}" points to missing file ${e.file}`); continue; }
  const expected = path.basename(e.file, ".js");
  if (expected !== e.id) warn(e.file, `file name doesn't match id "${e.id}"`);
  sandbox.PT._last = null;
  try { run(file); } catch (x) { err(e.file, `doesn't load: ${x.message}`); continue; }
  const t = sandbox.PT._last;
  if (!t) { err(e.file, "never calls PT.register"); continue; }
  if (t.id !== e.id) { err(e.file, `registers id "${t.id}" but the manifest says "${e.id}"`); continue; }
  if (t.title !== e.title) warn(e.file, `title "${t.title}" differs from the manifest's "${e.title}"`);
  topics[e.id] = { ...t, file: e.file, group: e.group };
}
// Data files on disk that the manifest never mentions.
for (const dir of fs.readdirSync(DATA, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  for (const f of fs.readdirSync(path.join(DATA, dir.name))) {
    const rel = `${dir.name}/${f}`;
    if (f.endsWith(".js") && !entries.some((e) => e.file === rel)) warn(rel, "not in the manifest, so it never shows");
  }
}

// ---------- published paths ----------
// Windows ignores letter case in paths; GitHub Pages doesn't. So every path the site loads must match
// the real file name exactly, both on disk and in git (git can keep an old case after a rename on Windows).
const served = ["data/manifest.js", ...entries.filter((e) => e.file).map((e) => "data/" + e.file)];
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
for (const m of html.matchAll(/\b(?:src|href)="([^"#?]+)"/g)) {
  if (!/^(https?:|mailto:|\/\/)/.test(m[1])) served.unshift(m[1]);
}
function onDisk(rel) { // the path as the disk spells it, or null
  let dir = ROOT;
  const out = [];
  for (const part of rel.split("/")) {
    let names;
    try { names = fs.readdirSync(dir); } catch { return null; }
    const real = names.find((n) => n.toLowerCase() === part.toLowerCase());
    if (!real) return null;
    out.push(real);
    dir = path.join(dir, real);
  }
  return out.join("/");
}
let tracked = null;
try {
  tracked = require("child_process").execFileSync("git", ["ls-files"], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
    .split("\n").filter(Boolean);
} catch { /* not a git checkout: skip the git check */ }
const trackedSet = new Set(tracked || []);
for (const rel of new Set(served)) {
  const where = rel.startsWith("data/") && rel !== "data/manifest.js" ? rel.slice(5) : rel;
  // Lowercase letters, digits and hyphens only. A leading _ would also be dropped by Jekyll.
  for (const part of rel.split("/")) {
    if (!/^[a-z0-9][a-z0-9-]*(\.[a-z0-9]+)?$/.test(part)) err(where, `"${part}" in a published path: use lowercase letters, digits and hyphens only`);
  }
  const real = onDisk(rel);
  if (!real) { if (!rel.startsWith("data/") || rel === "data/manifest.js") err("index.html", `loads ${rel}, which doesn't exist`); continue; }
  if (real !== rel) { err(where, `loaded as ${rel} but the file is ${real}: works on Windows, fails on GitHub Pages`); continue; }
  if (tracked && !trackedSet.has(rel)) {
    const g = (tracked || []).find((t) => t.toLowerCase() === rel.toLowerCase());
    if (g) err(where, `git has this file as ${g}, so GitHub Pages won't find ${rel}. Fix with: git mv -f "${g}" "${rel}"`);
    else warn(where, "not added to git yet, so it won't be published");
  }
}

// ---------- helpers ----------
const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Loose form used to spot the same phrase written two ways ("Tudo bem?" / "tudo bem.").
const loose = (s) => String(s).toLowerCase().replace(/[.?!¿¡,…;:]+/g, "").replace(/\s+/g, " ").trim();

const TIMING = /\b(first (day|week|month)|now that you(['’]ve| have| know)|later you['’]ll|you['’]ll learn|next lesson|previous lesson|as you learned|already learned)\b/i;
// Grammar words a learner may not know. Each must have a Grammar Words entry (CONVENTIONS rule 1).
// Only words with no everyday meaning: "object", "future" or "stress" would match ordinary English.
const GRAMMAR = ["infinitive", "conjugat", "subjunctive", "imperative", "preterite", "imperfect",
  "conditional", "gerund", "participle", "reflexive", "pronoun", "article", "preposition", "contraction",
  "diminutive", "augmentative", "cognate", "adverb", "adjective", "auxiliary", "syllable", "plural",
  "feminine", "masculine", "tense", "clause", "possessive", "conjunction", "nasal"];

const say = { pt: new Map() }; // pt -> [{topic, say, en}]

function checkText(where, s, field) {
  if (typeof s !== "string") return;
  if (/<\/?[a-z][^>]*>/i.test(s)) err(where, `HTML in ${field}: ${s.slice(0, 60)}`);
  const stars = s.replace(/\*\*/g, "").split("*").length - 1;
  if (stars % 2) warn(where, `unmatched * in ${field}: ${s.slice(0, 60)}`);
  if ((s.match(/\*\*/g) || []).length % 2) warn(where, `unmatched ** in ${field}: ${s.slice(0, 60)}`);
  for (const m of s.matchAll(/\[\[([^\]]*)\]\]/g)) {
    if (!ids.has(m[1])) err(where, `link [[${m[1]}]] is not a topic id`);
    else if (!topics[m[1]]) warn(where, `link [[${m[1]}]] goes to a topic that isn't built`);
  }
  if (/\[\[|\]\]/.test(s.replace(/\[\[[^\]]*\]\]/g, ""))) err(where, `broken [[ ]] link in ${field}`);
  if (TIMING.test(s)) warn(where, `timing words in ${field} (rule 2): "${s.match(TIMING)[0]}"`);
  // A topic title written out instead of [[id]].
  for (const e of entries) {
    if (e.title.length > 6 && new RegExp(`\\b(see|in) (the )?${e.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(s))
      warn(where, `mentions "${e.title}" by name; write [[${e.id}]]`);
  }
}

function checkSay(where, s, pt) {
  if (!s) return;
  if (/[^a-zãẽĩõũA-ZÃẼĨÕŨ\s\-·…'’?!.,()/]/.test(s)) warn(where, `unusual character in say "${s}"`);
  for (const word of s.split(/[\s·…/()?!.,]+/).filter(Boolean)) {
    const syl = word.split("-").filter(Boolean);
    const caps = syl.filter((x) => /[A-ZÃẼĨÕŨ]/.test(x));
    const mixed = syl.filter((x) => /[A-ZÃẼĨÕŨ]/.test(x) && /[a-zãẽĩõũ]/.test(x));
    if (mixed.length) warn(where, `syllable "${mixed[0]}" mixes capitals and lowercase in say "${s}" (${pt})`);
    else if (syl.length > 1 && caps.length !== 1) warn(where, `"${word}" needs exactly one stressed (CAPS) syllable in say "${s}" (${pt})`);
    else if (syl.length === 1 && caps.length) warn(where, `one-syllable "${word}" should be lowercase in say "${s}" (${pt})`);
  }
}

function addPt(topic, where, pt, sayStr, en) {
  checkText(where, pt, "pt");
  checkSay(where, sayStr, pt);
  if (pt) {
    const list = say.pt.get(loose(pt)) || [];
    list.push({ topic, pt, say: sayStr, en, where });
    say.pt.set(loose(pt), list);
  }
}

function need(where, o, keys) {
  for (const k of keys) if (o[k] == null || o[k] === "") err(where, `missing ${k} in ${JSON.stringify(o).slice(0, 70)}`);
}

// ---------- per topic ----------
const glossaryTerms = [];
const allProse = []; // [where, text] for the grammar-word check
for (const [id, t] of Object.entries(topics)) {
  const f = t.file;
  need(f, t, ["title"]);
  if (!Array.isArray(t.sections) || !t.sections.length) { err(f, "no sections"); continue; }
  checkText(f, t.title, "title");
  if (t.intro) { checkText(f, t.intro, "intro"); allProse.push([f, t.intro]); }
  const slugs = new Map();
  const keys = new Map(); // progress keys within this topic
  const key = (k, where) => {
    if (keys.has(k)) err(where, `"${k.split("|").pop()}" appears twice in this topic, so Got it / Still learning marks collide (also at ${keys.get(k)})`);
    else keys.set(k, where);
  };

  t.sections.forEach((s, i) => {
    const w = `${f} › ${s.title || `section ${i + 1}`}`;
    if (s.title) {
      const sl = slug(s.title);
      if (slugs.has(sl)) err(w, `same address #${id}/${sl} as section "${slugs.get(sl)}"; give one a different title`);
      slugs.set(sl, s.title);
      checkText(w, s.title, "title");
    }
    if (s.intro) { checkText(w, s.intro, "intro"); allProse.push([w, s.intro]); }

    switch (s.type) {
      case "cards":
        for (const it of s.items || []) {
          need(w, it, ["pt", "say", "en"]);
          addPt(id, w, it.pt, it.say, it.en);
          key(it.pt, w);
          checkText(w, it.en, "en");
          if (it.note) { checkText(w, it.note, "note"); allProse.push([w, it.note]); }
          if (it.ex && (!Array.isArray(it.ex) || it.ex.length !== 2 || !it.ex[0] || !it.ex[1])) err(w, `ex must be [pt, en] for ${it.pt}`);
          if (it.ex) it.ex.forEach((x) => checkText(w, x, "ex"));
        }
        if (!(s.items || []).length) err(w, "cards section with no items");
        break;
      case "verbs":
        for (const it of s.items || []) {
          need(w, it, ["pt", "say", "en"]);
          addPt(id, w, it.pt, it.say, it.en);
          key(`${s.title || ""}|${it.pt}`, w);
          if (it.note) { checkText(w, it.note, "note"); allProse.push([w, it.note]); }
          for (const fm of it.forms || []) {
            if (!Array.isArray(fm) || fm.length !== 3 || fm.some((x) => !x)) err(w, `forms of ${it.pt} must be [label, pt, say]`);
            else checkSay(w, fm[2], fm[1]);
          }
          if (it.ex && (!Array.isArray(it.ex) || it.ex.length !== 2)) err(w, `ex must be [pt, en] for ${it.pt}`);
        }
        break;
      case "conjugation":
        if (!s.title) err(w, "conjugation sections need a title (it's part of each card's saved mark)");
        for (const v of s.verbs || []) {
          need(w, v, ["inf", "say", "en"]);
          checkSay(w, v.say, v.inf);
          key(`${s.title}|${v.inf}`, w);
          if (!Array.isArray(v.forms) || v.forms.length !== 4) err(w, `${v.inf} needs 4 forms`);
          else v.forms.forEach((fm) => {
            if (!Array.isArray(fm) || fm.length !== 2 || !fm[0] || !fm[1]) err(w, `bad form in ${v.inf}: ${JSON.stringify(fm)}`);
            else checkSay(w, fm[1], fm[0]);
          });
          if (v.note) checkText(w, v.note, "note");
        }
        break;
      case "concept":
        for (const x of s.text || []) { checkText(w, x, "text"); allProse.push([w, x]); }
        for (const x of s.points || []) { checkText(w, x, "points"); allProse.push([w, x]); }
        for (const x of s.examples || []) { need(w, x, ["pt", "say", "en"]); checkText(w, x.pt, "pt"); checkSay(w, x.say, x.pt); }
        if (!(s.text || s.points || s.examples)) err(w, "empty concept");
        break;
      case "table":
        if (!Array.isArray(s.columns) || !Array.isArray(s.rows)) { err(w, "table needs columns and rows"); break; }
        s.rows.forEach((r, j) => {
          if (r.length !== s.columns.length) err(w, `row ${j + 1} has ${r.length} cells, columns has ${s.columns.length}`);
          r.forEach((c) => checkText(w, c, "cell"));
        });
        for (const c of s.sayCols || []) if (c >= s.columns.length) err(w, `sayCols ${c} is past the last column`);
        break;
      case "sounds":
        for (const it of s.items || []) {
          need(w, it, ["spell", "say", "rule"]);
          checkText(w, it.rule, "rule");
          for (const x of it.words || []) { need(w, x, ["pt", "say", "en"]); checkSay(w, x.say, x.pt); }
        }
        break;
      case "patterns":
        for (const it of s.items || []) {
          need(w, it, ["from", "to"]);
          if (it.rule) checkText(w, it.rule, "rule");
          for (const x of it.words || []) { need(w, x, ["pt", "say", "en"]); checkSay(w, x.say, x.pt); }
        }
        break;
      case "dialogue":
        if (!(s.lines || []).length) err(w, "dialogue with no lines");
        for (const l of s.lines || []) {
          if (!Array.isArray(l) || l.length !== 3 || l.some((x) => !x)) err(w, `dialogue line must be [speaker, pt, en]: ${JSON.stringify(l).slice(0, 70)}`);
          else { checkText(w, l[1], "line"); checkText(w, l[2], "line"); }
        }
        break;
      case "tip":
        need(w, s, ["text"]);
        checkText(w, s.text, "tip");
        allProse.push([w, s.text]);
        break;
      case "glossary":
        for (const it of s.items || []) {
          need(w, it, ["term", "def"]);
          checkText(w, it.def, "def");
          if (it.pt) checkSay(w, it.say, it.pt);
          if (!/\[\[[^\]]+\]\]/.test(it.def || "")) warn(w, `"${it.term}" doesn't link where it's taught`);
          glossaryTerms.push(`${it.term} ${it.def}`.toLowerCase());
        }
        break;
      default:
        err(w, `unknown section type "${s.type}"`);
    }
  });
}

// ---------- across topics ----------
// Grammar words used in notes and tips without a Grammar Words entry.
if (glossaryTerms.length) {
  const missing = new Map();
  for (const g of GRAMMAR) {
    if (glossaryTerms.some((t) => t.includes(g))) continue;
    const re = new RegExp(`\\b${g}`, "i");
    const hit = allProse.find(([, s]) => re.test(s || ""));
    if (hit) missing.set(g, hit[0]);
  }
  for (const [g, where] of missing) warn("grammar-words.js", `"${g}…" is used (e.g. ${where}) but has no Grammar Words entry`);
}

// Same phrase in several topics. That's allowed (a core phrase belongs where people look for it),
// but every copy must be said the same way. Capitals and end punctuation may differ ("Tudo bem?" / "Tudo bem.").
const dups = [];
for (const list of say.pt.values()) {
  const topicsHit = new Set(list.map((x) => x.topic));
  if (topicsHit.size < 2) continue;
  dups.push(list);
  const says = new Set(list.map((x) => loose(x.say)));
  if (says.size > 1) warn(list[0].where, `"${list[0].pt}" has different say-it spellings: ${list.map((x) => `${x.topic} "${x.say}"`).join(" / ")}`);
}

// ---------- sizes ----------
// Count what a learner sees as items: cards, verbs, conjugated verbs, words in patterns and sounds.
function count(t) {
  let n = 0;
  for (const s of t.sections) {
    if (s.type === "cards" || s.type === "verbs" || s.type === "glossary") n += (s.items || []).length;
    else if (s.type === "conjugation") n += (s.verbs || []).length;
  }
  return n;
}
const target = (id, group) => {
  if (id === "nouns") return [250, 350, "~300"];
  if (id === "verbs") return [120, 180, "~150"];
  if (id === "adjectives") return [80, 120, "~100"];
  if (group === "Core Vocabulary") return [40, 80, "40–80"];
  if (group === "Conversation") return [25, 50, "25–50"];
  return null;
};
const sizes = [];
let offTarget = 0;
for (const [id, t] of Object.entries(topics)) {
  const n = count(t);
  const tg = target(id, t.group);
  const off = tg ? (n < tg[0] ? "under" : n > tg[1] ? "over" : "") : "";
  if (off) offTarget++;
  sizes.push([t.group, id, n, tg ? tg[2] : "", off]);
}

// ---------- report ----------
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
if (errors.length) { console.log(`\nERRORS (${errors.length})`); errors.forEach((e) => console.log("  " + e)); }
if (warnings.length) { console.log(`\nWARNINGS (${warnings.length})`); warnings.forEach((e) => console.log("  " + e)); }
if (args.has("--dups")) {
  console.log(`\nIN MORE THAN ONE TOPIC (${dups.length})`);
  dups.sort((a, b) => a[0].pt.localeCompare(b[0].pt, "pt"))
    .forEach((l) => console.log(`  ${l[0].pt}  —  ${[...new Set(l.map((x) => x.topic))].join(", ")}`));
}
if (args.has("--sizes")) {
  console.log("\nSIZES");
  sizes.forEach(([g, id, n, tg, off]) => console.log(`  ${g.padEnd(16)} ${id.padEnd(22)} ${String(n).padStart(4)}  ${tg.padEnd(6)} ${off}`));
}
console.log(`\n${plural(Object.keys(topics).length, "topic")} checked` +
  (unbuilt ? `, ${unbuilt} not built` : "") +
  `: ${plural(errors.length, "error")}, ${plural(warnings.length, "warning")}, ${plural(dups.length, "phrase")} in more than one topic` +
  (args.has("--dups") ? "" : " (--dups lists them)") +
  `, ${plural(offTarget, "topic")} outside ${offTarget === 1 ? "its size target" : "their size targets"}` + (args.has("--sizes") ? "." : " (--sizes)."));
process.exit(errors.length ? 1 : 0);

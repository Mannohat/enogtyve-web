#!/usr/bin/env node
// Checks that the glossary copy in src/data/terms.json (the pages
// /da/kom-igang/begreber-ord/ and /en/get-started/terms-and-words/) is still in
// step with Ordliste, the list published at ord.enogtyve.org.
//
// Run before a push:  npm run check:glossary
//
// Ordliste is the source of truth. The copy must have exactly its terms,
// English term names, Danish texts and links, with no local changes. The only
// thing the copy adds is English texts (DescriptionEn, and TitleEn/HrefEn on
// links), which Ordliste doesn't have. Fixes to anything else go to Ordliste.
//
// Reports terms that Ordliste has added, removed or renamed, and every term
// whose English name, Danish text or links differ, plus terms in the copy
// without an English text. Exits 0 when in step, 1 when the copy is behind or
// incomplete, 2 when Ordliste can't be fetched. No dependencies; runs on
// Node 22 without flags.
//
// To update the copy: take Ordliste's entries as they are, keep the English
// texts for terms whose Danish text is unchanged, and write new English texts
// for the rest (and for links whose title changed).

import { readFileSync } from "node:fs";

const SOURCE = "https://ord.enogtyve.org/terms.json";
const COPY = new URL("../src/data/terms.json", import.meta.url);

const text = (v) => (typeof v === "string" ? v.trim() : "");
const byTerm = (list) => new Map(list.filter((e) => e && typeof e.Term === "string").map((e) => [e.Term.trim(), e]));
const links = (e) => (Array.isArray(e.Links) ? e.Links.filter(Boolean) : []).map((l) => [text(l.Title), text(l.Href)]);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

let ordliste;
try {
  const res = await fetch(SOURCE, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  ordliste = await res.json();
} catch (err) {
  console.error(`Could not fetch ${SOURCE}: ${err.message}`);
  process.exit(2);
}

const copy = JSON.parse(readFileSync(COPY, "utf8"));
const theirs = byTerm(ordliste);
const ours = byTerm(copy);
const problems = [];

const added = [...theirs.keys()].filter((t) => !ours.has(t));
const removed = [...ours.keys()].filter((t) => !theirs.has(t));
if (added.length) problems.push(`In Ordliste but not in the copy (${added.length}): ${added.join(", ")}`);
if (removed.length) problems.push(`In the copy but no longer in Ordliste (${removed.length}): ${removed.join(", ")}`);

for (const [term, t] of theirs) {
  const o = ours.get(term);
  if (!o) continue;
  if (text(t.English) !== text(o.English)) {
    problems.push(`${term}: English name is "${text(t.English)}" in Ordliste (copy: "${text(o.English)}")`);
  }
  if (text(t.Description) !== text(o.Description)) {
    problems.push(`${term}: Danish text differs from Ordliste, so the English text needs updating too`);
  }
  if (!same(links(t), links(o))) problems.push(`${term}: links differ from Ordliste`);
}

const noEnglish = copy.filter((e) => e && !text(e.DescriptionEn)).map((e) => e.Term);
if (noEnglish.length) problems.push(`No English text in the copy (${noEnglish.length}): ${noEnglish.join(", ")}`);

if (problems.length) {
  console.log(`The glossary copy is behind ${SOURCE}:`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log(`Glossary in step with Ordliste: ${ours.size} terms, all with English texts.`);

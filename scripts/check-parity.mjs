#!/usr/bin/env node
// Checks that the Danish and English sites stay in step.
//
// Run after `npm run build`:  node scripts/check-parity.mjs
//
// (a) Every built page under dist/da and dist/en: each <link rel="alternate"
//     hreflang> target must be a page in dist. Where a page lists both a da and
//     an en version, it must be one of them, and the other page must list the
//     same pair back.
// (b) The resource cards on the Danish and English bookmarks pages must link to
//     the same external URLs.
// Exits 1 on any failure. No dependencies; runs on Node 22 without flags.

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const SITE = "https://enogtyve.org";
const BOOKMARKS = { da: "da/faellesskab/bookmarks/index.html", en: "en/community/bookmarks/index.html" };
// Bookmark cards that link to a language version of the same site on purpose:
// [URL on the Danish page, URL on the English page]. Add a pair here when a card
// should differ between the two pages.
const LANGUAGE_VARIANTS = [
    ["https://mempool.space/da?ref=enogtyve", "https://mempool.space?ref=enogtyve"],
    ["https://www.nostr.dk?ref=enogtyve", "https://www.nostr.dk/en?ref=enogtyve"],
];

if (!existsSync(dist)) {
    console.error("dist/ is missing. Run `npm run build` first.");
    process.exit(1);
}

const failures = [];

function htmlFiles(dir) {
    const out = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, entry.name);
        if (entry.isDirectory()) out.push(...htmlFiles(p));
        else if (entry.name.endsWith(".html")) out.push(p);
    }
    return out;
}

function isFile(p) {
    try {
        return statSync(p).isFile();
    } catch {
        return false;
    }
}

// Attributes of every <tag ...> in the html, as plain objects
function tags(html, name) {
    const out = [];
    for (const m of html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, "gi"))) {
        const attrs = {};
        for (const a of m[1].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
            attrs[a[1].toLowerCase()] = (a[2] ?? a[3] ?? "").replace(/&amp;/g, "&");
        }
        out.push(attrs);
    }
    return out;
}

// Site path of a page file: dist/da/x/index.html -> /da/x/
function pagePath(file) {
    const rel = "/" + relative(dist, file).split("\\").join("/");
    return rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel;
}

// dist file for an absolute enogtyve.org URL, or null if it isn't a page in dist
function distFileFor(url) {
    if (!url.startsWith(SITE + "/")) return null;
    const path = url.slice(SITE.length).split("#")[0].split("?")[0];
    const rel = path.replace(/^\/+/, "");
    const candidates = path.endsWith("/")
        ? [join(dist, rel, "index.html")]
        : [join(dist, rel + ".html"), join(dist, rel, "index.html")];
    return candidates.find(isFile) ?? null;
}

// ---------- (a) hreflang alternates ----------

const pages = [...htmlFiles(join(dist, "da")), ...htmlFiles(join(dist, "en"))];
const alternatesByFile = new Map();
for (const file of pages) {
    const alts = {};
    for (const t of tags(readFileSync(file, "utf8"), "link")) {
        if ((t.rel ?? "").toLowerCase().split(/\s+/).includes("alternate") && t.hreflang) alts[t.hreflang] = t.href ?? "";
    }
    alternatesByFile.set(file, alts);
}

let pairs = 0;
const daOnly = [];
for (const [file, alts] of alternatesByFile) {
    const page = pagePath(file);
    if (Object.keys(alts).length === 0) {
        failures.push(`${page}: no <link rel="alternate" hreflang> tags`);
        continue;
    }
    for (const [lang, href] of Object.entries(alts)) {
        if (!distFileFor(href)) failures.push(`${page}: hreflang="${lang}" points to ${href || "(empty)"}, which is not a page in dist`);
    }
    if (!alts.en) {
        if (page.startsWith("/da/")) daOnly.push(page);
        continue;
    }
    if (!alts.da) continue;
    // A da/en pair: this page must be one of the two, and the other must point back
    const daFile = distFileFor(alts.da);
    const enFile = distFileFor(alts.en);
    if (!daFile || !enFile) continue; // already reported above
    if (file !== daFile && file !== enFile) {
        failures.push(`${page}: its hreflang da/en links (${alts.da}, ${alts.en}) do not include the page itself`);
        continue;
    }
    const twin = file === daFile ? enFile : daFile;
    const back = alternatesByFile.get(twin);
    if (!back) continue; // twin is outside dist/da and dist/en
    if (back.da !== alts.da || back.en !== alts.en) {
        failures.push(`${page}: twin ${pagePath(twin)} lists da=${back.da ?? "(none)"} en=${back.en ?? "(none)"}, expected da=${alts.da} en=${alts.en}`);
    } else if (file === daFile) {
        pairs++;
    }
}
console.log(`hreflang: ${pages.length} pages checked, ${pairs} da/en pairs link to each other.`);
if (daOnly.length) console.log(`  Danish pages with no English version (info): ${daOnly.sort().join(", ")}`);

// ---------- (b) bookmarks: same external links on both pages ----------

function cardLinks(rel, variants = new Map()) {
    const file = join(dist, rel);
    if (!isFile(file)) {
        failures.push(`bookmarks: ${rel} is missing from dist`);
        return new Map();
    }
    const counts = new Map();
    for (const t of tags(readFileSync(file, "utf8"), "a")) {
        if (!(t.class ?? "").split(/\s+/).includes("resource-card")) continue;
        let href = (t.href ?? "").trim();
        if (!/^https?:\/\//i.test(href) || href === SITE || href.startsWith(SITE + "/")) continue;
        href = variants.get(href) ?? href;
        counts.set(href, (counts.get(href) ?? 0) + 1);
    }
    return counts;
}

const da = cardLinks(BOOKMARKS.da);
const en = cardLinks(BOOKMARKS.en, new Map(LANGUAGE_VARIANTS.map(([daUrl, enUrl]) => [enUrl, daUrl])));
const onlyIn = (a, b) => [...a].filter(([href, n]) => (b.get(href) ?? 0) < n).map(([href, n]) => (n - (b.get(href) ?? 0) > 1 ? `${href} (x${n - (b.get(href) ?? 0)})` : href));
const daOnlyLinks = onlyIn(da, en).sort();
const enOnlyLinks = onlyIn(en, da).sort();
const total = (m) => [...m.values()].reduce((s, n) => s + n, 0);
console.log(`bookmarks: ${total(da)} external card links on the Danish page, ${total(en)} on the English page.`);
for (const href of daOnlyLinks) failures.push(`bookmarks: only on the Danish page: ${href}`);
for (const href of enOnlyLinks) failures.push(`bookmarks: only on the English page: ${href}`);

// ---------- result ----------

if (failures.length === 0) {
    console.log("Parity OK.");
    process.exit(0);
}
console.error(`\n${failures.length} parity problem(s):`);
for (const f of failures) console.error(`  ${f}`);
process.exit(1);

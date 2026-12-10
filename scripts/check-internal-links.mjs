#!/usr/bin/env node
// Checks that every internal link in the built site leads somewhere.
//
// Run after `npm run build`:  node scripts/check-internal-links.mjs
//
// Scans dist/**/*.html for href, src and srcset values that start with "/" or
// https://enogtyve.org. Each path must be a file in dist (a path ending in "/"
// means dir/index.html; otherwise also path.html and path/index.html are tried),
// a redirect rule in public/_redirects (exact, or a /prefix/* splat), or a
// Netlify function in netlify/functions. Exits 1 if any link is broken.
// No dependencies; runs on Node 22 without flags.

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const SITE = "https://enogtyve.org";

if (!existsSync(dist)) {
    console.error("dist/ is missing. Run `npm run build` first.");
    process.exit(1);
}

function htmlFiles(dir) {
    const out = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, entry.name);
        if (entry.isDirectory()) out.push(...htmlFiles(p));
        else if (entry.name.endsWith(".html")) out.push(p);
    }
    return out;
}

// Redirect rules from public/_redirects. Rules with status 404 are custom error
// pages (the /en/* fallback), not redirects, so a link that only matches one of
// those is still broken. Rules for other hosts are skipped.
function loadRedirects() {
    const file = join(root, "public", "_redirects");
    const exact = new Set();
    const prefixes = [];
    if (!existsSync(file)) return { exact, prefixes };
    for (const raw of readFileSync(file, "utf8").split("\n")) {
        const line = raw.trim();
        if (!line || line.startsWith("#")) continue;
        const [from, , status = "301"] = line.split(/\s+/);
        if (!from.startsWith("/") || status.replace("!", "") === "404") continue;
        if (from.endsWith("/*")) prefixes.push(from.slice(0, -1)); // keep the trailing "/"
        else exact.add(stripSlash(from));
    }
    return { exact, prefixes };
}

function stripSlash(p) {
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
}

function isFile(p) {
    try {
        return statSync(p).isFile();
    } catch {
        return false;
    }
}

function existsInDist(path) {
    const candidates = [];
    for (const p of new Set([path, safeDecode(path)])) {
        const rel = p.replace(/^\/+/, "");
        if (p.endsWith("/")) candidates.push(join(dist, rel, "index.html"));
        else candidates.push(join(dist, rel), join(dist, rel + ".html"), join(dist, rel, "index.html"));
    }
    return candidates.some(isFile);
}

function safeDecode(s) {
    try {
        return decodeURI(s);
    } catch {
        return s;
    }
}

const redirects = loadRedirects();

function resolves(path) {
    if (existsInDist(path)) return true;
    if (path.startsWith("/.netlify/functions/")) {
        const name = path.slice("/.netlify/functions/".length).split("/")[0];
        return ["js", "mjs", "ts", "mts"].some((ext) => existsSync(join(root, "netlify", "functions", `${name}.${ext}`)));
    }
    const bare = stripSlash(path);
    if (redirects.exact.has(bare)) return true;
    return redirects.prefixes.some((prefix) => path.startsWith(prefix) || bare + "/" === prefix);
}

// Turns an href/src value into a site path, or null if it is not internal.
function toInternalPath(value) {
    let v = value.trim().replace(/&amp;/g, "&");
    if (v.startsWith(SITE)) {
        v = v.slice(SITE.length);
        if (v === "" || v.startsWith("?") || v.startsWith("#")) v = "/" + v;
        if (!v.startsWith("/")) return null; // e.g. https://enogtyve.org.evil.example
    }
    if (!v.startsWith("/") || v.startsWith("//")) return null;
    v = v.split("#")[0].split("?")[0];
    return v || "/";
}

const ATTR = /\s(href|src|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;

const failures = new Map(); // path -> Set of pages
const files = htmlFiles(dist);
let checked = 0;

for (const file of files) {
    // Leave script bodies and comments out: they hold JS strings and templates,
    // not links. Opening <script src="..."> tags stay, so their src is checked.
    const html = readFileSync(file, "utf8")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1</script>");
    const page = "/" + relative(dist, file);
    for (const m of html.matchAll(ATTR)) {
        const value = m[2] ?? m[3] ?? "";
        const values = m[1].toLowerCase() === "srcset" ? value.split(",").map((s) => s.trim().split(/\s+/)[0]) : [value];
        for (const v of values) {
            const path = toInternalPath(v);
            if (path === null) continue;
            checked++;
            if (resolves(path)) continue;
            if (!failures.has(path)) failures.set(path, new Set());
            failures.get(path).add(page);
        }
    }
}

console.log(`Checked ${checked} internal links in ${files.length} HTML files.`);
if (failures.size === 0) {
    console.log("All internal links resolve.");
    process.exit(0);
}
console.error(`\n${failures.size} broken internal link target(s):`);
for (const [path, pages] of [...failures].sort()) {
    const list = [...pages].sort();
    console.error(`  ${path}`);
    for (const p of list.slice(0, 5)) console.error(`      on ${p}`);
    if (list.length > 5) console.error(`      ... and ${list.length - 5} more page(s)`);
}
process.exit(1);

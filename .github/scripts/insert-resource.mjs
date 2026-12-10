// .github/scripts/insert-resource.mjs
// Parses a "ny-ressource" GitHub issue and inserts the resource card on both
// bookmarks pages (Danish and English), so the two pages stay in step.
//
// The description is written in one language: the site's suggest form sends the
// language of the page it was filled in on (netlify/functions/create-issue.js),
// and the GitHub issue template is Danish. The card on the other page gets the
// same text, and the step outputs say which page needs translating before merge.
// The form puts the name and description in backticks (code spans, so GitHub
// shows them as plain text); cleanText() removes them again.
//
// A link that is already on either page is refused (assertNotOnPage). On failure the
// reason goes to the step output "fejl", which the workflow posts on the issue.
//
// Anyone can open an issue, so everything from it is untrusted, and it is written
// into .astro source that is compiled to JavaScript and run at build time. Text in
// {...} is a JS expression there, and attribute values become a JS template
// literal in which the compiler decodes &#..; entities and a backslash can undo
// its escaping of ` $ {. Hence the strict rules in cleanText() and safeHref().

import { readFileSync, writeFileSync, appendFileSync } from "fs";

const PAGES = {
  da: "src/pages/da/faellesskab/bookmarks.astro",
  en: "src/pages/en/community/bookmarks.astro",
};

// Description heading in the issue body -> language the description is written in
const DESC_HEADINGS = {
  "Kort beskrivelse (på dansk)": "da",
  "Short description (in English)": "en",
};

// Every heading the site form or the issue template writes. The body is split on
// these only, so a "### " line typed inside a description stays part of it.
const HEADINGS = ["Navn på ressourcen", "URL", "Kategori", ...Object.keys(DESC_HEADINGS), "Bekræftelse"];

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const firstLine = (s) => (s || "").split("\n")[0].trim();
const show = (s) => JSON.stringify(s); // for error messages: keeps issue text on one line

function parseIssueBody(rawBody) {
  const body = rawBody.replace(/\r\n?/g, "\n");
  const headingRe = new RegExp(`^### (${HEADINGS.map(escapeRegex).join("|")})[ \\t]*$`, "gm");
  const marks = [...body.matchAll(headingRe)];
  const fields = {};

  marks.forEach((m, i) => {
    if (m[1] in fields) return; // keep the first occurrence of each heading
    const end = i + 1 < marks.length ? marks[i + 1].index : body.length;
    fields[m[1]] = body
      .slice(m.index + m[0].length, end)
      .trim()
      .replace(/^_No response_$/i, "");
  });

  const descHeading = Object.keys(DESC_HEADINGS).find((h) => fields[h]);

  return {
    navn: firstLine(fields["Navn på ressourcen"]),
    url: firstLine(fields["URL"]),
    kategori: firstLine(fields["Kategori"]),
    beskrivelse: descHeading ? fields[descHeading] : "",
    sprog: descHeading ? DESC_HEADINGS[descHeading] : "da",
  };
}

// Names and descriptions: one line, without \ ` { } (see the top of the file),
// then HTML-escaped. With & escaped, no entity can bring those characters back.
// Runs of underscores are collapsed too: Vite and Astro build plugins replace
// placeholders like __VITE_ASSET__x__ anywhere in the compiled page, so such text
// would fail the build or be rewritten.
function cleanText(s) {
  return s
    .replace(/[\\`{}]/g, "")
    .replace(/\s+/g, " ")
    .replace(/_{2,}/g, "_")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Parse the link (adding https:// if the scheme is missing) and allow only http(s)
// with a plain hostname: the parser decodes %-escapes in the host, so a host like
// a%22b.com would otherwise put a raw " into the favicon src. "__" is refused for
// the build-plugin placeholders described at cleanText().
function parseUrl(input) {
  const raw = /^[a-z][a-z0-9+.-]*:/i.test(input) ? input : `https://${input}`;
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`Ugyldig URL: ${show(input)}`);
  }
  if (
    !["http:", "https:"].includes(url.protocol) ||
    !/^[a-z0-9.-]+$/.test(url.hostname) ||
    url.username ||
    url.password ||
    url.href.includes("__")
  ) {
    throw new Error(`Ugyldig URL: ${show(input)}`);
  }
  return url;
}

// href for the card: ?ref=enogtyve added (unless the link already carries a ref,
// affiliate or coupon code) before any #fragment, characters the parser leaves
// raw but that must not reach .astro source percent-encoded, and & escaped.
function safeHref(url) {
  const hash = url.hash;
  let base = hash ? url.href.slice(0, -hash.length) : url.href;
  if (!/ref=|aff|coupon|\/enogtyve/.test(base)) {
    if (base.includes("?")) base += "&ref=enogtyve";
    else base = (url.pathname === "/" ? base.replace(/\/$/, "") : base) + "?ref=enogtyve";
  }
  return (base + hash)
    .replace(/['`{}\\"<>]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"))
    .replace(/&/g, "&amp;");
}

// Query parameters that pick the content (YouTube videos and playlists). Every
// other parameter, such as ?ref=enogtyve, is ignored when looking for duplicates.
const KEEP_PARAMS = new Set(["v", "list"]);

// Host and path without www., a trailing / or the scheme, so the same page with
// another ref or affiliate code still counts as the same link
function linkKey(url) {
  const host = url.hostname.replace(/^www\./, "");
  const path = url.pathname.replace(/\/+$/, "").toLowerCase();
  const query = [...url.searchParams]
    .filter(([k]) => KEEP_PARAMS.has(k))
    .map(([k, v]) => `${k}=${v}`)
    .sort()
    .join("&");
  return host + path + (query ? `?${query}` : "");
}

// The same link can't be added twice, and a reopened issue can't add its card again
function assertNotOnPage(pageContent, url) {
  const key = linkKey(url);
  for (const [, raw] of pageContent.matchAll(/\shref="([^"#][^"]*)"/g)) {
    const href = raw.replace(/&amp;/g, "&");
    let existing;
    try {
      existing = new URL(href, "https://enogtyve.org/");
    } catch {
      continue;
    }
    if (["http:", "https:"].includes(existing.protocol) && linkKey(existing) === key) {
      throw new Error(`Allerede på siden: ${href}`);
    }
  }
}

function buildCard({ navn, url, beskrivelse, kategori }) {
  const parsed = parseUrl(url);
  const name = cleanText(navn);
  const desc = cleanText(beskrivelse);
  // A name or description made only of stripped characters (e.g. backticks) ends up empty
  if (!name || !desc) throw new Error("Navn eller beskrivelse er tom");
  // No logo: a hotlinked icon service would contact a third party on every visit.
  // The logo is added as a local file under /images/favicons/ before merging.
  // Cards in the NOSTR section have their own colour
  const cls = kategori === "NOSTR" ? "resource-card nostr-card" : "resource-card";

  return `            <a href="${safeHref(parsed)}" class="${cls}" target="_blank" rel="noopener noreferrer">
                <div class="resource-logo-wrap">
                </div>
                <span class="resource-name">${name}</span>
                <span class="resource-desc">${desc}</span>
            </a>`;
}

// The English page's suggest form lists every category as
// <option value="Danish name">English name</option>, so it maps a Danish
// category to the matching heading on the English page.
function englishCategory(enContent, kategori) {
  const select = enContent.match(/<select id="f-kategori">([\s\S]*?)<\/select>/);
  const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  if (select) {
    for (const [, value, label] of select[1].matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)) {
      if (decode(value) === kategori) return decode(label).trim();
    }
  }
  throw new Error(`Kategorien ${show(kategori)} findes ikke i den engelske formular i ${PAGES.en}`);
}

function insertCard(fileContent, kategori, card, file) {
  const escapedKategori = escapeRegex(kategori);

  // Find the category section, then find the closing </div> of resources-grid
  // by looking for the pattern: last </a> before </div>\n        </section>
  const sectionRegex = new RegExp(
    `(<h2>${escapedKategori}<\\/h2>[\\s\\S]*?<div class="resources-grid">)([\\s\\S]*?)(\\n        <\\/div>\\n    <\\/section>)`,
    "m"
  );

  if (!sectionRegex.test(fileContent)) {
    // Fallback: try with different whitespace
    const fallbackRegex = new RegExp(
      `(<h2>${escapedKategori}<\\/h2>[\\s\\S]*?<div class="resources-grid">)([\\s\\S]*?)(\\s*<\\/div>\\s*<\\/section>)`,
      "m"
    );
    if (!fallbackRegex.test(fileContent)) {
      throw new Error(`Kunne ikke finde kategorien ${show(kategori)} i ${file}`);
    }
    return fileContent.replace(fallbackRegex, (_, before, cards, closing) => {
      return `${before}${cards}\n${card}\n        ${closing.trim()}`;
    });
  }

  return fileContent.replace(sectionRegex, (_, before, cards, closing) => {
    return `${before}${cards}\n${card}${closing}`;
  });
}

// --- Main ---
function setOutputs(outputs) {
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      Object.entries(outputs).map(([k, v]) => `${k}=${v}\n`).join("")
    );
  }
}

function main() {
  const issueBody = process.env.ISSUE_BODY;
  if (!issueBody) {
    throw new Error("Mangler ISSUE_BODY miljøvariabel");
  }

  const { navn, url, kategori, beskrivelse, sprog } = parseIssueBody(issueBody);

  console.log("Parsed:");
  console.log({ navn, url, kategori, beskrivelse, sprog });

  if (!navn || !url || !kategori || !beskrivelse) {
    throw new Error("Et eller flere påkrævede felter mangler i issue-body");
  }

  const card = buildCard({ navn, url, beskrivelse, kategori });
  const da = readFileSync(PAGES.da, "utf-8");
  const en = readFileSync(PAGES.en, "utf-8");

  // Check both pages: a few cards link to a language version of the site
  // (mempool.space/da on the Danish page, mempool.space on the English one)
  const parsed = parseUrl(url);
  assertNotOnPage(da, parsed);
  assertNotOnPage(en, parsed);

  // Build both pages before writing either, so a failure leaves neither changed
  const updated = {
    da: insertCard(da, kategori, card, PAGES.da),
    en: insertCard(en, englishCategory(en, kategori), card, PAGES.en),
  };

  for (const lang of ["da", "en"]) {
    writeFileSync(PAGES[lang], updated[lang], "utf-8");
    console.log(`✅ Kort tilføjet til ${PAGES[lang]}`);
  }

  // Tell the workflow which page has the description in the wrong language
  const target = sprog === "en" ? "da" : "en";
  const outputs = {
    beskrivelse_sprog: sprog === "en" ? "engelsk" : "dansk",
    oversaet_til: target === "en" ? "engelsk" : "dansk",
    oversaet_fil: PAGES[target],
  };
  console.log(outputs);
  setOutputs(outputs);
}

// The reason for a failure also goes to the step output "fejl", so the
// workflow's failure comment on the issue can say why
try {
  main();
} catch (err) {
  // One line, so the text can't start another output
  const message = String(err?.message ?? err).replace(/\s+/g, " ").slice(0, 300);
  console.error(message);
  setOutputs({ fejl: message });
  process.exit(1);
}

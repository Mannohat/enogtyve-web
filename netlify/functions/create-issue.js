// The suggest form on both bookmarks pages posts here. Each accepted suggestion
// becomes a "ny-ressource" issue, which .github/workflows/ny-ressource-pr.yml
// turns into a PR.

const REPO = "Mannohat/enogtyve-web";
const LABEL = "ny-ressource";

// The categories in the form's <select id="f-kategori">, as the Danish option
// texts (the English page sends the same Danish values). This is the master list:
// keep the <select> on src/pages/da/faellesskab/bookmarks.astro and
// src/pages/en/community/bookmarks.astro and the dropdown in
// .github/ISSUE_TEMPLATE/ny-ressource.yml exactly in step with it. Each one must
// also be an <h2> on both pages, or the workflow can't place the card.
const CATEGORIES = [
  "Essentielt",
  "Lær om Bitcoin",
  "Bøger",
  "Tutorials",
  "Podcasts",
  "Film & dokumentarer",
  "Nyheder",
  "Blockchain",
  "Price tickers",
  "Wallets",
  "Hardware Wallets",
  "Lightning",
  "Liquid",
  "eCash",
  "Ark",
  "Node & Infrastruktur",
  "Køb Bitcoin",
  "Optjen Bitcoin",
  "Mining",
  "Konferencer",
  "Mød andre Bitcoiners",
  "Værktøjer",
  "Musik",
  "Kunst & kultur",
  "Underholdning",
  "Helbred og Velvære",
  "Handel",
  "Merch & shops",
  "Andre ressourcer",
  "NOSTR",
];

// The same limits as the maxlength attributes in the form
const MAX_LENGTHS = { navn: 120, url: 500, beskrivelse: 120 };

// At most this many suggestions per 24 hours, counted on GitHub, so a new IP
// address doesn't reset it. It stops requests sent one after another, not one
// parallel burst: each request counts before any of the others has created its
// issue, so they all get through. The workflow then makes at most about 5 PRs.
// Closing that gap needs Netlify's rateLimit (modern function format).
const DAILY_CAP = 10;

const GH_HEADERS = (token) => ({
  Authorization: "Bearer " + token,
  "Content-Type": "application/json",
  Accept: "application/vnd.github+json",
});

// Exact origins only: a substring test would also let look-alikes such as
// https://localhost.evil.example through
function isAllowedOrigin(header) {
  let o = "";
  try {
    o = new URL(header || "").origin;
  } catch {}
  return (
    o === "https://enogtyve.org" ||
    o === "https://www.enogtyve.org" ||
    /^https:\/\/deploy-preview-\d+--enogtyve\.netlify\.app$/.test(o) ||
    /^http:\/\/localhost:\d+$/.test(o)
  );
}

// The same rules as parseUrl() in .github/scripts/insert-resource.mjs (which
// checks again and is the real gate) and as checkUrl() in the form, so the visitor
// is told here instead of the workflow failing: https:// is added when the scheme
// is missing, then http(s) with a plain hostname (the parser decodes %-escapes in
// the host), no user:password part and no "__" (build-plugin placeholders).
// Spaces are refused too, so the URL line can't carry an @mention.
function parseUrl(s) {
  if (/\s/.test(s)) return null;
  const raw = /^[a-z][a-z0-9+.-]*:/i.test(s) ? s : "https://" + s;
  try {
    const u = new URL(raw);
    const ok =
      (u.protocol === "http:" || u.protocol === "https:") &&
      /^[a-z0-9.-]+$/.test(u.hostname) &&
      !u.username &&
      !u.password &&
      !u.href.includes("__");
    return ok ? u : null;
  } catch {
    return null;
  }
}

// Each field becomes one line, so a value cannot add its own "### ..." heading
// to the issue body (the workflow reads the fields by those headings). Backticks
// are removed before the checks, so a value of only backticks counts as empty and
// none can end the code span the name and description are put in.
const oneLine = (s) => s.replace(/`/g, "").replace(/\s+/g, " ").trim();

// Returns { fields } or { error } (the error text is what the form reacts to)
function validate(payload) {
  if (!payload || typeof payload !== "object") return { error: "Invalid JSON" };
  const { navn, url, kategori, beskrivelse } = payload;
  if (
    typeof navn !== "string" ||
    typeof url !== "string" ||
    typeof kategori !== "string" ||
    typeof beskrivelse !== "string"
  ) {
    return { error: "Missing fields" };
  }

  const fields = { navn: oneLine(navn), url: oneLine(url), kategori: oneLine(kategori), beskrivelse: oneLine(beskrivelse) };

  for (const key of ["navn", "url", "kategori", "beskrivelse"]) {
    if (!fields[key]) return { error: `${key} is required` };
    if (key in MAX_LENGTHS && fields[key].length > MAX_LENGTHS[key]) return { error: `${key} too long` };
  }

  if (!CATEGORIES.includes(fields.kategori)) return { error: "Invalid category" };

  const parsed = parseUrl(fields.url);
  if (!parsed) return { error: "Invalid URL" };
  fields.url = parsed.href;

  return { fields };
}

function buildIssue(fields, isEnglish) {
  // The heading tells .github/scripts/insert-resource.mjs which language the
  // description is written in
  const descHeading = isEnglish ? "Short description (in English)" : "Kort beskrivelse (på dansk)";
  const title = `[Ressource]: ${fields.navn}`.slice(0, 160);
  // Name and description go in code spans, where GitHub shows @mentions, links
  // and images as plain text. Not the URL and the category: the workflow reads
  // those as they are (and strips the backticks from the other two).
  const body = [
    "### Navn på ressourcen", "", "`" + fields.navn + "`", "",
    "### URL", "", fields.url, "",
    "### Kategori", "", fields.kategori, "",
    `### ${descHeading}`, "", "`" + fields.beskrivelse + "`",
  ].join("\n");
  return { title, body };
}

// Suggestions created in the 24 hours before now. The list also holds the bot
// PRs (they get the same label), which have a pull_request key.
function countRecent(items, now) {
  if (!Array.isArray(items)) return 0;
  return items.filter(
    (i) => i && typeof i === "object" && !("pull_request" in i) && now - Date.parse(i.created_at) < 24 * 60 * 60 * 1000
  ).length;
}

// Fails open (returns 0), so a GitHub hiccup here doesn't break the form
async function recentSuggestions(token) {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO}/issues?labels=${LABEL}&state=all&sort=created&direction=desc&per_page=30`,
      { headers: GH_HEADERS(token), signal: AbortSignal.timeout(5000) }
    );
    if (!res.ok) {
      console.error("GitHub", res.status, (await res.text().catch(() => "")).slice(0, 200));
      return 0;
    }
    return countRecent(await res.json(), Date.now());
  } catch (err) {
    console.error("GitHub", "issue list failed", String(err).slice(0, 200));
    return 0;
  }
}

export const handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  // CSRF: only the site itself may post. Browsers always send Origin on a POST;
  // Referer is used below for the language only.
  if (!isAllowedOrigin(event.headers["origin"])) {
    return { statusCode: 403, body: "Forbidden" };
  }

  // A plain HTML form can't send this content type to another site
  if (!(event.headers["content-type"] || "").toLowerCase().startsWith("application/json")) {
    return { statusCode: 415, body: "Unsupported Media Type" };
  }

  const token = process.env.GH_ISSUES_TOKEN;
  if (!token) {
    return { statusCode: 500, body: "Server misconfiguration" };
  }

  let payload;
  try {
    payload = JSON.parse(event.body);
  } catch {
    return { statusCode: 400, body: "Invalid JSON" };
  }

  const { fields, error } = validate(payload);
  if (error) return { statusCode: 400, body: error };

  // The description is in the language of the page the form was sent from. Pages
  // loaded before the form sent lang fall back to the page address in Referer.
  const lang = payload.lang;
  const referer = event.headers["referer"] || "";
  const isEnglish = lang === "en" || (lang !== "da" && /^https?:\/\/[^/]+\/en(\/|$)/.test(referer));

  if ((await recentSuggestions(token)) >= DAILY_CAP) {
    return {
      statusCode: 429,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
      body: isEnglish
        ? "We've had a lot of suggestions in the last day. Please try again tomorrow."
        : "Der er kommet mange forslag det sidste døgn. Prøv igen i morgen.",
    };
  }

  const { title, body } = buildIssue(fields, isEnglish);

  try {
    // The label is always set here, never taken from the request: without it the
    // issue would skip both the workflow and the daily cap above
    const res = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
      method: "POST",
      headers: GH_HEADERS(token),
      body: JSON.stringify({ title, body, labels: [LABEL] }),
    });

    if (!res.ok) {
      console.error("GitHub", res.status, (await res.text().catch(() => "")).slice(0, 200));
      return { statusCode: 502, body: "upstream error" };
    }
    return { statusCode: 200, body: "ok" };
  } catch (err) {
    console.error("GitHub", "create failed", String(err).slice(0, 200));
    return { statusCode: 502, body: "upstream error" };
  }
};

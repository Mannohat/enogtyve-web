/**
 * Single source of truth for Danish ↔ English page paths.
 *
 * The Danish site uses Danish slugs (/da/kom-igang/kob-bitcoin); the English site
 * uses English slugs (/en/get-started/buy-bitcoin). This map drives navigation
 * hrefs, the language switcher, and hreflang alternates so they all stay in sync.
 *
 * Keys/values are paths WITHOUT the /da or /en locale prefix.
 * Add an entry here the moment an English page is created.
 */
import { activityTail, familyActivities } from "../data/family-activities";

export const daToEn: Record<string, string> = {
  // Top level
  "/": "/",
  "/rabat": "/discounts",
  "/privatlivspolitik": "/privacypolicy",

  // Welcome
  "/velkommen/fud-facts": "/welcome/fud-facts",

  // Get started (kom-igang → get-started)
  "/kom-igang/guide": "/get-started/guide",
  "/kom-igang/kob-bitcoin": "/get-started/buy-bitcoin",
  "/kom-igang/optjen-bitcoin": "/get-started/earn-bitcoin",
  "/kom-igang/opbevaring-af-bitcoin": "/get-started/bitcoin-storage",
  "/kom-igang/hardware-wallets": "/get-started/hardware-wallets",
  "/kom-igang/seed-phrase": "/get-started/seed-phrase",
  "/kom-igang/bitcoin-software": "/get-started/bitcoin-software",
  "/kom-igang/privatliv-best-practice": "/get-started/privacy-best-practices",
  "/kom-igang/begreber-ord": "/get-started/terms-and-words",
  "/kom-igang/bitcoin-boeger-dansk": "/get-started/bitcoin-books-danish",

  // Learn (laer-mere → learn)
  "/laer-mere/bitcoin-blockchain": "/learn/bitcoin-blockchain",
  "/laer-mere/lightning": "/learn/lightning",
  "/laer-mere/lightning-wallets": "/learn/lightning-wallets",
  "/laer-mere/lightning-produkter-services": "/learn/lightning-products-and-services",
  "/laer-mere/liquid": "/learn/liquid",
  "/laer-mere/ecash": "/learn/ecash",
  "/laer-mere/ark": "/learn/ark",
  "/laer-mere/value4value": "/learn/value4value",
  "/laer-mere/bitcoin-og-din-forretning": "/learn/bitcoin-for-your-business",
  "/laer-mere/bitcoin-services-og-produkter": "/learn/bitcoin-products-and-services",
  "/laer-mere/quotes-dansk": "/learn/quotes",

  // Buidl (idevaerksted → buidl)
  "/idevaerksted/buidl": "/buidl",
  "/idevaerksted/3d-print": "/buidl/3d-prints",
  "/idevaerksted/3d-print/goldfish-kabinet": "/buidl/3d-prints/goldfish-case",
  "/idevaerksted/3d-print/noeglering": "/buidl/3d-prints/keychain",
  "/idevaerksted/3d-print/bogmaerke": "/buidl/3d-prints/bookmark",

  // Mining
  "/mining/mining-for-opvarmning": "/mining/mining-for-heating",
  "/mining/solo-mining": "/mining/solo-mining",
  "/mining/mempool-guide": "/mining/mempool-guide",

  // Explore (udforsk → explore)
  "/udforsk/udforsk": "/explore/explore",
  "/udforsk/moed-andre": "/explore/meet-people",
  "/udforsk/in-the-world": "/explore/communities-worldwide",
  "/udforsk/cirkulaere-okonomier": "/explore/circular-economies",
  "/udforsk/freecities": "/explore/free-cities",
  "/udforsk/konferencer": "/explore/conferences",
  "/udforsk/twentyoneworld": "/explore/twentyone-world",
  "/udforsk/nyheder": "/explore/news",

  // Community (faellesskab → community)
  "/faellesskab/bookmarks": "/community/bookmarks",
  "/faellesskab/initiativer-danmark": "/community/initiatives-denmark",
  "/faellesskab/familie": "/community/family",
  "/faellesskab/familie/kodehjul": "/community/family/code-wheel",
  // One page per home activity, paired from the slugs in family-activities.ts
  ...Object.fromEntries(familyActivities.map((a) => [activityTail(a, "da"), activityTail(a, "en")])),
  "/faellesskab/mediekit": "/community/media-kit",
  "/faellesskab/playliste": "/community/playlist",
  "/faellesskab/support": "/community/support",

  // Advisory (folder already English)
  "/advisory-services/raadgivning": "/advisory-services/advisory",

  // Podcasts & blog (indexes; individual posts handled by content collections)
  "/podcasts": "/podcasts",
  "/blog": "/blog",
  "/blog/penges-historie": "/blog/the-history-of-money",
  "/blog/hvad-er-bitcoin": "/blog/what-is-bitcoin",
  "/blog/en-verden-med-faldende-priser": "/blog/a-world-of-falling-prices",
  "/blog/bitcoin-mining-energiinfrastruktur": "/blog/bitcoin-mining-energy-infrastructure",
};

/** Reverse map: English path (no prefix) → Danish path (no prefix). */
export const enToDa: Record<string, string> = Object.fromEntries(
  Object.entries(daToEn).map(([da, en]) => [en, da]),
);

/** English tails that currently have a real translated page (drives hreflang). */
export const EN_LIVE = new Set<string>([
  "/", // homepage
  "/privacypolicy",
  // Get started
  "/get-started/guide",
  "/get-started/buy-bitcoin",
  "/get-started/earn-bitcoin",
  "/get-started/bitcoin-storage",
  "/get-started/hardware-wallets",
  "/get-started/seed-phrase",
  "/get-started/bitcoin-software",
  "/get-started/privacy-best-practices",
  "/get-started/terms-and-words",
  "/get-started/bitcoin-books-danish",
  // Learn
  "/learn/bitcoin-blockchain",
  "/learn/lightning",
  "/learn/lightning-wallets",
  "/learn/lightning-products-and-services",
  "/learn/liquid",
  "/learn/ecash",
  "/learn/ark",
  "/learn/value4value",
  "/learn/bitcoin-for-your-business",
  "/learn/bitcoin-products-and-services",
  "/learn/quotes",
  // Explore
  "/explore/explore",
  "/explore/meet-people",
  "/explore/communities-worldwide",
  "/explore/circular-economies",
  "/explore/free-cities",
  "/explore/conferences",
  "/explore/twentyone-world",
  "/explore/news",
  // Mining
  "/mining/mining-for-heating",
  "/mining/solo-mining",
  "/mining/mempool-guide",
  // Community
  "/community/bookmarks",
  "/community/initiatives-denmark",
  "/community/family",
  "/community/family/code-wheel",
  ...familyActivities.map((a) => activityTail(a, "en")),
  "/community/media-kit",
  "/community/playlist",
  "/community/support",
  // Misc
  "/welcome/fud-facts",
  "/buidl",
  "/buidl/3d-prints",
  "/buidl/3d-prints/goldfish-case",
  "/buidl/3d-prints/keychain",
  "/buidl/3d-prints/bookmark",
  "/advisory-services/advisory",
  "/discounts",
  // Blog & podcasts
  "/blog",
  "/podcasts",
  "/blog/the-history-of-money",
  "/blog/what-is-bitcoin",
  "/blog/a-world-of-falling-prices",
  "/blog/bitcoin-mining-energy-infrastructure",
]);

/**
 * Add the trailing slash to an internal page path ("/da/rabat" → "/da/rabat/",
 * "/da/x#y" → "/da/x/#y"). Pages are served at the slash URL, so a link without
 * it costs a 301. Leaves external URLs, "#…" anchors and file links (.pdf, .ics…) alone.
 */
export function withSlash(p: string): string {
  if (!p.startsWith("/") || p.startsWith("//")) return p;
  const i = p.search(/[?#]/);
  const path = i < 0 ? p : p.slice(0, i);
  const rest = i < 0 ? "" : p.slice(i);
  return /\/$|\.[a-z0-9]+$/i.test(path) ? p : `${path}/${rest}`;
}

/**
 * Resolve a Danish-prefixed path (e.g. "/da/kom-igang/kob-bitcoin") to the
 * correct path for `lang`, with a trailing slash. Falls back to the Danish path
 * when no English page exists yet, so navigation never 404s mid-migration.
 */
export function localizedHref(daHref: string, lang: "da" | "en"): string {
  if (lang === "da") return withSlash(daHref);
  // Look up the path without "#…"/"?…" and without a trailing slash
  const i = daHref.search(/[?#]/);
  const rest = i < 0 ? "" : daHref.slice(i);
  const tail = (i < 0 ? daHref : daHref.slice(0, i)).replace(/^\/da/, "").replace(/\/$/, "") || "/";
  const enTail = daToEn[tail];
  // Only route to English once the page is live; otherwise keep the Danish page
  // so navigation never 404s while the translation is in progress.
  if (!enTail || !EN_LIVE.has(enTail)) return withSlash(daHref);
  return withSlash(`${enTail === "/" ? "/en" : `/en${enTail}`}${rest}`);
}

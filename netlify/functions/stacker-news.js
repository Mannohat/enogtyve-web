// Netlify Function: returns the 4 latest posts from the ~bitcoin territory on
// Stacker News as [{ title, link, pubDate, author, domain }].
//
// link always points to the post's discussion page on stacker.news, never to
// the URL the poster chose, so visitors land where comments and moderation
// are visible. domain is the external site the post links to (plain text, or
// "" for text posts and non-https links).
//
// Caching: browsers keep the list for 5 minutes. Netlify's CDN keeps one
// shared copy for 15 minutes (and serves it while it refreshes in the
// background), so Stacker News and this function are called rarely.

function externalDomain(raw) {
  if (typeof raw !== "string" || !raw) return "";
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:") return "";
    return u.hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export const handler = async function () {
  try {
    const res = await fetch("https://stacker.news/api/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `{ items(sub: "bitcoin", limit: 4) {
          items { id title url createdAt user { name } }
        } }`,
      }),
      // Give up after 4 s so a hanging Stacker News can't keep the function running (and billed).
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`GraphQL ${res.status}`);
    const json = await res.json();
    const items = json?.data?.items?.items;
    if (!Array.isArray(items)) throw new Error("unexpected payload");
    const posts = items
      .filter((item) => Number.isSafeInteger(Number(item?.id)) && Number(item.id) > 0)
      .map((item) => ({
        title: item.title || "",
        link: `https://stacker.news/items/${Number(item.id)}`,
        pubDate: item.createdAt || "",
        author: item.user?.name || "",
        domain: externalDomain(item.url),
      }));
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=300",
        "Netlify-CDN-Cache-Control":
          "public, durable, s-maxage=900, stale-while-revalidate=600",
      },
      body: JSON.stringify(posts),
    };
  } catch (e) {
    console.error("stacker-news:", e.message);
    // 200 (not 5xx) so Netlify's CDN caches the failure for 30 s instead of
    // calling Stacker News on every visit during an outage. The homepage
    // treats anything that isn't a list as "could not load".
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store",
        "Netlify-CDN-Cache-Control": "public, max-age=30",
      },
      body: JSON.stringify({ error: "upstream unavailable" }),
    };
  }
};

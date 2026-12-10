// Netlify Function: returns the current BTC price in DKK as { dkk }.
// Server-side proxy so the browser never calls CoinGecko directly
// (avoids CORS + shared keyless rate limits).
//
// Optional: set a CoinGecko Demo API key as a Netlify env var named
// COINGECKO_DEMO_KEY. If present it's sent as the x-cg-demo-api-key header,
// which gives the dedicated 100 calls/min Demo quota instead of the
// throttled keyless pool. Works fine with no key too.
//
// Caching: browsers keep the price for 1 minute. Netlify's CDN keeps one
// shared copy for 5 minutes (and serves it while it refreshes in the
// background), so CoinGecko and this function are called about once every
// 5 minutes in total, however many tabs are open.

export const handler = async function () {
  const apiKey = process.env.COINGECKO_DEMO_KEY;

  const headers = { Accept: "application/json" };
  if (apiKey) headers["x-cg-demo-api-key"] = apiKey;

  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=dkk",
      // Give up after 4 s so a hanging CoinGecko can't keep the function running (and billed).
      { headers, signal: AbortSignal.timeout(4000) }
    );
    if (!res.ok) throw new Error(`CoinGecko ${res.status}`);

    const data = await res.json();
    const dkk = data?.bitcoin?.dkk;
    if (!Number.isFinite(dkk) || dkk <= 0) throw new Error("invalid payload");

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=60",
        "Netlify-CDN-Cache-Control":
          "public, durable, s-maxage=300, stale-while-revalidate=600",
      },
      body: JSON.stringify({ dkk }),
    };
  } catch (e) {
    console.error("btc-price:", e.message);
    // 200 (not 5xx) so Netlify's CDN caches the failure for 30 s instead of
    // calling CoinGecko on every visit during an outage. The clients treat
    // dkk: null as "no price".
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store",
        "Netlify-CDN-Cache-Control": "public, max-age=30",
      },
      body: JSON.stringify({ dkk: null, error: "upstream unavailable" }),
    };
  }
};

/**
 * Notify IndexNow (Bing, Yandex and others) of every URL in the LIVE sitemap.
 * Runs from .github/workflows/indexnow.yml after a production deploy, or manually: npm run indexnow
 */

// Public by design. Must match public/<key>.txt — to rotate, change both.
const KEY = "c9d6f9ca156695986ee066402234d00b";
const HOST = "www.thefinearch.com";
const ORIGIN = `https://${HOST}`;
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

/** GET with a few retries, in case the new deployment is still propagating. */
async function getText(url, check = () => true, attempts = 5) {
  let reason = "";
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetch(url, { redirect: "error", cache: "no-store", signal: AbortSignal.timeout(20_000) });
      const body = await res.text();
      if (res.ok && check(body)) return body;
      reason = res.ok ? "unexpected content" : `HTTP ${res.status}`;
    } catch (err) {
      reason = err.cause?.message ?? err.message;
    }
    if (i < attempts) await new Promise((r) => setTimeout(r, 15_000));
  }
  throw new Error(`Could not read ${url} (${reason})`);
}

const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

async function main() {
  await getText(KEY_LOCATION, (body) => body.trim() === KEY).catch((err) => {
    throw new Error(`IndexNow key file is not reachable on the live site. Nothing was submitted.\n${err.message}`);
  });

  const xml = await getText(`${ORIGIN}/sitemap.xml`);
  const urlList = [...new Set([...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => decode(m[1])))].filter((u) => URL.canParse(u) && new URL(u).host === HOST);
  if (urlList.length === 0) throw new Error(`No ${HOST} URLs found in the sitemap. Nothing was submitted.`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    signal: AbortSignal.timeout(30_000),
  });
  console.log(`IndexNow responded HTTP ${res.status} for ${urlList.length} URLs.`);
  if (res.status !== 200 && res.status !== 202) throw new Error(`Submission failed: ${await res.text()}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});

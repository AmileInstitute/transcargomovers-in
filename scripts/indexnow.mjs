/**
 * Tell Bing (and the other IndexNow engines: Yandex, Seznam, Naver) that pages are new or
 * changed. Bing's index feeds ChatGPT search and Microsoft Copilot, so this is the fastest
 * way to get fresh pages into AI answers.
 *
 * Run AFTER the site is live on www.transcargomovers.in:
 *   node scripts/indexnow.mjs            -> submits every URL in the live sitemap
 *   node scripts/indexnow.mjs /mohali /blog/some-post   -> submits only these paths
 *
 * The key file public/<KEY>.txt proves ownership; keep it deployed.
 */

const HOST = "www.transcargomovers.in";
const KEY = "d420ddd23b7411e9c8ce820ac927e12d";
const ORIGIN = `https://${HOST}`;

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => `${ORIGIN}${p.startsWith("/") ? p : `/${p}`}`);
} else {
  const xml = await fetch(`${ORIGIN}/sitemap.xml`).then((r) => r.text());
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&")).filter((u) => !/\.(webp|jpe?g|png)$/.test(u));
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
});

// 200 = accepted, 202 = accepted, key check pending. 403 = key file not found on the live site.
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
if (!res.ok) process.exitCode = 1;

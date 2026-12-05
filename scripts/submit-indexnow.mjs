import fs from "node:fs";
import path from "node:path";

const HOST = "visabildio.de";
const KEY = "a829b6a7b57a4b8ab97a0e59d2976bbe";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const manifestPath = path.join(process.cwd(), "data", "route-manifest.json");
const routes = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const urlList = routes.map((route) => `https://${HOST}${route}`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`IndexNow response: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
console.log(`Submitted ${urlList.length} URLs to IndexNow.`);

const fs = require("fs");
const path = require("path");
const fp = path.join(__dirname, "../blog/quel-forfait-shopify-choisir/index.html");
const h = fs.readFileSync(fp, "utf8");
const m = h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
JSON.parse(m[1]);
console.log("json-ld ok");
const t = (h.match(/<title[^>]*>([^<]+)/) || [])[1];
const d = (h.match(/name="description"[^>]*content="([^"]+)/) || [])[1];
console.log("title", t.length, t);
console.log("desc", d.length);
const h1 = (h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
console.log("h1", h1);
const h2 = [...h.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((x) =>
  x[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
);
console.log("h2 count", h2.length, h2);

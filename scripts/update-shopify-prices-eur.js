/**
 * Align Shopify plan prices: official USD → EUR (~0.895, 2026-11-02).
 * Monthly: Basic 35, Grow 94, Advanced 357, Plus ~2060
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const files = [
  "blog/quel-forfait-shopify-choisir/index.html",
  "blog/tarif-site-shopify-2026/index.html",
  "blog/comparatif-shopify-wix-prestashop-2026/index.html",
  "blog/index.html",
  "shopify/index.html",
  "index.html",
  "faq/index.html",
  "creation-site-internet-auch/index.html",
  "assets/i18n-en.js"
];

const pairs = [
  ["Basic 33 €", "Basic 35 €"],
  ["Basic €33", "Basic €35"],
  ["€33/month", "€35/month"],
  ["€33/mois", "€35/mois"],
  ["33&nbsp;€/mois", "35&nbsp;€/mois"],
  ["33 €/mois", "35 €/mois"],
  [">33 €</", ">35 €</"],
  ["<strong>33 €</strong>", "<strong>35 €</strong>"],
  ["Grow 88 €", "Grow 94 €"],
  ["Grow €88", "Grow €94"],
  ["€88/month", "€94/month"],
  ["88&nbsp;€/mois", "94&nbsp;€/mois"],
  ["88 €/mois", "94 €/mois"],
  [">88 €</", ">94 €</"],
  ["<strong>88 €</strong>", "<strong>94 €</strong>"],
  ["Advanced 384 €", "Advanced 357 €"],
  ["Advanced €384", "Advanced €357"],
  ["€384/month", "€357/month"],
  ["384&nbsp;€/mois", "357&nbsp;€/mois"],
  ["384 €/mois", "357 €/mois"],
  ["à <strong>384&nbsp;€/mois</strong>", "à <strong>357&nbsp;€/mois</strong>"],
  ["to <strong>€384/month</strong>", "to <strong>€357/month</strong>"],
  [">384 €</", ">357 €</"],
  ["<strong>384 €</strong>", "<strong>357 €</strong>"],
  ["2&nbsp;100&nbsp;€", "2&nbsp;060&nbsp;€"],
  ["2 100 €", "2 060 €"],
  ["€2,100", "€2,060"],
  ["à partir de 2 100", "à partir de 2 060"],
  ["from €2,100", "from €2,060"],
  ["(33 €, 88 €, 384 €)", "(35 €, 94 €, 357 €)"],
  ["Basic 33 €, Grow 88 €, Advanced 384 €, Plus à partir de 2 100 €", "Basic 35 €, Grow 94 €, Advanced 357 €, Plus à partir de 2 060 €"],
  ["Basic €33, Grow €88, Advanced €384/month", "Basic €35, Grow €94, Advanced €357/month"],
  ["Basic 33 €, Grow 88 €, Advanced 384 €/mois", "Basic 35 €, Grow 94 €, Advanced 357 €/mois"],
  ["~33&nbsp;€", "~35&nbsp;€"],
  ["(~33&nbsp;€)", "(~35&nbsp;€)"],
  ["(~€33)", "(~€35)"]
];

for (const rel of files) {
  const fp = path.join(root, rel);
  let s = fs.readFileSync(fp, "utf8");
  let n = 0;
  for (const [from, to] of pairs) {
    if (!s.includes(from)) continue;
    const parts = s.split(from);
    n += parts.length - 1;
    s = parts.join(to);
  }
  if (n) {
    fs.writeFileSync(fp, s);
    console.log("updated", rel, "(" + n + ")");
  } else {
    console.log("no change", rel);
  }
}

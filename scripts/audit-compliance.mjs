#!/usr/bin/env node
/**
 * Audit SEO, GEO, Conformité Amazon Partenaires & Anti-SpamBrain sur le DOM statique `out/` (lecoindelair.com).
 * Exclut les scripts RSC (`self.__next_f.push`) pour inspecter le vrai DOM rendu.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const DOMAIN = "https://lecoindelair.com";
const OTHER_NETWORK_SITES = [
  "coin-creatif.com",
  "tonideecadeau.com",
  "grain-et-tasse.com",
  "teletravail-confort.com",
  "lecoindusommeil.com",
  "hydraclair.com",
  "verifmoteur.com",
  "codes-de-parrainages.com",
];

const errors = [];
const warnings = [];

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walk(full));
    else results.push(full);
  }
  return results;
}

function decodeHtml(str = "") {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&apos;|&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function stripNextScripts(html) {
  return html.replace(/<script\b(?![^>]*type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/gi, "");
}

function stripAllScriptsAndStyles(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
}

if (!fs.existsSync(OUT_DIR)) {
  console.error("❌ Dossier out/ introuvable. Lancez d'abord le build.");
  process.exit(1);
}

const products = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/products.json"), "utf8"));
const guides = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/guides.json"), "utf8"));
const productSlugs = new Set(products.map((p) => p.slug));

// 1. robots.txt, sitemap.xml, llms.txt, llms-full.txt
const robotsPath = path.join(OUT_DIR, "robots.txt");
if (!fs.existsSync(robotsPath)) {
  errors.push("robots.txt manquant dans out/");
} else {
  const robotsTxt = fs.readFileSync(robotsPath, "utf8");
  for (const bot of ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot"]) {
    if (!robotsTxt.includes(bot)) errors.push(`robots.txt ne mentionne pas ${bot}`);
  }
  if (!robotsTxt.includes(`Sitemap: ${DOMAIN}/sitemap.xml`)) {
    errors.push("robots.txt ne contient pas la directive Sitemap attendue");
  }
}

const sitemapPath = path.join(OUT_DIR, "sitemap.xml");
let sitemapUrls = [];
if (!fs.existsSync(sitemapPath)) {
  errors.push("sitemap.xml manquant dans out/");
} else {
  const sm = fs.readFileSync(sitemapPath, "utf8");
  sitemapUrls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!sitemapUrls.includes(`${DOMAIN}/`)) {
    errors.push("sitemap.xml ne contient pas l'URL d'accueil avec / final");
  }
  for (const url of sitemapUrls) {
    const slug = url.replace(`${DOMAIN}/`, "").replace(/\/$/, "");
    if (productSlugs.has(slug)) {
      errors.push(`Fiche produit noindex présente dans sitemap.xml : ${url}`);
    }
    if (url.endsWith("/mentions-legales")) {
      errors.push(`Page mentions-legales présente dans sitemap.xml : ${url}`);
    }
  }
}

const llmsPath = path.join(OUT_DIR, "llms.txt");
const llmsFullPath = path.join(OUT_DIR, "llms-full.txt");
if (!fs.existsSync(llmsPath)) errors.push("llms.txt manquant dans out/");
else if (fs.statSync(llmsPath).size > 15360) warnings.push(`llms.txt > 15 Ko`);
if (!fs.existsSync(llmsFullPath)) errors.push("llms-full.txt manquant dans out/");

// 2. Auditer 100 % des HTML de out/
const htmlFiles = walk(OUT_DIR).filter((f) => f.endsWith(".html"));
const titlesSeen = new Map();
const descsSeen = new Map();
const h1sSeen = new Map();
let productNoindexCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(OUT_DIR, file);
  if (rel === "404.html" || rel === "_not-found.html" || rel.startsWith("_not-found/")) continue;

  const rawHtml = fs.readFileSync(file, "utf8");
  const domHtml = stripNextScripts(rawHtml);
  const visibleHtml = stripAllScriptsAndStyles(rawHtml);
  const visibleText = decodeHtml(visibleHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());

  if (!rawHtml.includes("data-site") || !rawHtml.includes("outcliq_ignore")) {
    errors.push(`[Tracker] Absent sur ${rel}`);
  }
  if (!/<html[^>]+lang="fr"/i.test(rawHtml)) {
    errors.push(`[HTML] <html lang="fr"> absent sur ${rel}`);
  }
  if (/fonts\.googleapis\.com/i.test(domHtml)) {
    errors.push(`[Perf] Lien bloquant fonts.googleapis.com sur ${rel}`);
  }

  for (const netSite of OTHER_NETWORK_SITES) {
    if (domHtml.toLowerCase().includes(netSite)) {
      errors.push(`[Anti-PBN] Mention/lien vers ${netSite} sur ${rel}`);
    }
  }
  if (/contact\.nacoaching@gmail\.com/i.test(domHtml)) {
    errors.push(`[Anti-PBN] Gmail partagé sur ${rel}`);
  }
  if (/David Mercier/i.test(visibleText)) {
    errors.push(`[E-E-A-T] Ancien auteur fantôme "David Mercier" présent sur ${rel}`);
  }

  // Amazon compliance (ignorer coût électrique < 1 € type 0,20 €/kWh ou 0,60 € par jour)
  const exactPrices = (visibleText.match(/\b\d+[,.]\d{2}\s?€/g) || []).filter((p) => {
    const val = parseFloat(p.replace(",", "."));
    return val >= 2;
  });
  if (exactPrices.length > 0) {
    errors.push(`[Amazon] Prix exact produit détecté sur ${rel}: ${exactPrices.slice(0, 3).join(", ")}`);
  }
  const starRatings = visibleText.match(/\b[1-5][,.]\d\s?\/\s?5\b|\b\d+[,.]\d\s?\/\s?10\b/g);
  if (starRatings) {
    errors.push(`[Amazon] Note chiffrée détectée sur ${rel}: ${starRatings.slice(0, 3).join(", ")}`);
  }
  if (/Amazon Prime|livraison rapide|retour sous 30 jours/i.test(visibleText)) {
    errors.push(`[Amazon] Promesse livraison/Prime détectée sur ${rel}`);
  }
  if (/media-amazon\.com|images-amazon\.com|ssl-images-amazon\.com|images\.unsplash\.com/i.test(domHtml)) {
    errors.push(`[Médias] URL image Amazon ou Unsplash sur ${rel}`);
  }
  if (/\[CHECK\]/.test(visibleText)) {
    errors.push(`[Qualité] Marqueur [CHECK] sur ${rel}`);
  }

  // Affiliate links rel check
  const anchorTags = domHtml.match(/<a\b[^>]*>/gi) || [];
  for (const tag of anchorTags) {
    if (/amazon\.fr|amzn\.to|link\.amazon/i.test(tag)) {
      if (!/target="_blank"/i.test(tag) || !/rel="[^"]*nofollow[^"]*"/i.test(tag) || !/rel="[^"]*sponsored[^"]*"/i.test(tag)) {
        errors.push(`[Amazon] Lien affilié sans target/_blank + nofollow sponsored sur ${rel}`);
      }
    }
  }

  const pageSlug = rel.replace(/\/index\.html$/, "").replace(/\.html$/, "");
  const isProductPage = productSlugs.has(pageSlug);
  const robotsMeta = (domHtml.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/i) || [])[1] || "";

  if (isProductPage) {
    if (!robotsMeta.includes("noindex") || !robotsMeta.includes("follow")) {
      errors.push(`[Noindex] Fiche produit ${rel} n'est pas en noindex,follow`);
    } else {
      productNoindexCount++;
    }
  }
  if (pageSlug === "mentions-legales" && (!robotsMeta.includes("noindex") || !robotsMeta.includes("follow"))) {
    errors.push(`[Légal] mentions-legales n'est pas en noindex,follow`);
  }

  // JSON-LD check
  const ldScripts = [...domHtml.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of ldScripts) {
    try {
      const parsed = JSON.parse(m[1]);
      const nodes = parsed["@graph"] ? parsed["@graph"] : [parsed];
      for (const node of nodes) {
        const t = node["@type"];
        if (t === "Product") errors.push(`[JSON-LD] Schema "@type": "Product" interdit/nu sur ${rel}`);
        if (t === "AggregateRating" || t === "Review" || t === "HowTo") {
          errors.push(`[JSON-LD] Schema interdit "${t}" sur ${rel}`);
        }
      }
    } catch {
      errors.push(`[JSON-LD] JSON invalide sur ${rel}`);
    }
  }

  // HTML structure
  const h1Matches = [...visibleHtml.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) errors.push(`[HTML] ${h1Matches.length} <h1> sur ${rel}`);
  const mainMatches = visibleHtml.match(/<main\b/gi) || [];
  if (mainMatches.length !== 1) errors.push(`[HTML] ${mainMatches.length} <main> sur ${rel}`);

  const headings = [...visibleHtml.matchAll(/<h([1-6])\b/gi)].map((x) => Number(x[1]));
  for (let i = 1; i < headings.length; i++) {
    if (headings[i] - headings[i - 1] > 1) {
      errors.push(`[Hn] Saut H${headings[i - 1]} -> H${headings[i]} sur ${rel}`);
      break;
    }
  }

  if (!robotsMeta.includes("noindex")) {
    const titleMatch = domHtml.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch ? decodeHtml(titleMatch[1].trim()) : "";
    const descMatch = domHtml.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
    const desc = descMatch ? decodeHtml(descMatch[1].trim()) : "";

    if ((title.match(/Le Coin de l'Air/g) || []).length > 1) {
      errors.push(`[Title] Double suffixe de marque sur ${rel}: "${title}"`);
    }
    if (title.length > 65) warnings.push(`[Title] > 65 car. (${title.length}) sur ${rel}: "${title}"`);
    if (titlesSeen.has(title)) errors.push(`[Title] Doublon "${title}" sur ${rel}`);
    else if (title) titlesSeen.set(title, rel);

    if (!desc) errors.push(`[Meta] Description manquante sur ${rel}`);
    else if (descsSeen.has(desc)) errors.push(`[Meta] Doublon description sur ${rel}`);
    else descsSeen.set(desc, rel);

    if (h1Matches.length === 1) {
      const h1Text = decodeHtml(h1Matches[0][1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
      if (h1sSeen.has(h1Text)) errors.push(`[H1] Doublon H1 "${h1Text}" sur ${rel}`);
      else h1sSeen.set(h1Text, rel);
    }
  }
}

for (const g of guides) {
  const words = (g.content || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().split(" ").length;
  if (words < 900) errors.push(`[Guides] Guide trop court (${words} mots < 900) : ${g.slug}`);
}

console.log("\n=== AUDIT COMPLIANCE LE COIN DE L'AIR (out/) ===");
console.log(`• Pages HTML analysées       : ${htmlFiles.length}`);
console.log(`• URLs dans sitemap.xml      : ${sitemapUrls.length}`);
console.log(`• Fiches produits noindex    : ${productNoindexCount} / ${products.length}`);
console.log(`• Guides totaux              : ${guides.length}`);
console.log(`• Avertissements             : ${warnings.length}`);
console.log(`• Erreurs bloquantes/crit.   : ${errors.length}`);

if (warnings.length > 0) {
  console.log("\n⚠️ Avertissements :");
  warnings.forEach((w) => console.log("  -", w));
}
if (errors.length > 0) {
  console.log("\n❌ Erreurs :");
  errors.forEach((e) => console.log("  -", e));
  process.exit(1);
}
console.log("\n✅ 0 erreur détectée sur 100 % du DOM statique out/ !\n");

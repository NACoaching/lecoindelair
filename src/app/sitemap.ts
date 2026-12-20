import { MetadataRoute } from "next";
import { products, guides, categories } from "@/lib/data";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain;

  const parseDate = (d?: string): Date => (d ? new Date(d) : new Date("2026-11-28"));

  const latestGuideDate = guides.reduce((max, g) => {
    const d = parseDate(g.updatedAt || g.publishedAt);
    return d > max ? d : max;
  }, new Date("2026-11-28"));

  const latestProductDate = products.reduce((max, p) => {
    const d = parseDate(p.updatedAt);
    return d > max ? d : max;
  }, new Date("2026-11-20"));

  const siteLastMod = latestGuideDate > latestProductDate ? latestGuideDate : latestProductDate;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: siteLastMod,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/trouver-mon-appareil`,
      lastModified: latestProductDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: latestGuideDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/a-propos`,
      lastModified: new Date("2026-12-20"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date("2026-12-19"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: parseDate(g.updatedAt || g.publishedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => {
    const catDates = [
      ...products.filter((p) => p.categorySlug === c.slug).map((p) => parseDate(p.updatedAt)),
      ...guides.filter((g) => g.categorySlug === c.slug).map((g) => parseDate(g.updatedAt || g.publishedAt)),
    ];
    const catLastMod = catDates.reduce((max, d) => (d > max ? d : max), siteLastMod);
    return {
      url: `${baseUrl}/categorie/${c.slug}`,
      lastModified: catLastMod,
      changeFrequency: "weekly",
      priority: 0.75,
    };
  });

  // Les 38 fiches produits unitaires restent accessibles pour l'UX (noindex, follow)
  // mais sont volontairement exclues du sitemap.xml pour concentrer le budget de crawl
  // sur les guides, les rayons et l'outil interactif.
  return [...staticPages, ...guidePages, ...categoryPages];
}

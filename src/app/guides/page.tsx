import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import {
  BookOpen,
  ArrowRight,
  Clock,
  Sparkles,
  Droplets,
  Activity,
  Wind,
  ShieldCheck,
  Fan,
  Award,
} from "lucide-react";
import { guides, categories, getProductBySlug } from "@/lib/data";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Guides d'Achat & Comparatifs Climat 2026",
  description:
    "Comparatifs et guides pratiques pour assainir votre maison : déshumidificateurs, séchage du linge, hygromètres connectés, anti-moisissures et HEPA.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/guides`,
  },
  openGraph: {
    title: `Guides d'Achat & Comparatifs Climat 2026 | ${SITE_CONFIG.name}`,
    description:
      "Comparatifs et guides pratiques pour assainir votre maison : déshumidificateurs, séchage du linge, hygromètres connectés, anti-moisissures et HEPA.",
    url: `${SITE_CONFIG.domain}/guides`,
    siteName: SITE_CONFIG.name,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}/og-default.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Guides d'Achat & Comparatifs Climat 2026 | ${SITE_CONFIG.name}`,
    description:
      "Comparatifs et guides pratiques pour assainir votre maison : déshumidificateurs, séchage du linge, hygromètres connectés et anti-moisissures.",
    images: [`${SITE_CONFIG.domain}/og-default.jpg`],
  },
};

export default function GuidesPage() {
  const getCategoryTheme = (slug: string) => {
    switch (slug) {
      case "deshumidificateurs-air":
        return {
          icon: Droplets,
          name: "Déshumidificateurs",
          badgeBg: "bg-sky-100 text-[#0369a1] border-sky-300",
          accentBorder: "hover:border-sky-500",
        };
      case "diagnostic-humidite":
        return {
          icon: Activity,
          name: "Mesure & Diagnostic",
          badgeBg: "bg-slate-100 text-slate-800 border-slate-300",
          accentBorder: "hover:border-slate-500",
        };
      case "sechage-linge-dressing":
        return {
          icon: Wind,
          name: "Séchage Linge & Dressing",
          badgeBg: "bg-cyan-100 text-cyan-900 border-cyan-300",
          accentBorder: "hover:border-cyan-500",
        };
      case "anti-moisissures-traitement":
        return {
          icon: ShieldCheck,
          name: "Anti-Moisissures & Murs",
          badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-300",
          accentBorder: "hover:border-emerald-500",
        };
      case "purificateurs-air-spores":
        return {
          icon: Fan,
          name: "Purificateurs HEPA",
          badgeBg: "bg-indigo-100 text-indigo-900 border-indigo-300",
          accentBorder: "hover:border-indigo-500",
        };
      default:
        return {
          icon: Droplets,
          name: "Climat Intérieur",
          badgeBg: "bg-sky-100 text-[#0369a1] border-sky-300",
          accentBorder: "hover:border-sky-500",
        };
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Hero Banner: Ambiance Air Pur & Climat */}
      <div className="rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-[#f0f9ff] via-[#f8fafc] to-[#e0f2fe] p-7 sm:p-12 border-2 border-[#bae6fd] shadow-[0_16px_40px_-10px_rgba(2,132,199,0.15)] relative overflow-hidden text-[#0f172a]">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#0369a1] text-xs font-bold border border-[#bae6fd] shadow-xs">
            <BookOpen className="w-3.5 h-3.5 text-[#0284c7]" />
            <span>Bibliothèque d&apos;Assainissement 2026</span>
          </div>

          <h1 className="titre text-3xl sm:text-5xl font-bold text-[#0f172a] tracking-tight leading-tight">
            Les Guides d&apos;Achat &amp; Protocoles Climat Intérieur.
          </h1>

          <p className="text-sm sm:text-base text-[#334155] leading-relaxed font-normal">
            Pour chaque problème d&apos;humidité, nous comparons les technologies réelles, vérifions la tolérance au froid et vous orientons vers la solution au meilleur rapport efficacité/prix.
          </p>

          {/* Quick jump pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {categories.map((cat) => {
              const theme = getCategoryTheme(cat.slug);
              const Icon = theme.icon;
              return (
                <Link
                  key={cat.id}
                  href={`/categorie/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-[#0f172a] border border-[#e2e8f0] hover:border-[#0284c7] hover:text-[#0284c7] transition-colors shadow-xs"
                >
                  <Icon className="w-3.5 h-3.5 text-[#0284c7]" />
                  <span>{cat.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <AffiliateDisclaimer />

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {guides.map((guide) => {
          const theme = getCategoryTheme(guide.categorySlug);
          const Icon = theme.icon;
          const starProd = guide.starProductSlug ? getProductBySlug(guide.starProductSlug) : null;

          return (
            <article
              key={guide.id}
              className={`bg-white rounded-[2rem] border-2 border-[#e2e8f0] overflow-hidden flex flex-col justify-between group transition-all duration-300 shadow-xs hover:shadow-lg hover:shadow-sky-900/10 ${theme.accentBorder}`}
            >
              <div>
                {/* Feature Image with Badges */}
                <div className="relative w-full h-52 bg-slate-100 overflow-hidden">
                  <Image
                    src={guide.featuredImageUrl}
                    alt={guide.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5 border ${theme.badgeBg}`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{theme.name}</span>
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#0f172a]/85 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#38bdf8]" />
                    <span>{guide.readingTime}</span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h2 className="titre font-bold text-lg text-[#0f172a] group-hover:text-[#0284c7] transition-colors leading-snug">
                    <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed line-clamp-3">
                    {guide.excerpt}
                  </p>

                  {/* Star product spotlight pill */}
                  {starProd && (
                    <div className="p-3 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] flex items-center gap-3 mt-4">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-white border border-[#e2e8f0]">
                        <Image
                          src={starProd.imageUrl}
                          alt={starProd.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#0369a1] flex items-center gap-1">
                          <Award className="w-3 h-3 text-[#0284c7]" />
                          <span>Recommandé :</span>
                        </div>
                        <div className="text-xs font-bold text-[#0f172a] truncate">
                          {starProd.title}
                        </div>
                        <div className="text-[10px] text-[#64748b]">
                          {starProd.priceIndication}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="pt-4 border-t border-[#e2e8f0] flex items-center justify-between">
                  <span className="text-[11px] text-[#64748b] font-semibold">
                    {guide.featuredProductSlugs && guide.featuredProductSlugs.length > 0
                      ? `${guide.featuredProductSlugs.length} modèles analysés`
                      : "Dossier 100 % éditorial"}
                  </span>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="text-xs font-bold text-[#0284c7] flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Lire le guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

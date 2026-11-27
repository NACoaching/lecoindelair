import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  Droplets,
  Activity,
  Wind,
  ShieldCheck,
  Fan,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Flame,
  HelpCircle,
  Star,
} from "lucide-react";
import { products, guides, categories } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";
import CraftDoodles from "@/components/CraftDoodles";

export default function HomePage() {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Droplets":
        return <Droplets className="w-5 h-5" />;
      case "Activity":
        return <Activity className="w-5 h-5" />;
      case "Wind":
        return <Wind className="w-5 h-5" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5" />;
      case "Fan":
        return <Fan className="w-5 h-5" />;
      default:
        return <Droplets className="w-5 h-5" />;
    }
  };

  const getCategoryStyles = (slug: string) => {
    switch (slug) {
      case "deshumidificateurs-air":
        return {
          cardBg: "bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD]/60",
          border: "border-sky-200/90 hover:border-sky-500",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(2,132,199,0.22)]",
          pillBg: "bg-[#0369a1] text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-[#0369a1] to-[#0284c7] text-white shadow-md shadow-sky-900/25",
          tag: "01 / DÉSHUMIDIFICATEURS",
          accentColor: "#0284c7",
          arrowHover: "group-hover:text-[#0284c7]",
          toolsCount: "Compresseur, adsorption zéolithe & caves froides",
        };
      case "diagnostic-humidite":
        return {
          cardBg: "bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0]/80",
          border: "border-slate-200/90 hover:border-slate-400",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(71,85,105,0.22)]",
          pillBg: "bg-[#334155] text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-[#334155] to-[#475569] text-white shadow-md shadow-slate-900/25",
          tag: "02 / DIAGNOSTIC & MESURE",
          accentColor: "#334155",
          arrowHover: "group-hover:text-[#334155]",
          toolsCount: "Hygromètres connectés Bluetooth & humidimètres",
        };
      case "sechage-linge-dressing":
        return {
          cardBg: "bg-gradient-to-br from-[#ECFEFF] via-[#CFFAFE] to-[#A5F3FC]/60",
          border: "border-cyan-200/90 hover:border-cyan-500",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(6,182,212,0.22)]",
          pillBg: "bg-[#0891b2] text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-[#0891b2] to-[#06b6d4] text-white shadow-md shadow-cyan-900/25",
          tag: "03 / SÉCHAGE & DRESSING",
          accentColor: "#0891b2",
          arrowHover: "group-hover:text-[#0891b2]",
          toolsCount: "Étendoirs chauffants & sachets de silice régénérables",
        };
      case "anti-moisissures-traitement":
        return {
          cardBg: "bg-gradient-to-br from-[#F0FDF4] via-[#DCFCE7] to-[#BBF7D0]/60",
          border: "border-emerald-200/90 hover:border-emerald-500",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(16,185,129,0.22)]",
          pillBg: "bg-[#047857] text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-[#047857] to-[#10b981] text-white shadow-md shadow-emerald-900/25",
          tag: "04 / ANTI-MOISISSURES",
          accentColor: "#047857",
          arrowHover: "group-hover:text-[#047857]",
          toolsCount: "Fongicides sans chlore & peintures thermiques",
        };
      case "purificateurs-air-spores":
        return {
          cardBg: "bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#C7D2FE]/60",
          border: "border-indigo-200/90 hover:border-indigo-500",
          hoverShadow: "hover:shadow-[0_16px_32px_-8px_rgba(99,102,241,0.22)]",
          pillBg: "bg-[#4338ca] text-white shadow-xs",
          iconBg: "bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white shadow-md shadow-indigo-900/25",
          tag: "05 / PURIFICATEURS HEPA",
          accentColor: "#4338ca",
          arrowHover: "group-hover:text-[#4338ca]",
          toolsCount: "Filtres True HEPA H13 & combinés 2-en-1",
        };
      default:
        return {
          cardBg: "bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE]",
          border: "border-sky-200 hover:border-sky-400",
          hoverShadow: "hover:shadow-md",
          pillBg: "bg-[#0284c7] text-white shadow-xs",
          iconBg: "bg-[#0284c7] text-white",
          tag: "RAYON",
          accentColor: "#0284c7",
          arrowHover: "group-hover:text-[#0284c7]",
          toolsCount: "Matériel d'air sain",
        };
    }
  };

  return (
    <div className="space-y-16 pb-16 relative">
      {/* Autocollants / Doodles SVG sur les côtés */}
      <CraftDoodles />

      {/* ================= HERO SECTION ================= */}
      <section className="relative px-4 sm:px-6 pt-10 sm:pt-16 pb-12 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f0f9ff] text-[#0284c7] text-xs font-bold uppercase tracking-wider mb-6 border border-[#bae6fd] shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#0284c7]" />
          <span>Le Guide Climat Intérieur, Déshumidificateurs &amp; Air Sain 2026</span>
        </div>

        <h1 className="titre text-4xl sm:text-6xl font-extrabold text-[#0f172a] tracking-tight leading-[1.15] max-w-4xl mx-auto">
          Assainir son intérieur, éliminer l&apos;humidité et respirer un{" "}
          <span className="text-[#0284c7] underline decoration-[#bae6fd] decoration-wavy underline-offset-8">
            air purifié
          </span>
          .
        </h1>

        <p className="mt-6 text-sm sm:text-base text-[#334155] max-w-2xl mx-auto leading-relaxed">
          Comparatifs indépendants, bancs d&apos;essai de déshumidificateurs à compresseur et adsorption, hygromètres de précision et protocoles anti-moisissures sans chlore pour préserver votre logement durablement.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/trouver-mon-appareil"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#0369a1] via-[#0284c7] to-[#0ea5e9] text-white text-sm font-bold shadow-md hover:brightness-105 active:scale-95 transition-all group"
          >
            <Sparkles className="w-4 h-4 text-[#bae6fd] group-hover:rotate-12 transition-transform" />
            <span>Diagnostic IA : Trouver mon Appareil</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#rayons"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0f172a] text-sm font-bold border border-[#e2e8f0] hover:bg-[#f8fafc] shadow-2xs transition-colors"
          >
            <span>Explorer les 5 Rayons</span>
          </a>
        </div>

        {/* Reassurance pills */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
          <div className="p-3.5 rounded-2xl bg-white border border-[#e2e8f0] shadow-2xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span className="text-xs font-semibold text-[#334155]">Zéro Givre sous 12°C</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-[#e2e8f0] shadow-2xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span className="text-xs font-semibold text-[#334155]">Silence Nocturne &lt; 38 dB</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-[#e2e8f0] shadow-2xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span className="text-xs font-semibold text-[#334155]">Vérification Débits Réels</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-[#e2e8f0] shadow-2xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span className="text-xs font-semibold text-[#334155]">100% Impartial &amp; Indépendant</span>
          </div>
        </div>
      </section>

      {/* ================= SECTION RAYONS ================= */}
      <section id="rayons" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
              Nos Rayons Thématiques
            </span>
            <h2 className="titre text-2xl sm:text-4xl font-bold text-[#0f172a] mt-1">
              Les 5 Rayons d&apos;Assainissement de l&apos;Habitat
            </h2>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284c7] hover:text-[#0369a1] transition-colors"
          >
            <span>Consulter tous les guides comparatifs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category) => {
            const styles = getCategoryStyles(category.slug);
            const prodsInCat = products.filter((p) => p.categorySlug === category.slug);

            return (
              <Link
                key={category.id}
                href={`/categorie/${category.slug}`}
                className={`group relative rounded-3xl p-6 sm:p-7 border-2 ${styles.cardBg} ${styles.border} ${styles.hoverShadow} transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden shadow-sm`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${styles.pillBg}`}>
                      {styles.tag}
                    </span>
                    <div className={`w-9 h-9 rounded-2xl ${styles.iconBg} flex items-center justify-center`}>
                      {getCategoryIcon(category.icon)}
                    </div>
                  </div>

                  <h3 className="titre text-xl font-bold text-[#0f172a] group-hover:text-[#0284c7] transition-colors">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-xs text-[#334155] leading-relaxed line-clamp-2">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/5 flex items-center justify-between text-xs font-bold">
                  <span className="text-[#64748b]">
                    {prodsInCat.length} modèles analysés
                  </span>
                  <span className={`inline-flex items-center gap-1 text-[#0284c7] group-hover:translate-x-1 transition-transform`}>
                    <span>Découvrir</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= SECTION QUIZ CTA ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-[#0369a1] via-[#0284c7] to-[#0ea5e9] text-white p-8 sm:p-12 relative overflow-hidden shadow-xl border-2 border-[#38bdf8]/30">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#bae6fd]" />
              <span>Diagnostic Express en 4 Questions</span>
            </span>
            <h2 className="titre text-3xl sm:text-4xl font-bold tracking-tight">
              Vous hésitez sur le choix de votre déshumidificateur ?
            </h2>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              Cave froide sous 12°C, séchage du linge sans buée, chambre silencieuse ou diagnostic d&apos;humidité murale : notre algorithme filtre instantanément le catalogue pour vous orienter vers la solution adaptée à vos contraintes.
            </p>
            <div className="pt-2">
              <Link
                href="/trouver-mon-appareil"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0369a1] text-xs sm:text-sm font-extrabold shadow-md hover:bg-[#f0f9ff] active:scale-95 transition-all"
              >
                <span>Lancer le Quiz Diagnostic Gratuit</span>
                <ArrowRight className="w-4 h-4 text-[#0369a1]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION SÉLECTION EN VEDETTE ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
              Bancs d&apos;Essai Rédaction
            </span>
            <h2 className="titre text-2xl sm:text-4xl font-bold text-[#0f172a] mt-1">
              Les Équipements Indispensables de l&apos;Hiver 2026
            </h2>
          </div>
          <Link
            href="/categorie/deshumidificateurs-air"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284c7] hover:text-[#0369a1] transition-colors"
          >
            <span>Voir tous les modèles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ================= SECTION GUIDES COMPARATIFS ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
              Guides Pratiques &amp; Protocoles
            </span>
            <h2 className="titre text-2xl sm:text-4xl font-bold text-[#0f172a] mt-1">
              Derniers Dossiers Climat &amp; Assainissement
            </h2>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284c7] hover:text-[#0369a1] transition-colors"
          >
            <span>Voir tous les guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.id}
              href={`/guides/${guide.slug}`}
              className="craft-card rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-16/9 w-full bg-[#f1f5f9] overflow-hidden">
                <Image
                  src={guide.featuredImageUrl}
                  alt={guide.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 text-[#0f172a] backdrop-blur-xs">
                  {guide.readingTime} de lecture
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#0f172a] group-hover:text-[#0284c7] transition-colors leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-[#64748b] mt-1.5 line-clamp-2 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#f1f5f9] flex items-center justify-between text-xs font-bold text-[#0284c7]">
                  <span>Lire le comparatif</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Mentions légales d'affiliation Amazon */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <AffiliateDisclaimer />
      </section>
    </div>
  );
}

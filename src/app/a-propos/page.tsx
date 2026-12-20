import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  Sparkles,
  ShieldCheck,
  Search,
  Scale,
  Award,
  ArrowRight,
  BookOpen,
  ArrowLeft,
  CheckCircle2,
  Wind,
  Droplets,
  Activity,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { categories } from "@/lib/data";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";

export const metadata: Metadata = {
  title: "À Propos & Démarche Éditoriale",
  description:
    "Découvrez Le Coin de l'Air (édité par Nolwen Albanesi, EI), notre méthode d'analyse technique des déshumidificateurs et nos 4 critères indépendants.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/a-propos`,
  },
  openGraph: {
    title: `À Propos & Démarche Éditoriale | ${SITE_CONFIG.name}`,
    description:
      "Découvrez Le Coin de l'Air (édité par Nolwen Albanesi, EI), notre méthode d'analyse technique des déshumidificateurs et nos 4 critères indépendants.",
    url: `${SITE_CONFIG.domain}/a-propos`,
    siteName: SITE_CONFIG.name,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}/og-default.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `À Propos & Méthodologie | ${SITE_CONFIG.name}`,
    description:
      "Découvrez Le Coin de l'Air, notre protocole d'essai des déshumidificateurs et nos 4 critères indépendants.",
    images: [`${SITE_CONFIG.domain}/og-default.jpg`],
  },
};

export default function AProposPage() {
  const pillars = [
    {
      icon: Search,
      title: "1. Capacité d'extraction réelle sous contrainte",
      desc: "Les débits annoncés par les fabricants sont mesurés à 30°C et 80% d'humidité. Nous recalculons l'efficacité réelle dans les conditions réelles d'un logement français (18-20°C) et d'une cave froide (< 12°C).",
      badge: "Mesure Concrète",
    },
    {
      icon: ShieldCheck,
      title: "2. Tolérance thermique : Compresseur vs Adsorption",
      desc: "Installer un déshumidificateur à compresseur dans un sous-sol non chauffé conduit au givre et à l'inefficacité. Nous orientons systématiquement vers la bonne technologie (rotor déshydratant pour le froid) pour éviter les achats inutiles.",
      badge: "Zéro Erreur Thermique",
    },
    {
      icon: Scale,
      title: "3. Bruit réel (dB) & Consommation énergétique",
      desc: "Un appareil efficace mais assourdissant ne sera jamais allumé la nuit. Nous analysons les décibels réels en vitesse basse et le ratio litres extraits par kWh consommé pour préserver votre facture d'électricité.",
      badge: "Silence & Économie",
    },
    {
      icon: Award,
      title: "4. Indépendance éditoriale totale",
      desc: "Aucune marque de déshumidificateurs, d'hygromètres ou de purificateurs ne nous rémunère pour intégrer un guide. Nos avis reposent sur des critères techniques vérifiables et le recul d'usage à long terme.",
      badge: "100% Impartial",
    },
  ];

  const jsonLdAbout = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `À Propos & Méthodologie Climat Intérieur | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.shortDescription,
    url: `${SITE_CONFIG.domain}/a-propos`,
    mainEntity: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      logo: `${SITE_CONFIG.domain}/icon-512.png`,
      description: SITE_CONFIG.shortDescription,
      foundingDate: `${SITE_CONFIG.foundingYear}`,
      founder: {
        "@type": "Person",
        name: SITE_CONFIG.author,
        jobTitle: SITE_CONFIG.authorRole,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE_CONFIG.contactEmail,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdAbout) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Navigation retour */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#64748b] hover:text-[#0284c7] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour à l&apos;accueil</span>
        </Link>

        {/* Hero Banner Manifeste */}
        <div className="bandeau-doux rounded-[2.5rem] p-7 sm:p-12 border border-[#e2e8f0] relative overflow-hidden bg-gradient-to-br from-[#f0f9ff] via-white to-[#f8fafc]">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#0284c7] text-xs font-bold uppercase tracking-wider mb-4 border border-[#bae6fd] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Notre Philosophie &amp; Engagement 2026</span>
          </span>
          <h1 className="titre text-3xl sm:text-5xl font-bold text-[#0f172a] tracking-tight leading-tight">
            L&apos;Air sain ne s&apos;improvise pas, il se mesure.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#334155] leading-relaxed max-w-2xl">
            L&apos;humidité excessive, les moisissures masquées dans les placards, le linge qui met trois jours à sécher et les caves qui suintent ne sont pas des fatalités. <strong>Le Coin de l&apos;Air</strong> est né d&apos;un constat simple : la majorité des comparateurs en ligne recopient aveuglément les fiches marketing des fabricants sans tenir compte de la réalité des logements français.
          </p>
        </div>

        {/* Histoire & Genèse du projet */}
        <div className="craft-card rounded-[2rem] p-6 sm:p-10 space-y-6 text-sm text-[#334155] leading-relaxed">
          <h2 className="titre text-2xl font-bold text-[#0f172a]">
            Pourquoi avoir créé Le Coin de l&apos;Air ?
          </h2>
          <p>
            Nous passons en moyenne 85% de notre temps dans des espaces clos. Pourtant, selon l&apos;Observatoire de la Qualité de l&apos;Air Intérieur, l&apos;air d&apos;un logement est fréquemment de 2 à 5 fois plus vicié que l&apos;air extérieur. Lorsque l&apos;hygrométrie relative dépasse 60%, les acariens pullulent, les spores de moisissures se disséminent et les pathologies respiratoires s&apos;aggravent.
          </p>
          <p>
            Face à ce défi de santé et de préservation du patrimoine immobilier, le marché est inondé de gadgets inefficaces : absorbeurs chimiques jetables saturés en deux jours, mini-boîtiers sous-dimensionnés ou compresseurs standards installés dans des caves froides où ils finissent par givrer.
          </p>
          <div className="p-4 rounded-2xl bg-[#f0f9ff] border border-[#bae6fd] flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
            <p className="text-xs text-[#0369a1] leading-relaxed">
              <strong>Notre mission :</strong> Vous donner les clés techniques pour poser le bon diagnostic (avec un simple hygromètre fiable) et choisir l&apos;appareil exact qui résoudra votre problème d&apos;humidité au juste prix, sans surconsommation électrique.
            </p>
          </div>
        </div>

        {/* Les 4 Piliers Méthodologiques */}
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
              Rigueur &amp; Transparence
            </span>
            <h2 className="titre text-2xl sm:text-3xl font-bold text-[#0f172a] mt-1">
              Les 4 Piliers de Notre Protocole de Sélection
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="craft-card rounded-[1.75rem] p-6 space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#f0f9ff] flex items-center justify-center text-[#0284c7] border border-[#bae6fd]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#f8fafc] text-[#64748b] border border-[#e2e8f0]">
                        {p.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-[#0f172a]">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#64748b] mt-2 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Transparence sur la méthode & l'usage d'outils d'assistance */}
        <div className="craft-card rounded-[2rem] p-6 sm:p-10 space-y-4 text-sm text-[#334155] leading-relaxed">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
            Méthode Éditoriale &amp; Transparence IA
          </span>
          <h2 className="titre text-2xl font-bold text-[#0f172a]">
            Comment nos dossiers sont rédigés et vérifiés
          </h2>
          <p>
            <strong>Le Coin de l&apos;Air</strong> ne prétend pas disposer d&apos;un laboratoire climatique ni réaliser de mesures acoustiques en chambre anéchoïque sur chaque modèle du marché. Notre travail repose sur une <strong>analyse technique documentaire rigoureuse</strong> : vérification des fiches constructeurs (capacité réelle à 20 °C / 60 % HR vs 30 °C / 80 % HR, puissance électrique en watts, niveau sonore minimal en dB, coût annuel des filtres HEPA), physique du point de rosée et synthèse des retours d&apos;usage long terme.
          </p>
          <p>
            Pour structurer nos comparatifs, mettre en forme les tableaux de consommation et vérifier la cohérence des données entre nos guides, l&apos;éditeur s&apos;appuie ponctuellement sur des <strong>outils d&apos;assistance éditoriale et d&apos;IA</strong>. Chaque dossier est ensuite relu, contrôlé et assumé sous la responsabilité de l&apos;éditeur : aucune note inventée, aucun faux avis client, aucun prix Amazon figé et aucune promesse médicale ou thérapeutique n&apos;est publiée sur le site.
          </p>
        </div>

        {/* Carte Identité Éditoriale Réelle & Vérifiable */}
        <div className="craft-card rounded-[2rem] p-6 sm:p-10 border-2 border-[#bae6fd] bg-gradient-to-br from-white to-[#f0f9ff]">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0369a1] to-[#0284c7] flex items-center justify-center text-white text-2xl font-black shrink-0 shadow-md">
              NA
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7] px-2.5 py-0.5 rounded-full bg-white border border-[#bae6fd]">
                {SITE_CONFIG.authorRole}
              </span>
              <h2 className="titre text-2xl font-bold text-[#0f172a]">
                {SITE_CONFIG.author}
              </h2>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                {SITE_CONFIG.authorBio}
              </p>
              <p className="text-xs text-[#64748b] pt-1">
                Entreprise Individuelle (EI) · SIRET <strong>991 351 032 00024</strong> · 63500 Orbeil, France ·{" "}
                <Link href="/contact" className="text-[#0284c7] font-semibold hover:underline">
                  Contacter l&apos;éditeur
                </Link>{" "}
                ·{" "}
                <Link href="/mentions-legales" className="text-[#0284c7] font-semibold hover:underline">
                  Mentions légales
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Transparence & Affiliation Amazon */}
        <AffiliateDisclaimer />

        {/* CTA Rayons et Guides */}
        <div className="bandeau-doux rounded-[2.5rem] p-8 text-center space-y-4 border border-[#e2e8f0]">
          <h3 className="titre text-2xl font-bold text-[#0f172a]">
            Prêt à assainir l&apos;air de votre intérieur ?
          </h3>
          <p className="text-xs sm:text-sm text-[#64748b] max-w-lg mx-auto">
            Découvrez nos comparatifs détaillés ou lancez notre diagnostic personnalisé en 4 questions pour trouver l&apos;appareil idéal.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/trouver-mon-appareil"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0369a1] to-[#0284c7] text-white text-xs font-bold hover:brightness-105 shadow-xs transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#bae6fd]" />
              <span>Lancer le Quiz Diagnostic</span>
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0f172a] text-xs font-bold border border-[#e2e8f0] hover:bg-[#f8fafc] shadow-2xs transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#0284c7]" />
              <span>Consulter tous les Guides</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

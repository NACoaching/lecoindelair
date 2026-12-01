"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  RotateCcw,
  Star,
  CheckCircle2,
  Share2,
  ExternalLink,
  Droplets,
  Activity,
  Wind,
  ShieldCheck,
  Fan,
} from "lucide-react";
import { products } from "@/lib/data";
import { Product } from "@/lib/types";
import { buildAmazonAffiliateUrl } from "@/config/affiliate";

interface QuizState {
  room: string;
  surface: string;
  priority: string;
  budget: string;
}

export default function AirQuiz() {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<QuizState>({
    room: "",
    surface: "",
    priority: "",
    budget: "",
  });
  const [copied, setCopied] = useState<boolean>(false);

  // Étape 1 : Pièce & Problématique
  const rooms = [
    {
      id: "cave-soussol",
      label: "Cave, Sous-sol ou Garage Froid (< 15°C)",
      sub: "Humidité tenace, murs en pierre, besoin d'un appareil à adsorption ou dégivrage",
      icon: "🏚️",
      catSlug: "deshumidificateurs-air",
    },
    {
      id: "logement-sechage",
      label: "Séchage du Linge & Buanderie en Appartement",
      sub: "Linge qui met des jours à sécher, condensation aux fenêtres, odeur de renfermé",
      icon: "👕",
      catSlug: "sechage-linge-dressing",
    },
    {
      id: "chambre-salon",
      label: "Chambre à Coucher ou Pièce à Vivre",
      sub: "Besoin de silence nocturne (< 38 dB), air agréable et sommeil préservé",
      icon: "🛏️",
      catSlug: "deshumidificateurs-air",
    },
    {
      id: "diagnostic-mesure",
      label: "Diagnostiquer & Mesurer mon Taux d'Humidité",
      sub: "Doute sur une fuite, pont thermique ou taux d'humidité relative anormal",
      icon: "📊",
      catSlug: "diagnostic-humidite",
    },
    {
      id: "moisissures-spores",
      label: "Moisissures Visibles, Allergies ou Odeurs",
      sub: "Taches sur les murs, prolifération de spores fongiques et acariens",
      icon: "🛡️",
      catSlug: "anti-moisissures-traitement",
    },
  ];

  // Étape 2 : Superficie
  const surfaces = [
    {
      id: "petite",
      label: "Petit espace (< 15 m²)",
      sub: "Placard, dressing, petite chambre, salle de bain sans fenêtre",
    },
    {
      id: "moyenne",
      label: "Pièce standard (15 à 30 m²)",
      sub: "Chambre parentale, salon standard, buanderie fermée",
    },
    {
      id: "grande",
      label: "Grand volume ou sous-sol complet (> 30 m²)",
      sub: "Grande cave enterrée, rez-de-chaussée ouvert, garage",
    },
  ];

  // Étape 3 : Contrainte prioritaire
  const priorities = [
    {
      id: "silence",
      label: "Le Silence Absolu",
      sub: "Appareil discret utilisable pendant le sommeil ou le télétravail",
    },
    {
      id: "continu",
      label: "Drainage Continu Sans Entretien",
      sub: "Évacuation de l'eau par tuyau sans avoir à vider le réservoir chaque jour",
    },
    {
      id: "froid",
      label: "Efficacité sous Froid (< 12°C)",
      sub: "Technologie à adsorption insensible au gel des hivers humides",
    },
    {
      id: "polyvalent",
      label: "Polyvalence & Économie d'Énergie",
      sub: "Appareil programmable à arrêt automatique hygrostatique",
    },
  ];

  // Étape 4 : Budget
  const budgets = [
    {
      id: "eco",
      label: "Moins de 50 €",
      sub: "Hygromètres de diagnostic, absorbeurs réutilisables, sprays traitants",
    },
    {
      id: "intermediaire",
      label: "50 € à 150 €",
      sub: "Mini-déshumidificateurs, étendoirs chauffants ou purificateurs compacts",
    },
    {
      id: "performant",
      label: "150 € à 300 €",
      sub: "Déshumidificateurs performants 16L-20L ou adsorption Trotec",
    },
    {
      id: "premium",
      label: "Plus de 300 €",
      sub: "Systèmes 2-en-1 Déshumidificateur + HEPA ou grands volumes",
    },
  ];

  const handleSelect = (key: keyof QuizState, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (step < 4) {
      setStep((prev) => prev + 1);
    } else {
      setStep(5);
    }
  };

  const resetQuiz = () => {
    setAnswers({
      room: "",
      surface: "",
      priority: "",
      budget: "",
    });
    setStep(1);
  };

  // Algorithme de scoring et sélection des 3 produits recommandés
  const recommendedProducts = useMemo(() => {
    if (step !== 5) return [];

    let filtered = [...products];

    // 1. Filtrage thématique par pièce
    if (answers.room === "cave-soussol") {
      filtered = filtered.filter(
        (p) =>
          p.categorySlug === "deshumidificateurs-air" ||
          p.title.toLowerCase().includes("adsorption") ||
          p.title.toLowerCase().includes("cave") ||
          p.title.toLowerCase().includes("sous-sol")
      );
    } else if (answers.room === "logement-sechage") {
      filtered = filtered.filter(
        (p) =>
          p.categorySlug === "sechage-linge-dressing" ||
          p.title.toLowerCase().includes("linge") ||
          p.description.toLowerCase().includes("linge")
      );
    } else if (answers.room === "chambre-salon") {
      filtered = filtered.filter(
        (p) =>
          p.categorySlug === "deshumidificateurs-air" ||
          p.categorySlug === "purificateurs-air-spores"
      );
    } else if (answers.room === "diagnostic-mesure") {
      filtered = filtered.filter((p) => p.categorySlug === "diagnostic-humidite");
    } else if (answers.room === "moisissures-spores") {
      filtered = filtered.filter(
        (p) =>
          p.categorySlug === "anti-moisissures-traitement" ||
          p.categorySlug === "purificateurs-air-spores"
      );
    }

    // 2. Si pas assez de résultats, enrichir avec les best-sellers
    if (filtered.length < 3) {
      filtered = [...products].sort((a, b) => b.rating - a.rating);
    }

    return filtered.slice(0, 3);
  }, [step, answers]);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4">
      {/* Conteneur principal */}
      <div className="bg-white rounded-3xl border-2 border-[#e2e8f0] shadow-xl overflow-hidden p-6 sm:p-10 transition-all">
        {/* Header du Quiz */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f0f9ff] text-[#0284c7] text-xs font-bold uppercase tracking-wider mb-3 border border-[#bae6fd]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Assistant Diagnostic Climat Intérieur</span>
          </span>
          <h2 className="titre text-2xl sm:text-4xl font-bold text-[#0f172a] tracking-tight">
            Trouver la Solution Idéale pour Votre Logement
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#64748b] leading-relaxed">
            Répondez à 4 questions simples. Notre moteur d&apos;analyse sélectionne l&apos;appareil ou le traitement adapté à votre configuration sans surconsommation.
          </p>

          {/* Barre de progression */}
          {step <= 4 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === step
                      ? "w-10 bg-[#0284c7]"
                      : i < step
                      ? "w-6 bg-[#38bdf8]"
                      : "w-6 bg-[#e2e8f0]"
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-bold text-[#64748b]">
                Étape {step} sur 4
              </span>
            </div>
          )}
        </div>

        {/* Étape 1 : Pièce & Problématique */}
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-base sm:text-lg font-bold text-[#0f172a] text-center mb-6">
              Quelle pièce ou quelle problématique souhaitez-vous traiter ?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {rooms.map((r) => (
                <button
                  key={r.id}
                  onClick={() => handleSelect("room", r.id)}
                  className="flex items-start gap-4 p-4 rounded-2xl border-2 border-[#e2e8f0] bg-[#f8fafc] hover:bg-[#f0f9ff] hover:border-[#0284c7] text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer group shadow-2xs"
                >
                  <span className="text-3xl shrink-0 p-2 bg-white rounded-xl border border-[#e2e8f0] group-hover:border-[#bae6fd]">
                    {r.icon}
                  </span>
                  <div>
                    <p className="font-bold text-sm text-[#0f172a] group-hover:text-[#0284c7] transition-colors">
                      {r.label}
                    </p>
                    <p className="text-xs text-[#64748b] mt-1 leading-relaxed">
                      {r.sub}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Étape 2 : Superficie */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-base sm:text-lg font-bold text-[#0f172a] text-center mb-6">
              Quelle est la surface approximative de la zone ?
            </h3>
            <div className="grid grid-cols-1 gap-3 max-w-xl mx-auto">
              {surfaces.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleSelect("surface", s.id)}
                  className="flex items-center justify-between p-4.5 rounded-2xl border-2 border-[#e2e8f0] bg-[#f8fafc] hover:bg-[#f0f9ff] hover:border-[#0284c7] text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer group shadow-2xs"
                >
                  <div>
                    <p className="font-bold text-sm text-[#0f172a] group-hover:text-[#0284c7] transition-colors">
                      {s.label}
                    </p>
                    <p className="text-xs text-[#64748b] mt-0.5">{s.sub}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#94a3b8] group-hover:text-[#0284c7] group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Étape 3 : Contrainte */}
        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-base sm:text-lg font-bold text-[#0f172a] text-center mb-6">
              Quel est votre critère d&apos;usage prioritaire ?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {priorities.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelect("priority", p.id)}
                  className="flex items-start gap-3 p-4 rounded-2xl border-2 border-[#e2e8f0] bg-[#f8fafc] hover:bg-[#f0f9ff] hover:border-[#0284c7] text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer group shadow-2xs"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm text-[#0f172a] group-hover:text-[#0284c7] transition-colors">
                      {p.label}
                    </p>
                    <p className="text-xs text-[#64748b] mt-1 leading-relaxed">
                      {p.sub}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Étape 4 : Budget */}
        {step === 4 && (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-base sm:text-lg font-bold text-[#0f172a] text-center mb-6">
              Quel budget envisagez-vous pour cette solution ?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {budgets.map((b) => (
                <button
                  key={b.id}
                  onClick={() => handleSelect("budget", b.id)}
                  className="flex items-start gap-3 p-4 rounded-2xl border-2 border-[#e2e8f0] bg-[#f8fafc] hover:bg-[#f0f9ff] hover:border-[#0284c7] text-left transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer group shadow-2xs"
                >
                  <Sparkles className="w-5 h-5 text-[#f59e0b] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm text-[#0f172a] group-hover:text-[#0284c7] transition-colors">
                      {b.label}
                    </p>
                    <p className="text-xs text-[#64748b] mt-1 leading-relaxed">
                      {b.sub}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Étape 5 : Résultats personnalisés */}
        {step === 5 && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center bg-[#f0f9ff] p-5 rounded-2xl border border-[#bae6fd]">
              <span className="text-2xl">🎯</span>
              <h3 className="titre text-xl sm:text-2xl font-bold text-[#0369a1] mt-1">
                Votre Sélection Climat &amp; Assainissement Recommandée
              </h3>
              <p className="text-xs sm:text-sm text-[#334155] mt-1">
                Sélection optimisée selon vos contraintes de pièce, de surface et de niveau sonore.
              </p>
            </div>

            {/* Grille des 3 produits recommandés */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recommendedProducts.map((product, idx) => (
                <div
                  key={product.id}
                  className="flex flex-col bg-white rounded-2xl border-2 border-[#e2e8f0] overflow-hidden shadow-sm hover:border-[#0284c7] hover:shadow-md transition-all group"
                >
                  {/* Badge position */}
                  <div className="bg-[#f8fafc] px-3.5 py-1.5 border-b border-[#e2e8f0] flex items-center justify-between text-xs font-bold">
                    <span className="text-[#0284c7]">
                      {idx === 0 ? "🥇 Choix n°1 Recommandé" : idx === 1 ? "🥈 Alternative Économique" : "🥉 Solution Spécifique"}
                    </span>
                    <span className="text-[#f59e0b] flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-current" />
                      {product.rating}
                    </span>
                  </div>

                  {/* Photo produit */}
                  <div className="relative aspect-4/3 w-full bg-[#f8fafc] p-4 flex items-center justify-center">
                    <Image
                      src={product.imageUrl}
                      alt={product.title}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Infos */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <p className="text-[11px] font-bold text-[#0284c7] uppercase tracking-wider">
                        {product.brand}
                      </p>
                      <h4 className="font-bold text-xs sm:text-sm text-[#0f172a] line-clamp-2 mt-0.5">
                        {product.title}
                      </h4>
                      <p className="text-xs text-[#64748b] mt-1 line-clamp-2">
                        {product.tagline}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#f1f5f9] flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0f172a]">
                        {product.priceIndication}
                      </span>
                      <a
                        href={buildAmazonAffiliateUrl(product.affiliateUrl)}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#d97706] text-white text-xs font-bold hover:brightness-105 transition-all shadow-2xs"
                      >
                        <span>Voir l&apos;offre</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions de fin */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-[#e2e8f0]">
              <button
                onClick={resetQuiz}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#cbd5e1] text-xs font-bold text-[#475569] hover:bg-[#f8fafc] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Recommencer le diagnostic</span>
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#f1f5f9] text-xs font-bold text-[#0f172a] hover:bg-[#e2e8f0] transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copied ? "Lien copié dans le presse-papier !" : "Partager ce diagnostic"}</span>
              </button>
              <Link
                href="/guides"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0284c7] text-white text-xs font-bold hover:bg-[#0369a1] transition-colors"
              >
                <span>Lire tous les guides comparatifs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { Wind, Sparkles, BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function Footer() {
  return (
    <footer className="mt-20 px-3 pb-6 sm:px-4 sm:pb-8">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-[#0f172a] text-white px-6 py-10 sm:px-12 sm:py-14 border-2 border-[#1e293b] shadow-xl">
        {/* Top banner headline */}
        <div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-end sm:justify-between border-b border-[#1e293b]">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e293b] text-[#38bdf8] text-[11px] font-bold uppercase tracking-wider mb-3 border border-[#334155]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Assainissement &amp; Climat Intérieur 2026</span>
            </span>
            <p className="titre text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              Maison saine, et air purifié.
            </p>
            <p className="mt-2 max-w-lg text-xs sm:text-sm text-slate-300 leading-relaxed">
              Déshumidificateurs à compresseur et adsorption, hygromètres connectés, étendoirs chauffants et traitements anti-moisissures : tout le matériel rigoureusement analysé pour assainir durablement votre habitat.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#38bdf8] bg-[#1e293b] px-4 py-2 rounded-full border border-[#334155] shrink-0 self-start sm:self-auto">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guides &amp; Comparatifs Indépendants</span>
          </div>
        </div>

        {/* Content Box */}
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {/* Col 1 : Brand & About */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0369a1] via-[#0284c7] to-[#0ea5e9] py-1.5 pl-3 pr-4 text-white no-underline hover:brightness-110 transition-all group shadow-sm border border-[#38bdf8]/40"
            >
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <Wind className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="titre text-base font-bold">
                Le Coin <span className="text-[#bae6fd]">de l&apos;Air</span>
              </span>
            </Link>
            <p className="text-xs text-slate-300 leading-relaxed">
              Guides d&apos;achat indépendants, comparatifs de débits d&apos;extraction et analyses techniques pour assainir votre maison : déshumidificateurs, séchage rapide du linge, hygrométrie et filtration des spores de moisissures.
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Nous analysons les consommations électriques, le niveau sonore en décibels et l&apos;efficacité sous basse température pour vous recommander des solutions pérennes sans promesse marketing trompeuse.
            </p>
          </div>

          {/* Col 2 : Categories */}
          <nav aria-label="Rayons assainissement" className="space-y-3">
            <p className="titre text-base font-bold text-[#38bdf8]">Rayons Assainissement</p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/categorie/deshumidificateurs-air" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  Déshumidificateurs d&apos;Air (Caves &amp; Logement)
                </Link>
              </li>
              <li>
                <Link href="/categorie/diagnostic-humidite" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  Mesure, Hygromètres &amp; Humidimètres
                </Link>
              </li>
              <li>
                <Link href="/categorie/sechage-linge-dressing" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  Séchage Linge &amp; Protection Dressing
                </Link>
              </li>
              <li>
                <Link href="/categorie/anti-moisissures-traitement" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  Traitements Anti-Moisissures &amp; Murs
                </Link>
              </li>
              <li>
                <Link href="/categorie/purificateurs-air-spores" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  Purificateurs d&apos;Air &amp; Filtres Spores HEPA
                </Link>
              </li>
            </ul>
          </nav>

          {/* Col 3 : Informations & Guides */}
          <nav aria-label="Informations & Guides" className="space-y-3">
            <p className="titre text-base font-bold text-[#38bdf8]">Guides &amp; Démarche</p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/guides" className="text-white hover:text-[#38bdf8] font-bold transition-colors flex items-center gap-1.5 py-0.5">
                  <span className="text-[#38bdf8]">→</span>
                  <span>Tous nos Guides Climat &amp; Humidité</span>
                </Link>
              </li>
              <li>
                <Link href="/trouver-mon-appareil" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  Quiz Diagnostic Personnalisé
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  À Propos &amp; Méthodologie Le Coin de l&apos;Air
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  Mentions Légales &amp; Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales#contact" className="text-slate-300 hover:text-white transition-colors block py-0.5">
                  Nous Contacter
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Legal Amazon affiliate footer */}
        <div className="mt-10 pt-6 border-t border-[#1e293b] text-xs text-slate-400 space-y-2">
          <p>
            <strong className="text-slate-200">Déclaration d&apos;Affiliation Amazon :</strong> En tant que Partenaire Amazon, {SITE_CONFIG.name} réalise un bénéfice sur les achats remplissant les conditions requises. Les prix et la disponibilité des articles sont ceux constatés sur Amazon.fr au moment de votre visite.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 text-slate-500 text-[11px]">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Tous droits réservés.</p>
            <p className="flex items-center gap-1">
              Conçu pour un intérieur sain, sec et respirable <Wind className="w-3.5 h-3.5 text-[#38bdf8] inline" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

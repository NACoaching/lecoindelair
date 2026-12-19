import React from "react";
import Link from "next/link";
import { ArrowLeft, Wind } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact — Le Coin de l'Air",
  description: `Signalez une évolution de fiche technique sur un déshumidificateur ou posez une question éditoriale à Nolwen Albanesi (${SITE_CONFIG.name}).`,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
  openGraph: {
    title: `Contact | ${SITE_CONFIG.name}`,
    description: `Écrivez à la rédaction de ${SITE_CONFIG.name} pour toute remarque technique sur nos guides humidité et climat intérieur.`,
    url: `${SITE_CONFIG.domain}/contact`,
    siteName: SITE_CONFIG.name,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}/og-default.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${SITE_CONFIG.name}`,
    description: `Écrivez à la rédaction de ${SITE_CONFIG.name} pour toute remarque technique sur nos guides humidité et climat intérieur.`,
    images: [`${SITE_CONFIG.domain}/og-default.jpg`],
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#64748b] hover:text-[#0284c7]">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Retour à l&apos;accueil</span>
      </Link>

      <div className="bandeau-doux rounded-[2.5rem] p-7 sm:p-10 border border-[#e2e8f0] space-y-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284c7]">
          <Wind className="w-4 h-4" />
          <span>Contact lecteur &amp; mises à jour techniques</span>
        </span>
        <h1 className="titre text-3xl font-bold text-[#0f172a]">
          Contacter {SITE_CONFIG.name}
        </h1>
        <p className="text-sm text-[#64748b] leading-relaxed">
          Les fabricants font souvent évoluer leurs références de déshumidificateurs (débit en L/24h, niveau sonore en dB, consommation ou filtre HEPA). Si vous repérez un écart sur une fiche ou si vous avez un retour concret dans une cave fraîche ou une buanderie, faites-le nous savoir.
        </p>
      </div>

      <div className="craft-card rounded-[2rem] p-6 sm:p-8 text-xs sm:text-sm leading-relaxed space-y-6 text-[#64748b]">
        <section className="space-y-2">
          <h2 className="titre text-lg font-bold text-[#0f172a]">Pourquoi nous écrire ?</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Signaler une caractéristique constructeur modifiée ou un modèle remplacé.</li>
            <li>Suggérer un problème d&apos;humidité ou de condensation à traiter dans un prochain dossier.</li>
            <li>Poser une question sur notre méthodologie de comparaison.</li>
          </ul>
          <p className="pt-2">
            Adresse e-mail directe :{" "}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#0284c7] font-semibold hover:underline">
              {SITE_CONFIG.contactEmail}
            </a>
          </p>
          <ContactForm defaultEmail={SITE_CONFIG.contactEmail} />
        </section>

        <section className="pt-4 border-t border-[#e2e8f0] space-y-2">
          <h2 className="titre text-lg font-bold text-[#0f172a]">Coordonnées de l&apos;éditeur</h2>
          <p>
            {SITE_CONFIG.name} est édité par <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>, domicilié au 63500 Orbeil (France) — SIRET <strong>991 351 032 00024</strong> (SIREN : 991 351 032).
          </p>
          <p className="text-xs">
            En cas de panne, de fuite de bac ou de retour sur un appareil commandé sur Amazon.fr, adressez-vous directement au SAV du constructeur ou à Amazon : notre site n&apos;est pas revendeur. Pour le cadre juridique et RGPD, voir nos{" "}
            <Link href="/mentions-legales" className="text-[#0284c7] font-semibold hover:underline">
              mentions légales
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

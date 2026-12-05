import React from "react";
import type { Metadata } from "next";
import AirQuiz from "@/components/AirQuiz";
import AffiliateDisclaimer from "@/components/AffiliateDisclaimer";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Quiz Diagnostic : Trouver mon Appareil",
  description:
    "Répondez à 4 questions pour trouver l'équipement idéal selon votre pièce (cave froide, buanderie, chambre), votre surface et vos contraintes sonores.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/trouver-mon-appareil`,
  },
  openGraph: {
    title: `Quiz Diagnostic : Trouver mon Appareil | ${SITE_CONFIG.name}`,
    description:
      "Répondez à 4 questions pour trouver l'équipement idéal selon votre pièce, votre surface et vos contraintes sonores.",
    url: `${SITE_CONFIG.domain}/trouver-mon-appareil`,
    siteName: SITE_CONFIG.name,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}/og-default.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Quiz Diagnostic : Trouver mon Appareil | ${SITE_CONFIG.name}`,
    description:
      "Répondez à 4 questions pour trouver l'équipement idéal selon votre pièce, votre surface et vos contraintes sonores.",
    images: [`${SITE_CONFIG.domain}/og-default.jpg`],
  },
};

export default function TrouverMonAppareilPage() {
  return (
    <div className="py-8 sm:py-12 bg-[#f8fafc] min-h-[85vh] space-y-6">
      <AirQuiz />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <AffiliateDisclaimer />
      </div>
    </div>
  );
}

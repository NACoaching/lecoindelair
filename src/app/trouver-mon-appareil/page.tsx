import React from "react";
import type { Metadata } from "next";
import AirQuiz from "@/components/AirQuiz";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Quiz Diagnostic Climat Intérieur : Trouver mon Déshumidificateur & Matériel d'Air Sain",
  description:
    "Répondez à 4 questions pour trouver l'équipement idéal selon votre pièce (cave froide, buanderie, chambre), votre surface et vos contraintes acoustiques.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/trouver-mon-appareil`,
  },
};

export default function TrouverMonAppareilPage() {
  return (
    <div className="py-8 sm:py-12 bg-[#f8fafc] min-h-[85vh]">
      <AirQuiz />
    </div>
  );
}

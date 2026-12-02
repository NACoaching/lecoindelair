import React from "react";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function AffiliateDisclaimer() {
  return (
    <div className="bg-[#f8f1ea] border border-[#efe4da] rounded-2xl p-4 text-xs text-[#75645b] flex items-start gap-3">
      <div className="w-6 h-6 rounded-full bg-[#fde9df] text-[#e05d44] flex items-center justify-center shrink-0 mt-0.5">
        <Info className="w-3.5 h-3.5" />
      </div>
      <p className="leading-relaxed">
        <strong className="text-[#3d2f2a]">Transparence &amp; affiliation :</strong> En tant que Partenaire Amazon, {SITE_CONFIG.name} réalise un bénéfice sur les achats remplissant les conditions requises, sans aucun surcoût pour vous. Ce soutien nous aide à financer l&apos;analyse des fiches fabricants, la comparaison des caractéristiques techniques et la rédaction de guides clairs pour préserver la qualité de votre air intérieur. Les budgets indiqués restent purement indicatifs ; les prix exacts et disponibilités sont à consulter directement sur Amazon.fr.
      </p>
    </div>
  );
}

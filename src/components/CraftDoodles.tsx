import React from "react";

export default function CraftDoodles() {
  return (
    <div className="hidden xl:block pointer-events-none select-none z-10" aria-hidden="true">
      {/* ================= GAUCHE : UNIVERS AIR PUR & DÉSHUMIDIFICATION ================= */}

      {/* 1. Goutte d'eau & bouclier sec (Haut gauche - Hero) */}
      <div className="absolute left-[max(14px,calc((100vw-1152px)/4))] top-28 opacity-85 xl:opacity-95 transform -rotate-12 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Bouclier d'air sec */}
          <path d="M40 12L62 20V42C62 55 52 66 40 70C28 66 18 55 18 42V20L40 12Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Goutte d'eau contrôlée */}
          <path d="M40 26C40 26 50 38 50 45C50 50.5 45.5 55 40 55C34.5 55 30 50.5 30 45C30 38 40 26 40 26Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          {/* Reflet de lumière sur la goutte */}
          <path d="M36 43C36 40 38 37 40 35" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* 2. Déshumidificateur design & niveau d'eau (Niveau Catégories) */}
      <div className="absolute left-[max(14px,calc((100vw-1152px)/4))] top-[640px] opacity-85 xl:opacity-95 transform rotate-6 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="66" height="66" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Châssis de l'appareil */}
          <rect x="20" y="14" width="40" height="54" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          {/* Grille d'aération supérieure */}
          <line x1="28" y1="22" x2="52" y2="22" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="28" y1="27" x2="52" y2="27" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
          {/* Témoin lumineux LED bleu */}
          <circle cx="50" cy="36" r="2.5" fill="#0284C7" />
          {/* Fenêtre transparente réservoir d'eau */}
          <rect x="28" y="44" width="24" height="16" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          {/* Niveau d'eau */}
          <path d="M29 52C33 50 43 54 51 52V58C51 59 50 60 49 60H31C30 60 29 59 29 58V52Z" fill="#38BDF8" />
        </svg>
      </div>

      {/* 3. Hygromètre connecté affichant 45% (Niveau Produits) */}
      <div className="absolute left-[max(14px,calc((100vw-1152px)/4))] top-[1320px] opacity-85 xl:opacity-95 transform -rotate-6 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="66" height="66" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Boîtier carré bords arrondis */}
          <rect x="16" y="16" width="48" height="48" rx="10" fill="#F8FAFC" stroke="#334155" strokeWidth="2.5" />
          {/* Écran digital LCD */}
          <rect x="22" y="22" width="36" height="30" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Valeur 45% idéale */}
          <text x="26" y="42" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="bold" fill="#0F172A">45%</text>
          {/* Smiley confort vert */}
          <circle cx="49" cy="38" r="4.5" fill="#10B981" />
          <path d="M47 37C47 37 49 39 51 37" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          {/* Onde Bluetooth / WiFi */}
          <path d="M36 58C38 56.5 42 56.5 44 58" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <path d="M33 61C37 59 43 59 47 61" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* 4. Cintre & vêtement qui sèche vite (Niveau Séchage) */}
      <div className="absolute left-[max(14px,calc((100vw-1152px)/4))] top-[2040px] opacity-85 xl:opacity-95 transform rotate-8 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Crochet de cintre */}
          <path d="M40 18C40 14 43 11 46 13C48 15 47 19 40 23V25" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          {/* Épaules du cintre en bois */}
          <path d="M18 36L40 25L62 36C63 36.5 61 38 60 38H20C19 38 17 36.5 18 36Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          {/* T-shirt qui sèche sans plis */}
          <path d="M22 38L14 46L20 50L24 44V66H56V44L60 50L66 46L58 38H22Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
          {/* Filets d'air chaud ascendants */}
          <path d="M34 71C34 74 36 74 36 77" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" />
          <path d="M44 71C44 74 46 74 46 77" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* 5. Humidimètre à pointes pour mur (Niveau Guides) */}
      <div className="absolute left-[max(14px,calc((100vw-1152px)/4))] top-[2850px] opacity-85 xl:opacity-95 transform -rotate-10 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Deux pointes métalliques de test */}
          <rect x="34" y="8" width="3" height="10" rx="1" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
          <rect x="43" y="8" width="3" height="10" rx="1" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
          {/* Corps ergonomique */}
          <path d="M28 18H52C55 18 57 20 57 23V64C57 67 55 69 52 69H28C25 69 23 67 23 64V23C23 20 25 18 28 18Z" fill="#0F172A" stroke="#0284C7" strokeWidth="2.5" />
          {/* Écran rétroéclairé vert */}
          <rect x="29" y="26" width="22" height="16" rx="3" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <text x="32" y="38" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="bold" fill="#065F46">DRY</text>
          {/* Boutons de commande */}
          <circle cx="35" cy="52" r="3" fill="#38BDF8" />
          <circle cx="45" cy="52" r="3" fill="#F59E0B" />
        </svg>
      </div>


      {/* ================= DROITE : UNIVERS AIR PUR & DÉSHUMIDIFICATION ================= */}

      {/* 6. Volutes d'air pur & brise fraîche (Haut droite - Hero) */}
      <div className="absolute right-[max(14px,calc((100vw-1152px)/4))] top-32 opacity-85 xl:opacity-95 transform rotate-12 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="72" height="72" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Volute 1 */}
          <path d="M14 26C30 26 44 18 56 20C62 21 66 26 62 30C58 34 50 32 52 26" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          {/* Volute 2 */}
          <path d="M20 42C34 42 46 36 58 38C66 39 70 45 64 49C58 53 52 50 54 44" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          {/* Volute 3 */}
          <path d="M12 56C24 56 34 52 44 54C50 55 52 60 48 62C44 64 40 62 42 58" stroke="#BAE6FD" strokeWidth="2.2" strokeLinecap="round" />
          {/* Étoile de pureté */}
          <path d="M28 14L30 18L34 20L30 22L28 26L26 22L22 20L26 18L28 14Z" fill="#F59E0B" />
        </svg>
      </div>

      {/* 7. Purificateur d'air cylindrique HEPA 360° (Niveau Catégories) */}
      <div className="absolute right-[max(14px,calc((100vw-1152px)/4))] top-[660px] opacity-85 xl:opacity-95 transform -rotate-8 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="66" height="66" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Dôme de sortie d'air purifiée */}
          <ellipse cx="40" cy="20" rx="18" ry="6" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="40" cy="20" r="4" fill="#0284C7" />
          {/* Anneau lumineux qualité de l'air bleu (air sain) */}
          <ellipse cx="40" cy="28" rx="18" ry="4" stroke="#38BDF8" strokeWidth="2" fill="none" />
          {/* Corps cylindrique */}
          <path d="M22 28V60C22 64 30 67 40 67C50 67 58 64 58 60V28" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          {/* Grille perforée 360° en bas */}
          <circle cx="28" cy="46" r="1.5" fill="#BAE6FD" />
          <circle cx="34" cy="46" r="1.5" fill="#BAE6FD" />
          <circle cx="40" cy="46" r="1.5" fill="#BAE6FD" />
          <circle cx="46" cy="46" r="1.5" fill="#BAE6FD" />
          <circle cx="52" cy="46" r="1.5" fill="#BAE6FD" />
          <circle cx="31" cy="53" r="1.5" fill="#BAE6FD" />
          <circle cx="37" cy="53" r="1.5" fill="#BAE6FD" />
          <circle cx="43" cy="53" r="1.5" fill="#BAE6FD" />
          <circle cx="49" cy="53" r="1.5" fill="#BAE6FD" />
        </svg>
      </div>

      {/* 8. Plante d'intérieur dépolluante en pot (Niveau Diagnostic) */}
      <div className="absolute right-[max(14px,calc((100vw-1152px)/4))] top-[1380px] opacity-85 xl:opacity-95 transform rotate-6 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Pot en céramique terracotta douce */}
          <path d="M28 48L32 70H48L52 48H28Z" fill="#F1F5F9" stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="25" y="44" width="30" height="6" rx="2" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
          {/* Feuilles saines qui captent les toxines */}
          <path d="M40 44C36 32 24 28 18 30C16 38 28 44 40 44Z" fill="#86EFAC" stroke="#16A34A" strokeWidth="2" />
          <path d="M40 44C44 28 54 20 62 22C66 32 52 42 40 44Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" />
          <path d="M40 44C40 24 40 12 44 8C48 20 44 32 40 44Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
        </svg>
      </div>

      {/* 9. Spray protecteur anti-moisissures sans chlore (Niveau Traitement) */}
      <div className="absolute right-[max(14px,calc((100vw-1152px)/4))] top-[2100px] opacity-85 xl:opacity-95 transform -rotate-6 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="65" height="65" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Gâchette & buse */}
          <rect x="36" y="16" width="16" height="8" rx="2" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
          <path d="M36 20H26V24H36" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
          <path d="M38 24C38 30 35 34 33 36" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          {/* Flacon ergonomique */}
          <path d="M34 34H48C52 34 54 38 54 42L52 68C52 70 50 72 48 72H32C30 72 28 70 28 68L28 42C28 38 30 34 34 34Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.5" />
          {/* Étiquette BIO / Sans chlore */}
          <rect x="32" y="46" width="18" height="14" rx="2" fill="#10B981" />
          <path d="M37 53L40 56L46 50" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Micro-brume active */}
          <circle cx="20" cy="18" r="1.5" fill="#38BDF8" />
          <circle cx="16" cy="22" r="1.5" fill="#38BDF8" />
          <circle cx="18" cy="26" r="1.2" fill="#38BDF8" />
        </svg>
      </div>

      {/* 10. Thermomètre intérieur & contrôle hygrométrie (Niveau Footer) */}
      <div className="absolute right-[max(14px,calc((100vw-1152px)/4))] top-[2920px] opacity-85 xl:opacity-95 transform rotate-10 hover:opacity-100 drop-shadow-[0_2px_8px_rgba(2,132,199,0.12)] transition-all">
        <svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Tube de verre arrondi */}
          <rect x="36" y="12" width="10" height="46" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          {/* Bulbe bas */}
          <circle cx="41" cy="60" r="10" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          {/* Colonne de mercure bleu */}
          <rect x="39" y="32" width="4" height="24" rx="2" fill="#38BDF8" />
          {/* Graduations confort 20°C */}
          <line x1="48" y1="24" x2="52" y2="24" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="32" x2="54" y2="32" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="48" y1="40" x2="52" y2="40" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <text x="56" y="35" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="bold" fill="#0284C7">20°C</text>
        </svg>
      </div>
    </div>
  );
}

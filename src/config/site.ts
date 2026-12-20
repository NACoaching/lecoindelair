/**
 * Configuration Centrale du Site Le Coin de l'Air
 */

export const SITE_CONFIG = {
  // Identité de la marque (100% éditorial, indépendant & expert)
  name: "Le Coin de l'Air",
  domain: "https://lecoindelair.com",
  tagline: "Le Guide Climat Intérieur, Déshumidificateurs & Air Sain 2026",
  shortDescription:
    "Guides techniques indépendants et comparatifs d'équipement pour assainir votre maison : déshumidificateurs à compresseur et adsorption, hygromètres connectés, séchoirs à linge, traitements anti-moisissures et purificateurs d'air HEPA.",

  // Identité éditoriale réelle & vérifiable (E-E-A-T)
  author: "Nolwen Albanesi",
  authorRole: "Éditeur indépendant (EI) — Le Coin de l'Air",
  authorBio:
    "Éditeur indépendant du Coin de l'Air (EI, SIRET 991 351 032 00024). J'analyse les fiches constructeurs, les courbes d'extraction en conditions réelles (18–20 °C et caves froides), le niveau sonore (dB) et le coût électrique sur 3 ans pour aider chacun à choisir un équipement adapté sans surconsommation.",
  publisher: "Le Coin de l'Air",
  foundingYear: 2026,

  // Contact & Support
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@lecoindelair.com",

  // Programme Partenaires Amazon
  amazonTag: process.env.NEXT_PUBLIC_AMAZON_TAG || "lecoindelair-21",
  amazonMarketplace: "amazon.fr",

  // SEO & Indexation Google Search Console
  googleVerification: "_Y9Bo6Ps4hd2yb4euwSGlno6sMHjkSr2hFLQFdVqlrs",

  // Déclaration légale obligatoire Amazon
  affiliateDisclaimer:
    "En tant que Partenaire Amazon, Le Coin de l'Air réalise un bénéfice sur les achats remplissant les conditions requises. Les prix et la disponibilité des articles sont ceux constatés sur Amazon.fr au moment de votre visite.",

  // Palette & Ambiance Air Frais, Pureté & Sérénité
  theme: {
    accentColor: "#0284c7", // Bleu azur / air frais dynamique
    accentLight: "#f0f9ff", // Brise céleste très douce
    bgWarm: "#f8fafc", // Ardoise très claire pure
    textDark: "#0f172a", // Ardoise sombre haut contraste
    textMuted: "#64748b", // Gris ardoise équilibré
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;

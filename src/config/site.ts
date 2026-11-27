/**
 * Configuration Centrale du Site Le Coin de l'Air
 */

export const SITE_CONFIG = {
  // Identité de la marque (100% éditorial, indépendant & expert)
  name: "Le Coin de l'Air",
  domain: "https://lecoindelair.com",
  tagline: "Le Guide Climat Intérieur, Déshumidificateurs & Air Sain 2026",
  shortDescription:
    "Guides d'achat indépendants, comparatifs précis et bancs d'essai pour assainir votre maison : déshumidificateurs à compresseur et adsorption, hygromètres connectés, séchoirs à linge, traitements anti-moisissures et purificateurs d'air HEPA.",

  // Identité éditoriale (E-E-A-T)
  author: "L'Équipe du Coin de l'Air",
  authorRole: "Pôle Éditorial Climat Intérieur & Tests Matériel",
  authorBio:
    "Collectif indépendant de spécialistes de l'assainissement de l'habitat et de la qualité de l'air intérieur, dédié aux bancs d'essai rigoureux des déshumidificateurs, sondes de mesure et solutions anti-moisissures pour vivre dans un intérieur sain et préservé.",
  publisher: "Le Coin de l'Air Média",
  foundingYear: 2026,

  // Contact & Support
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact.nacoaching@gmail.com",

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

import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/config/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-titre",
});

const DEFAULT_TITLE = "Le Coin de l'Air | Déshumidificateurs & Air Sain 2026";
const DEFAULT_DESC =
  "Guides d'achat indépendants et comparatifs pour assainir votre maison : déshumidificateurs, hygromètres, séchage du linge, anti-moisissures et HEPA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  alternates: {
    canonical: "./",
  },
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: DEFAULT_DESC,
  keywords: [
    "déshumidificateur",
    "déshumidificateur d air",
    "déshumidificateur cave froide",
    "déshumidificateur adsorption",
    "hygromètre connecté",
    "séchoir à linge chauffant",
    "moisissures mur",
    "anti-moisissure sans chlore",
    "purificateur air spores moisissure",
    "taux humidite maison",
    "qualité air intérieur",
  ],
  authors: [{ name: SITE_CONFIG.author }],
  creator: SITE_CONFIG.publisher,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
    images: [
      {
        url: `${SITE_CONFIG.domain}/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Déshumidificateurs & Air Sain`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
    images: [`${SITE_CONFIG.domain}/og-default.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: SITE_CONFIG.googleVerification,
  },
  icons: {
    icon: [
      { url: "/icon.svg?v=air2026b", type: "image/svg+xml" },
      { url: "/favicon.ico?v=air2026b", sizes: "any" },
      { url: "/icon.png?v=air2026b", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png?v=air2026b", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=air2026b", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=air2026b", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${jakarta.variable} ${dmSerif.variable}`}>
      <head>
        {/* LLM & AI Search discovery */}
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM Context" />

        {/* Amazon Preconnect & DNS Prefetch pour clics instantanés */}
        <link rel="preconnect" href="https://m.media-amazon.com" />
        <link rel="dns-prefetch" href="https://m.media-amazon.com" />
        <link rel="preconnect" href="https://www.amazon.fr" />
        <link rel="dns-prefetch" href="https://www.amazon.fr" />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[#f8fafc] text-[#0f172a] craft-dot-pattern antialiased selection:bg-[#e0f2fe] selection:text-[#0284c7]">
        <Header />
        <main className="flex-1 relative overflow-hidden">{children}</main>
        <Footer />
        {/* Affiliate Pulse Tracker avec exclusion propriétaire */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
                  if (window.location.search) {
                    var p = new URLSearchParams(window.location.search);
                    if (p.get('admin') === 'true' || p.get('ignore') === '1' || p.get('ignore_tracker') === 'true') {
                      localStorage.setItem('outcliq_ignore', 'true');
                      console.info('[Tracker] Mode propriétaire activé : vos visites sont ignorées.');
                    } else if (p.get('admin') === 'false' || p.get('ignore') === '0') {
                      localStorage.removeItem('outcliq_ignore');
                      console.info('[Tracker] Mode propriétaire désactivé : tracking réactivé.');
                    }
                  }
                  if (isLocal || localStorage.getItem('outcliq_ignore') === 'true' || localStorage.getItem('ignore_tracker') === 'true' || localStorage.getItem('admin') === 'true') {
                    return;
                  }
                  var s = document.createElement('script');
                  s.defer = true;
                  s.src = "${process.env.NEXT_PUBLIC_TRACKER_URL || "https://affiliate-tracker-nacoachings-projects.vercel.app"}/tracker.js";
                  s.setAttribute('data-site', 'lecoindelair.com');
                  document.head.appendChild(s);
                } catch (e) {}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}

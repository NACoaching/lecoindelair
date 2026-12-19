import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions Légales, RGPD & Contact",
  description:
    "Informations légales, politique de confidentialité RGPD, contact éditeur et transparence affiliation Amazon de Le Coin de l'Air.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_CONFIG.domain}/mentions-legales`,
  },
  openGraph: {
    title: `Mentions Légales, RGPD & Contact | ${SITE_CONFIG.name}`,
    description:
      "Informations légales, politique de confidentialité RGPD, contact éditeur et transparence affiliation Amazon de Le Coin de l'Air.",
    url: `${SITE_CONFIG.domain}/mentions-legales`,
    siteName: SITE_CONFIG.name,
    type: "website",
    images: [{ url: `${SITE_CONFIG.domain}/og-default.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Mentions Légales, RGPD & Contact | ${SITE_CONFIG.name}`,
    description:
      "Informations légales, politique de confidentialité RGPD et transparence affiliation Amazon de Le Coin de l'Air.",
    images: [`${SITE_CONFIG.domain}/og-default.jpg`],
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#64748b] hover:text-[#0284c7]">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Retour à l&apos;accueil</span>
      </Link>

      <div className="bandeau-doux rounded-[2.5rem] p-7 sm:p-10 border border-[#e2e8f0]">
        <h1 className="titre text-3xl font-bold text-[#0f172a] mb-2">
          Mentions Légales &amp; Transparence
        </h1>
        <p className="text-sm text-[#64748b]">
          Informations légales, hébergement et fonctionnement des partenariats d&apos;affiliation.
        </p>
      </div>

      <div className="craft-card rounded-[2rem] p-6 sm:p-8 text-xs sm:text-sm leading-relaxed space-y-6 text-[#64748b]">
        <section id="contact">
          <h2 className="titre text-lg font-bold text-[#0f172a] mb-2">1. Éditeur du site &amp; Contact</h2>
          <p>
            Le site <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}) est un média indépendant d&apos;information, de diagnostic et de guides d&apos;achat sur le climat intérieur et l&apos;assainissement de l&apos;habitat, édité par <strong>Nolwen Albanesi – Entrepreneur Individuel (EI)</strong>.
          </p>
          <p className="mt-2">
            Directeur de publication : Nolwen Albanesi<br />
            SIRET : 991 351 032 00024 (SIREN : 991 351 032)<br />
            Domiciliation : 63500 Orbeil, France<br />
            Contact : <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#0284c7] font-semibold hover:underline">{SITE_CONFIG.contactEmail}</a> — ou via la{" "}
            <Link href="/contact" className="text-[#0284c7] font-semibold hover:underline">page Contact</Link>.
          </p>
          <ContactForm defaultEmail={SITE_CONFIG.contactEmail} />
        </section>

        <section className="pt-4 border-t border-[#e2e8f0]">
          <h2 className="titre text-lg font-bold text-[#0f172a] mb-2">2. Hébergement &amp; Infrastructure</h2>
          <p>
            Le site est hébergé par la société <strong>Cloudflare, Inc.</strong><br />
            Adresse : 101 Townsend St, San Francisco, CA 94107, États-Unis.<br />
            Site web : https://www.cloudflare.com
          </p>
        </section>

        <section className="pt-4 border-t border-[#e2e8f0]">
          <h2 className="titre text-lg font-bold text-[#0f172a] mb-2">3. Programme d&apos;Affiliation Amazon &amp; Transparence</h2>
          <p>
            <strong>{SITE_CONFIG.name}</strong> participe au <strong>Programme Partenaires d&apos;Amazon EU</strong>, un programme d&apos;affiliation conçu pour permettre à des sites de percevoir une rémunération grâce à la création de liens vers Amazon.fr.
          </p>
          <p className="mt-2">
            En tant que Partenaire Amazon, <strong>{SITE_CONFIG.name}</strong> réalise un bénéfice sur les achats remplissant les conditions requises. Cela n&apos;entraîne aucun coût supplémentaire pour le visiteur : le prix payé sur Amazon reste strictement identique. Amazon et le logo Amazon sont des marques commerciales d&apos;Amazon.com, Inc. ou de ses affiliés.
          </p>
          <p className="mt-2">
            Nos recommandations reposent sur l&apos;analyse indépendante des fiches techniques constructeurs, des normes d&apos;extraction en litres/24h, des niveaux sonores mesurés en décibels et des retours d&apos;expérience réels d&apos;utilisateurs en conditions réelles (notamment dans les caves froides et buanderies). Aucun fabricant ne rémunère le site pour figurer dans nos classements.
          </p>
        </section>

        <section id="confidentialite" className="pt-4 border-t border-[#e2e8f0] space-y-2">
          <h2 className="titre text-lg font-bold text-[#0f172a] mb-2">4. Politique de Confidentialité, RGPD &amp; Cookies</h2>
          <p>
            Conformément au Règlement Général sur la Protection des Données (RGPD — UE 2016/679) et à la loi Informatique et Libertés, <strong>{SITE_CONFIG.name}</strong> limite strictement la collecte de données personnelles.
          </p>
          <p>
            <strong>Données collectées et finalité :</strong> Les informations transmises volontairement via le formulaire de contact (adresse email, message) sont utilisées exclusivement pour répondre à votre demande. Elles ne sont jamais cédées, louées ni vendues à des tiers et sont conservées au maximum 12 mois après le dernier échange.
          </p>
          <p>
            <strong>Cookies et mesure d&apos;audience :</strong> La navigation sur le site peut s&apos;appuyer sur des outils de mesure d&apos;audience anonymisés et sur le suivi technique des liens d&apos;affiliation partenaires (Amazon.fr). Vous pouvez configurer votre navigateur à tout moment pour refuser ou supprimer les cookies sans bloquer l&apos;accès aux contenus.
          </p>
          <p>
            <strong>Vos droits RGPD :</strong> Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation et d&apos;opposition concernant vos données personnelles. Pour exercer ces droits, contactez-nous à{" "}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#0284c7] font-semibold hover:underline">
              {SITE_CONFIG.contactEmail}
            </a>
            . Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).
          </p>
        </section>

        <section className="pt-4 border-t border-[#e2e8f0]">
          <h2 className="titre text-lg font-bold text-[#0f172a] mb-2">5. Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus éditoriaux, guides, analyses comparatives et illustrations graphiques publiés sur {SITE_CONFIG.name} sont protégés par le droit d&apos;auteur. Toute reproduction ou rediffusion sans accord préalable écrit est interdite.
          </p>
        </section>
      </div>
    </div>
  );
}

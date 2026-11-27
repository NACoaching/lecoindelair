import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { SITE_CONFIG } from "@/config/site";

export const metadata = {
  title: `Mentions Légales & Contact | ${SITE_CONFIG.name}`,
  description: `Informations légales, contact de l'éditeur et transparence sur le programme d'affiliation de ${SITE_CONFIG.name}.`,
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
            Le site <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}) est un média indépendant d&apos;information, de diagnostic et de guides d&apos;achat sur le climat intérieur et l&apos;assainissement de l&apos;habitat, édité par {SITE_CONFIG.publisher}.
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

        <section className="pt-4 border-t border-[#e2e8f0]">
          <h2 className="titre text-lg font-bold text-[#0f172a] mb-2">4. Données personnelles &amp; Cookies</h2>
          <p>
            Le site ne collecte aucune donnée personnelle nominative à l&apos;insu de ses utilisateurs. Les informations envoyées via le formulaire de contact ne sont utilisées que pour répondre aux demandes et ne sont jamais cédées ni vendues à des tiers.
          </p>
          <p className="mt-2">
            Les cookies éventuellement déposés servent uniquement à des fins de mesure d&apos;audience anonyme et au bon fonctionnement du tracking d&apos;affiliation des partenaires commerciaux. Vous pouvez configurer votre navigateur pour bloquer les cookies à tout moment sans altérer votre expérience de navigation.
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

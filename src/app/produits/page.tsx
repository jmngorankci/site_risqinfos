import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Sliders } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { ProductsCatalogClient } from '@/components/ProductsCatalogClient';
import { AfricaTrustBand } from '@/components/AfricaTrustBand';
import { TrustedBy } from '@/components/TrustedBy';
import { QuoteCTA } from '@/components/QuoteCTA';

export const metadata: Metadata = {
  title: 'Nos Solutions SaaS & Tarifs en FCFA — MENTOR COURTAGE, SANTÉ, IMMO & MyPressing',
  description:
    'Comparez nos 4 logiciels SaaS métiers commercialisés partout en Afrique : MENTOR COURTAGE (49 000 FCFA/m), MENTOR SANTÉ (250 000 FCFA/m), MENTOR IMMO (29 000 FCFA/m) et MyPressing (15 000 FCFA/m).',
  alternates: { canonical: '/produits' },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Nos solutions SaaS"
        subtitle="4 plateformes cloud métiers prêtes à déployer dans tous les pays d’Afrique, avec des formules transparentes en FCFA et des offres pilotes avantageuses."
        breadcrumb="Nos solutions SaaS"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ProductsCatalogClient />

          <div
            id="sur-mesure"
            className="mt-12 rounded-3xl border border-slate-200 bg-slate-900 p-8 text-white sm:p-10"
          >
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-300">
                  <Sliders className="h-3.5 w-3.5" />
                  Développement spécifique &amp; Marque Blanche
                </div>
                <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                  Besoin d’un module spécifique ou d’une solution Sur Mesure ?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Nos ingénieurs adaptent la suite MENTOR à vos processus métiers, intègrent vos
                  connecteurs comptables (SYSCOHADA, Sage), vos API Mobile Money ou développent
                  votre plateforme dédiée en marque blanche.
                </p>
              </div>
              <Link
                href="/devis?produit=D%C3%A9veloppement%20Sur%20Mesure"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Discuter de votre projet
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AfricaTrustBand />
      <TrustedBy />
      <QuoteCTA />
    </>
  );
}

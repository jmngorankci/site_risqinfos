import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { PartnersGridClient } from '@/components/PartnersGridClient';
import { QuoteCTA } from '@/components/QuoteCTA';

export const metadata: Metadata = {
  title: 'Nos Partenaires & Références Clients',
  description:
    'Compagnies d’assurances, sociétés de courtage et gestionnaires santé qui font confiance à Risq-Informatiques et à la suite MENTOR.',
  alternates: { canonical: '/partenaires' },
};

export default function PartnersPage() {
  return (
    <>
      <PageHero
        title="Nos partenaires"
        subtitle="Compagnies d’assurances, sociétés de courtage et gestionnaires santé qui font confiance à Risq-Informatiques et à nos solutions métiers."
        breadcrumb="Nos partenaires"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <PartnersGridClient />
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}

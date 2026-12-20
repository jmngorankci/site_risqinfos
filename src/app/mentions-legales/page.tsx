import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { COMPANY } from '@/data/company';

export const metadata: Metadata = {
  title: 'Mentions légales & Confidentialité',
  description:
    'Informations réglementaires et politique de protection des données personnelles de Risq-Informatiques.',
  alternates: { canonical: '/mentions-legales' },
};

export default function LegalPage() {
  return (
    <>
      <PageHero
        title="Mentions légales & Confidentialité"
        subtitle="Informations réglementaires et politique de protection des données personnelles de Risq-Informatiques."
        breadcrumb="Mentions légales"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-10 px-4 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-slate-900">1. Éditeur du site</h2>
            <p className="mt-3">
              Le présent site est édité par la société <strong>{COMPANY.name}</strong>, située à{' '}
              {COMPANY.address.full}.
            </p>
            <p className="mt-2">
              Contact :{' '}
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="font-medium text-brand-600 hover:underline"
              >
                {COMPANY.contact.email}
              </a>{' '}
              — Téléphone : {COMPANY.contact.phones[0].display}.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">2. Propriété intellectuelle</h2>
            <p className="mt-3">
              L’ensemble des contenus présents sur ce site (textes, marques, noms de produits
              MENTOR COURTAGE, MENTOR SANTÉ, MENTOR IMMO, MyPressing, graphismes et structure) est
              la propriété exclusive de {COMPANY.name} ou de ses partenaires cités. Toute
              reproduction non autorisée est interdite.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              3. Protection des données personnelles
            </h2>
            <p className="mt-3">
              Les informations recueillies via le formulaire de demande de devis (nom, prénom,
              e-mail, téléphone, société, pays et message) sont utilisées uniquement pour répondre
              à votre demande commerciale ou technique. Elles ne sont ni cédées ni vendues à des
              tiers.
            </p>
            <p className="mt-2">
              Vous pouvez demander l’accès, la rectification ou la suppression de vos données à tout
              moment en écrivant à{' '}
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="font-medium text-brand-600 hover:underline"
              >
                {COMPANY.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Clock, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { AbidjanMap } from '@/components/AbidjanMap';
import { QuoteFormClient } from '@/components/QuoteFormClient';
import { COMPANY } from '@/data/company';

export const metadata: Metadata = {
  title: 'Demande de Devis, Démo Live & Essai Gratuit — Solutions SaaS Afrique',
  description:
    'Demandez un devis personnalisé en FCFA, une démonstration live ou un essai gratuit 14 jours pour MENTOR COURTAGE, MENTOR SANTÉ, MENTOR IMMO ou MyPressing partout en Afrique.',
  alternates: { canonical: '/devis' },
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Démo, Essai Gratuit & Devis"
        subtitle="Précisez votre solution SaaS, votre pays et votre formule. Notre équipe basée à Abidjan accompagne vos projets dans tous les pays d’Afrique."
        breadcrumb="Démo & Devis"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                  Chargement du formulaire...
                </div>
              }
            >
              <QuoteFormClient />
            </Suspense>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-slate-900 p-7 text-white">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-300">
                <Globe2 className="h-3.5 w-3.5" />
                Commercialisation Panafricaine
              </div>
              <h3 className="mt-3 text-lg font-bold">Contact direct &amp; Paiements</h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Notre siège est à Abidjan-Plateau et nous déployons nos solutions SaaS dans tous les
                pays d’Afrique.
              </p>

              <ul className="mt-6 space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <span>{COMPANY.address.full}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <div className="flex flex-col gap-1">
                    {COMPANY.contact.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="text-white hover:text-brand-300"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                  <a
                    href={`mailto:${COMPANY.contact.email}`}
                    className="text-white hover:text-brand-300"
                  >
                    {COMPANY.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <span>{COMPANY.contact.hours}</span>
                </li>
              </ul>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Moyens de paiement acceptés (FCFA)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {COMPANY.paymentMethods.map((m) => (
                    <span
                      key={m}
                      className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <AbidjanMap />
          </div>
        </div>
      </section>
    </>
  );
}

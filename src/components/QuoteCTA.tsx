import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { COMPANY } from '@/data/company';

export function QuoteCTA() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-300 ring-1 ring-brand-500/30">
                Démo live • Essai gratuit • Déploiement partout en Afrique
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                Prêt à digitaliser votre activité avec nos solutions SaaS ?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Demandez une démonstration personnalisée de MENTOR COURTAGE, MENTOR SANTÉ, MENTOR
                IMMO ou MyPressing et profitez de nos offres pilotes en FCFA.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/devis?type=demo"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
              >
                Demander une démo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={COMPANY.contact.phones[0].href}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/15"
              >
                <PhoneCall className="h-4 w-4 text-brand-400" />
                {COMPANY.contact.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

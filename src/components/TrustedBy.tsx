import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PARTNERS } from '@/data/partners';

interface TrustedByProps {
  showLink?: boolean;
}

export function TrustedBy({ showLink = true }: TrustedByProps) {
  return (
    <section className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Références clients
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Ils nous font confiance
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
              Compagnies d’assurances, cabinets de courtage et gestionnaires santé s’appuient sur
              nos solutions au quotidien.
            </p>
          </div>
          {showLink && (
            <Link
              href="/partenaires"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
            >
              Voir tous nos partenaires
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {PARTNERS.map((partner) => (
            <div
              key={partner.id}
              className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-brand-200 hover:shadow-md"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white ${partner.accentColor}`}
              >
                {partner.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">{partner.name}</p>
                <p className="truncate text-xs text-slate-500">{partner.sector}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

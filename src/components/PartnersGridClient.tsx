'use client';

import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { PARTNERS, type PartnerSector } from '@/data/partners';

const FILTERS: Array<'Tous' | PartnerSector> = [
  'Tous',
  "Compagnie d'Assurances",
  'Courtage en Assurances',
  'Gestion Santé',
];

export function PartnersGridClient() {
  const [activeFilter, setActiveFilter] = useState<'Tous' | PartnerSector>('Tous');

  const filtered =
    activeFilter === 'Tous' ? PARTNERS : PARTNERS.filter((p) => p.sector === activeFilter);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((partner) => (
          <div
            key={partner.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-brand-200 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-lg font-extrabold text-white shadow-sm ${partner.accentColor}`}
                >
                  {partner.initials}
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  <Building2 className="h-3.5 w-3.5 text-brand-500" />
                  {partner.sector}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-bold text-slate-900">{partner.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{partner.description}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

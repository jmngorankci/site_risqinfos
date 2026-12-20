'use client';

import { useState } from 'react';
import { SAAS_PRODUCTS, type SaasSector } from '@/data/saasProducts';
import { SaasProductCard } from './SaasProductCard';

const SECTOR_FILTERS: Array<'Tous' | SaasSector> = [
  'Tous',
  'Assurance & Courtage',
  'Assurance Maladie & Santé',
  'Immobilier',
  'Pressing & Services',
];

export function ProductsCatalogClient() {
  const [selectedSector, setSelectedSector] = useState<'Tous' | SaasSector>('Tous');

  const visibleProducts =
    selectedSector === 'Tous'
      ? SAAS_PRODUCTS
      : SAAS_PRODUCTS.filter((p) => p.sector === selectedSector);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {SECTOR_FILTERS.map((sector) => {
            const active = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSector(sector)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {sector}
              </button>
            );
          })}
        </div>
        <p className="text-xs font-medium text-slate-500">
          Cliquez sur un produit pour consulter ses formules détaillées et sa grille comparative.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {visibleProducts.map((product) => (
          <SaasProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  );
}

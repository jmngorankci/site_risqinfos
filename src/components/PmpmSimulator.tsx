'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator } from 'lucide-react';
import type { PmpmTier } from '@/data/saasProducts';

interface PmpmSimulatorProps {
  tiers: PmpmTier[];
  productName: string;
}

function formatFcfa(amount: number): string {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
}

export function PmpmSimulator({ tiers, productName }: PmpmSimulatorProps) {
  const [members, setMembers] = useState<number>(6000);

  const activeTier =
    tiers.find((t) => members >= t.min && (t.max === null || members <= t.max)) || tiers[0];

  const rawMonthly = members * activeTier.unitPrice;
  const monthlyTotal = Math.max(250000, rawMonthly);
  const annualTotal = monthlyTotal * 12;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Tiers table */}
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="border-b border-slate-100 bg-slate-50 px-6 py-4">
            <h3 className="text-base font-bold text-slate-900">
              Barème dégressif mensuel par assuré actif (HT)
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Mise en service initiale (Setup + Migration) : 1 500 000 à 4 000 000 FCFA selon
              reprise historique.
            </p>
          </div>
          <div className="divide-y divide-slate-100">
            {tiers.map((tier) => {
              const isSelected = tier.label === activeTier.label;
              return (
                <div
                  key={tier.label}
                  className={`flex flex-wrap items-center justify-between gap-3 px-6 py-4 transition ${
                    isSelected ? 'bg-brand-50/70' : 'bg-white'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{tier.label}</p>
                    <p className="text-xs text-slate-500">{tier.note}</p>
                  </div>
                  <span
                    className={`rounded-full px-3.5 py-1 text-sm font-extrabold ${
                      isSelected ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {tier.unitPrice} FCFA / assuré / mois
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live calculator */}
      <div className="lg:col-span-5">
        <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl sm:p-7">
          <div className="flex items-center gap-2.5 text-brand-400">
            <Calculator className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Simulateur PMPM en direct
            </span>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="pmpm-members" className="font-medium text-slate-300">
                Nombre d’assurés actifs
              </label>
              <span className="font-display text-lg font-extrabold text-white">
                {new Intl.NumberFormat('fr-FR').format(members)}
              </span>
            </div>
            <input
              id="pmpm-members"
              type="range"
              min={500}
              max={60000}
              step={500}
              value={members}
              onChange={(e) => setMembers(Number(e.target.value))}
              className="mt-3 w-full accent-brand-500"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>500</span>
              <span>10 000</span>
              <span>30 000</span>
              <span>60 000+</span>
            </div>
          </div>

          <div className="mt-6 space-y-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">Tarif unitaire appliqué</span>
              <span className="font-bold text-brand-300">{activeTier.unitPrice} FCFA / assuré</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">Budget mensuel estimé (HT)</span>
              <span className="font-display text-lg font-extrabold text-white">
                {formatFcfa(monthlyTotal)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-3 text-sm">
              <span className="text-slate-300">Budget annuel estimé (HT)</span>
              <span className="font-bold text-emerald-300">{formatFcfa(annualTotal)}</span>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Vous ne payez jamais pour des licences dormantes : votre coût suit strictement la
            réalité de votre portefeuille actif (plancher 250 000 FCFA/mois).
          </p>

          <Link
            href={`/devis?produit=${encodeURIComponent(productName)}&formule=${encodeURIComponent(
              `Redevance PMPM (${members} assurés)`
            )}`}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Demander un devis PMPM
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

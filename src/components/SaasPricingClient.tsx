'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { SaasProduct } from '@/data/saasProducts';
import { PmpmSimulator } from './PmpmSimulator';

interface SaasPricingClientProps {
  product: SaasProduct;
}

export function SaasPricingClient({ product }: SaasPricingClientProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [santeModel, setSanteModel] = useState<'saas' | 'pmpm' | 'license'>('saas');

  return (
    <>
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
          Tarification transparente (FCFA HT)
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Les formules {product.name}
        </h2>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">{product.annualDiscountNote}</p>

        {/* 3-model switcher for MENTOR SANTÉ */}
        {product.pmpmTiers && product.perpetualTiers && (
          <div className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-2xl bg-slate-100 p-1.5">
            {[
              { id: 'saas', label: '1. Abonnement SaaS' },
              { id: 'pmpm', label: '2. Redevance Assuré (PMPM)' },
              { id: 'license', label: '3. Licence Perpétuelle (CAPEX)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSanteModel(tab.id as 'saas' | 'pmpm' | 'license')}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  santeModel === tab.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Billing toggle */}
        {(!product.pmpmTiers || santeModel === 'saas') && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                billing === 'monthly'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mensuel
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold transition ${
                billing === 'annual'
                  ? 'bg-brand-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Annuel
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  billing === 'annual'
                    ? 'bg-white/20 text-white'
                    : 'bg-brand-100 text-brand-700'
                }`}
              >
                Économisez
              </span>
            </button>
          </div>
        )}
      </div>

      {/* SaaS Plans Grid */}
      {(!product.pmpmTiers || santeModel === 'saas') && (
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {product.plans.map((plan) => {
            const priceDisplay =
              billing === 'monthly' ? plan.monthlyPriceLabel : plan.annualPriceLabel;
            const billingLabel = billing === 'monthly' ? 'Mensuel' : 'Annuel';
            const quoteUrl = `/devis?produit=${encodeURIComponent(
              product.name
            )}&formule=${encodeURIComponent(plan.name)}&facturation=${encodeURIComponent(
              billingLabel
            )}`;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 transition ${
                  plan.recommended
                    ? 'border-brand-500 bg-white shadow-xl ring-2 ring-brand-500/20'
                    : 'border-slate-200 bg-white shadow-xs'
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3.5 left-7 rounded-full px-3.5 py-1 text-xs font-bold shadow-xs ${
                      plan.recommended ? 'bg-brand-500 text-white' : 'bg-slate-900 text-white'
                    }`}
                  >
                    {plan.recommended ? `★ ${plan.badge}` : plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{plan.name}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{plan.target}</p>

                  <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                    <p className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {priceDisplay}
                    </p>
                    {plan.annualSavingsLabel && (
                      <p className="mt-1 text-xs font-semibold text-emerald-700">
                        {plan.annualSavingsLabel}
                      </p>
                    )}
                    {plan.setupLabel && (
                      <p className="mt-1 text-xs text-slate-500">{plan.setupLabel}</p>
                    )}
                  </div>

                  <p className="mt-4 rounded-xl bg-brand-50/60 px-3.5 py-2 text-xs font-semibold text-brand-800">
                    {plan.capacityLabel}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={quoteUrl}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition ${
                      plan.recommended
                        ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25 hover:bg-brand-600'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    Choisir {plan.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* PMPM Simulator */}
      {product.pmpmTiers && santeModel === 'pmpm' && (
        <div className="mt-12">
          <PmpmSimulator tiers={product.pmpmTiers} productName={product.name} />
        </div>
      )}

      {/* Perpetual License */}
      {product.perpetualTiers && santeModel === 'license' && (
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {product.perpetualTiers.map((lic) => (
            <div
              key={lic.name}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
                  Investissement CAPEX
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">{lic.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{lic.scope}</p>
                <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Acquisition (paiement unique)
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                    {lic.acquisition}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    <strong>TMA &amp; Évolutions :</strong> {lic.tma}
                  </p>
                </div>
              </div>
              <Link
                href={`/devis?produit=${encodeURIComponent(
                  product.name
                )}&formule=${encodeURIComponent(lic.name)}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Demander une étude CAPEX
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import type { SaasProduct } from '@/data/saasProducts';

interface SaasProductCardProps {
  product: SaasProduct;
}

export function SaasProductCard({ product }: SaasProductCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-white ${product.accentBg}`}
          >
            {product.shortTag}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {product.sector}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.shortSummary}</p>

        {/* Starting price highlight */}
        <div className="mt-5 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              À partir de
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
              <Sparkles className="h-3 w-3" />
              Offre pilote active
            </span>
          </div>
          <p className="mt-1 font-display text-2xl font-extrabold text-slate-900">
            {product.startingPrice}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">{product.billingNote}</p>
        </div>

        <ul className="mt-5 space-y-2.5">
          {product.cardHighlights.map((hl) => (
            <li key={hl} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              <span>{hl}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
        <Link
          href={`/produits/${product.slug}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Voir formules &amp; tarifs
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={`/devis?produit=${encodeURIComponent(product.name)}&type=demo`}
          className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-600"
        >
          Démo
        </Link>
      </div>
    </article>
  );
}

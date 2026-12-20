import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Building2,
  Code2,
  HeartPulse,
  Layers,
  Monitor,
  Server,
  ShieldCheck,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { COMPANY } from '@/data/company';
import { CORE_EXPERTISE } from '@/data/services';
import { SAAS_PRODUCTS } from '@/data/saasProducts';
import { SaasProductCard } from '@/components/SaasProductCard';
import { AfricaTrustBand } from '@/components/AfricaTrustBand';
import { TrustedBy } from '@/components/TrustedBy';
import { QuoteCTA } from '@/components/QuoteCTA';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const ICON_MAP = {
  Layers,
  Code2,
  Server,
  ShieldCheck,
} as const;

const HERO_SOLUTIONS = [
  {
    icon: Monitor,
    slug: 'mentor-courtage',
    name: 'MENTOR COURTAGE Web V3.0',
    price: 'Dès 49 000 FCFA/m',
    desc: 'Assurance & Courtage CIMA / ASACI • 14 avenants • OCR',
  },
  {
    icon: HeartPulse,
    slug: 'mentor-sante',
    name: 'MENTOR SANTÉ',
    price: 'Dès 250 000 FCFA/m',
    desc: 'ERP Assurance Maladie & Tiers-Payant • 12 modules • 9 profils',
  },
  {
    icon: Building2,
    slug: 'mentor-immo',
    name: 'MENTOR IMMO',
    price: 'Dès 29 000 FCFA/m',
    desc: 'Gestion Locative, Quittances QR, Portail Locataire & Ventes',
  },
  {
    icon: Shirt,
    slug: 'mypressing',
    name: 'MyPressing SaaS',
    price: 'Dès 15 000 FCFA/m',
    desc: 'Guichet tactile, Mode Hors-Ligne PWA & WhatsApp 0 FCFA',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 25%, #f15151 0%, transparent 40%), radial-gradient(circle at 85% 75%, #1e3a8a 0%, transparent 45%)',
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-brand-300 ring-1 ring-white/15">
              <Sparkles className="h-3.5 w-3.5" />
              Solutions SaaS Panafricaines • Tarifs transparents en FCFA
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Des logiciels SaaS <span className="text-brand-400">prêts à l’emploi</span> pour
              accélérer votre entreprise en Afrique
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Basée à Abidjan et déployée dans toute l’Afrique, <strong>Risq-Informatiques</strong>{' '}
              édite 4 plateformes SaaS métiers — <strong>MENTOR COURTAGE</strong>,{' '}
              <strong>MENTOR SANTÉ</strong>, <strong>MENTOR IMMO</strong> et{' '}
              <strong>MyPressing</strong> — conçues pour vos réalités terrain (Mobile Money,
              conformité CIMA/ASACI, mode hors-ligne et support WhatsApp).
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/produits"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
              >
                Découvrir nos 4 offres SaaS
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/devis?type=demo"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                Réserver une démo gratuite
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {COMPANY.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
                    Catalogue Cloud SaaS
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-white">4 Plateformes Métiers</h2>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                  Offres Pilotes
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {HERO_SOLUTIONS.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/produits/${item.slug}`}
                    className="flex items-start gap-3.5 rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/5 transition hover:bg-white/10 hover:ring-brand-400/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/20 text-brand-400">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-bold text-white">{item.name}</p>
                        <span className="shrink-0 text-xs font-semibold text-emerald-300">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-brand-500/10 px-4 py-3 text-xs text-brand-200 ring-1 ring-brand-500/20">
                <span>Essai gratuit 14j ou Démo live sur chaque solution</span>
                <Link href="/produits" className="shrink-0 font-semibold text-white hover:underline">
                  Comparer →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured 4 SaaS products */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Nos plateformes SaaS
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Choisissez la solution adaptée à votre métier
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
                Chaque produit dispose de formules transparentes en FCFA, d’une mise en service
                rapide et d’un accompagnement dédié partout en Afrique.
              </p>
            </div>
            <Link
              href="/produits"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-brand-300 hover:text-brand-600"
            >
              Tout voir &amp; filtrer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SAAS_PRODUCTS.map((product) => (
              <SaasProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <AfricaTrustBand />

      {/* Why choose us */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Expertise globale ESN
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Au-delà du SaaS : un partenaire technologique complet
            </h2>
            <p className="mt-4 text-base text-slate-600">
              En complément de nos 4 plateformes SaaS, nos ingénieurs vous accompagnent sur vos
              développements spécifiques, l’infogérance et la sécurité de vos infrastructures.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_EXPERTISE.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TrustedBy />
      <QuoteCTA />
    </>
  );
}

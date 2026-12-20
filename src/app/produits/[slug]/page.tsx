import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Gift,
  MessageCircle,
  Package,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { COMPANY } from '@/data/company';
import { getSaasProductBySlug, SAAS_PRODUCTS } from '@/data/saasProducts';
import { SaasPricingClient } from '@/components/SaasPricingClient';
import { AfricaTrustBand } from '@/components/AfricaTrustBand';
import { QuoteCTA } from '@/components/QuoteCTA';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SAAS_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getSaasProductBySlug(slug);
  if (!product) {
    return { title: 'Solution SaaS introuvable' };
  }

  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    alternates: { canonical: `/produits/${product.slug}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      url: `${COMPANY.siteUrl}/produits/${product.slug}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.seo.title,
      description: product.seo.description,
    },
  };
}

export default async function SaasProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getSaasProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = SAAS_PRODUCTS.filter((p) => p.slug !== product.slug);
  const whatsappUrl = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(
    `Bonjour Risq-Informatiques, je souhaite une démonstration de ${product.name} et connaître vos conditions pilotes.`
  )}`;

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Cloud SaaS',
    description: product.seo.description,
    areaServed: 'Africa',
    provider: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: COMPANY.siteUrl,
    },
    offers: {
      '@type': 'Offer',
      price: product.startingPriceNumeric,
      priceCurrency: 'XOF',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Product Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #f15151 0%, transparent 42%), radial-gradient(circle at 80% 80%, #1e3a8a 0%, transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Fil d'Ariane" className="mb-6 flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="transition hover:text-white">
              Accueil
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/produits" className="transition hover:text-white">
              Nos solutions SaaS
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-brand-400">{product.name}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-white ${product.accentBg}`}
                >
                  {product.shortTag}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/15">
                  {product.sector}
                </span>
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-medium text-brand-300 ring-1 ring-brand-500/30"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-brand-200 sm:text-xl">
                {product.tagline}
              </p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {product.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#tarifs"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
                >
                  Voir les formules ({product.startingPrice})
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href={`/devis?produit=${encodeURIComponent(product.name)}&type=demo`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
                >
                  Réserver une démo live
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600/90 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp direct
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                {product.keyMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-slate-900/70 p-4 ring-1 ring-white/10"
                  >
                    <p className="font-display text-2xl font-extrabold text-brand-400">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-slate-300">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pilot Promo Banner */}
      <section className="border-b border-brand-200 bg-gradient-to-r from-brand-50 via-white to-amber-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-200/80 bg-white p-6 shadow-sm sm:p-7 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-3 py-1 text-xs font-bold text-white">
                <Gift className="h-3.5 w-3.5" />
                {product.promoOffer.badge}
              </div>
              <h2 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {product.promoOffer.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">{product.promoOffer.description}</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {product.promoOffer.perks.map((perk) => (
                  <li
                    key={perk}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 sm:text-sm"
                  >
                    <Sparkles className="h-4 w-4 shrink-0 text-brand-500" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={`/devis?produit=${encodeURIComponent(product.name)}&type=pilote`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Profiter de l’offre pilote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pains solved */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Pourquoi choisir {product.name}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Une réponse concrète aux défis du terrain
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {product.painsSolved.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 font-display text-xs font-extrabold text-brand-600">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature blocks */}
      <section className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Couverture fonctionnelle
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Modules métiers intégrés dans {product.name}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {product.featureBlocks.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                {feat.code && (
                  <span className="font-mono text-xs font-bold text-brand-600">
                    MODULE {feat.code}
                  </span>
                )}
                <h3 className="mt-2 text-lg font-bold text-slate-900">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Comparison */}
      <section id="tarifs" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SaasPricingClient product={product} />

          {/* Comparison Matrix */}
          <div className="mt-16">
            <h3 className="text-xl font-extrabold text-slate-900">
              Tableau comparatif des formules
            </h3>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-900 text-white">
                    <th className="px-5 py-4 font-semibold">Fonctionnalité / Capacité</th>
                    {product.comparisonColumns.map((col) => (
                      <th key={col} className="px-5 py-4 text-center font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {product.comparisonRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-slate-50/80">
                      <td className="px-5 py-3.5 font-medium text-slate-800">{row.feature}</td>
                      {row.values.map((val, idx) => (
                        <td key={idx} className="px-5 py-3.5 text-center text-slate-600">
                          {val === 'Inclus' ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <Check className="h-4 w-4" />
                              Inclus
                            </span>
                          ) : (
                            <span>{val}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {product.roiHighlights && (
            <div className="mt-14 rounded-3xl bg-slate-900 p-7 text-white sm:p-10">
              <div className="flex items-center gap-2 text-brand-400">
                <TrendingUp className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Rentabilité immédiate (ROI)
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-extrabold">
                Un outil rentabilisé dès le premier mois d’utilisation
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {product.roiHighlights.map((roi) => (
                  <div
                    key={roi.label}
                    className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10"
                  >
                    <p className="font-display text-2xl font-extrabold text-brand-400">
                      {roi.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{roi.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {product.extraOptions && (
            <div className="mt-16">
              <div className="flex items-center gap-2 text-brand-600">
                <Package className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Options &amp; Accompagnement
                </span>
              </div>
              <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                {product.extraOptionsTitle || 'Options à la carte'}
              </h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {product.extraOptions.map((opt) => (
                  <div
                    key={opt.name}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div>
                      <h4 className="text-base font-bold text-slate-900">{opt.name}</h4>
                      <p className="mt-1.5 text-sm font-extrabold text-brand-600">{opt.price}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {opt.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Deployment roadmap */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Mise en service rapide
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {product.deploymentTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:grid-cols-4">
            {product.deploymentSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-display text-xs font-bold text-white">
                    {step.step}
                  </span>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AfricaTrustBand />

      {/* Other SaaS products */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            Découvrez aussi nos autres solutions SaaS
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {otherProducts.map((other) => (
              <Link
                key={other.slug}
                href={`/produits/${other.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-brand-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold text-white ${other.accentBg}`}
                  >
                    {other.shortTag}
                  </span>
                  <span className="text-xs font-bold text-brand-600">{other.startingPrice}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-brand-600">
                  {other.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600">{other.shortSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}

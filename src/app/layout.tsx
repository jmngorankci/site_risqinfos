import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { MessageCircle } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { COMPANY } from '@/data/company';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: `${COMPANY.name} — Solutions SaaS Métiers pour l'Afrique (MENTOR & MyPressing)`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Éditeur panafricain de logiciels SaaS en FCFA : MENTOR COURTAGE (CIMA/ASACI), MENTOR SANTÉ (Tiers-payant), MENTOR IMMO (Gestion immobilière), MyPressing (PWA Hors-ligne) et Infogérance.",
  keywords: [
    'Risq-Informatiques',
    'SaaS Afrique',
    'logiciel FCFA',
    'MENTOR COURTAGE',
    'MENTOR SANTE',
    'MENTOR IMMO',
    'MyPressing',
    'logiciel assurance CIMA',
    'ASACI Centurion',
    'tiers-payant santé Afrique',
    'gestion immobilière Afrique',
    'logiciel pressing Afrique',
    'Abidjan',
  ],
  authors: [{ name: COMPANY.name }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: COMPANY.name,
    title: `${COMPANY.name} — Solutions SaaS Métiers pour toute l'Afrique`,
    description:
      'MENTOR COURTAGE, MENTOR SANTÉ, MENTOR IMMO & MyPressing : 4 solutions SaaS prêtes à déployer partout en Afrique avec tarifs transparents en FCFA.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COMPANY.name} — Solutions SaaS Métiers pour l'Afrique`,
    description:
      'Logiciels SaaS métiers en FCFA (Assurance, Santé, Immobilier, Pressing) commercialisés dans tous les pays africains.',
  },
  icons: {
    icon: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    url: COMPANY.siteUrl,
    email: COMPANY.contact.email,
    telephone: COMPANY.contact.phones[0].display,
    areaServed: 'Africa',
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.address.street,
      addressLocality: 'Abidjan',
      addressCountry: 'CI',
    },
  };

  return (
    <html lang="fr" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900 antialiased selection:bg-brand-500/20 selection:text-brand-700">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

        <a
          href={`https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(
            'Bonjour Risq-Informatiques, je souhaite obtenir des informations sur vos solutions SaaS.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter Risq-Informatiques sur WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition hover:scale-105 hover:bg-emerald-700"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </body>
    </html>
  );
}

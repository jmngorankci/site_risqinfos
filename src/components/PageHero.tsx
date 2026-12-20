import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #f15151 0%, transparent 45%), radial-gradient(circle at 80% 80%, #334155 0%, transparent 45%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Fil d'Ariane" className="mb-4 flex items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="transition hover:text-white">
            Accueil
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-brand-400">{breadcrumb}</span>
        </nav>
        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

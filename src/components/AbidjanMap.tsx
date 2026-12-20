import { ExternalLink, MapPin } from 'lucide-react';
import { COMPANY } from '../data/company';

export function AbidjanMap() {
  const { lat, lng } = COMPANY.address.coordinates;
  const bbox = `${lng - 0.01},${lat - 0.008},${lng + 0.01},${lat + 0.008}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <MapPin className="h-4 w-4 text-brand-500" />
          {COMPANY.address.city} — Immeuble Boriga
        </div>
        <a
          href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
        >
          Ouvrir la carte
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <iframe
        title="Localisation de Risq-Informatiques à Abidjan Plateau"
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
        className="h-72 w-full border-0 sm:h-80"
        loading="lazy"
      />
    </div>
  );
}

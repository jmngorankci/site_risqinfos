interface LogoProps {
  inverted?: boolean;
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm shadow-brand-500/30">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M16 3L5 8v8c0 6.8 4.7 11.9 11 13 6.3-1.1 11-6.2 11-13V8L16 3z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 16.5l3 3 6-6.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block font-display text-lg font-extrabold tracking-tight ${
            inverted ? 'text-white' : 'text-slate-900'
          }`}
        >
          Risq<span className="text-brand-500">-Informatiques</span>
        </span>
        <span
          className={`block text-[11px] font-medium tracking-wide uppercase ${
            inverted ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Solutions MENTOR &amp; SI
        </span>
      </div>
    </div>
  );
}

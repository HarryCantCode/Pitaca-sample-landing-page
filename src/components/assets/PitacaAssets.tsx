export type CardTheme = 'emerald' | 'terracotta' | 'sandstone';

export function PitacaLogo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-clay-bg" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14948A" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <linearGradient id="logo-clay-flap" x1="14" y1="20" x2="50" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F2ECE4" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#logo-clay-bg)" />
      <rect x="14" y="20" width="36" height="24" rx="8" fill="url(#logo-clay-flap)" />
      <circle cx="41" cy="32" r="4.2" fill="#E06D53" />
    </svg>
  );
}

const CARD_THEMES: Record<
  CardTheme,
  {
    bgStart: string;
    bgEnd: string;
    text: string;
    mutedText: string;
    chip: string;
    accentOrb: string;
    label: string;
  }
> = {
  emerald: {
    bgStart: '#148A7E',
    bgEnd: '#0B5C55',
    text: '#FFFDF9',
    mutedText: 'rgba(255, 253, 249, 0.72)',
    chip: '#F6D79C',
    accentOrb: 'rgba(224, 109, 83, 0.35)',
    label: 'Warm Emerald',
  },
  terracotta: {
    bgStart: '#E87E64',
    bgEnd: '#C8563C',
    text: '#FFFDF9',
    mutedText: 'rgba(255, 253, 249, 0.76)',
    chip: '#FDE6C4',
    accentOrb: 'rgba(255, 253, 249, 0.22)',
    label: 'Terracotta Coral',
  },
  sandstone: {
    bgStart: '#F7F1E8',
    bgEnd: '#E7DDD0',
    text: '#1C1917',
    mutedText: 'rgba(28, 25, 23, 0.65)',
    chip: '#D8B478',
    accentOrb: 'rgba(15, 118, 110, 0.16)',
    label: 'Warm Sandstone',
  },
};

export function ClayDebitCard({
  theme = 'emerald',
  holderName = 'ALEXANDER CRUZ',
  lastFour = '4829',
  className = '',
}: {
  theme?: CardTheme;
  holderName?: string;
  lastFour?: string;
  className?: string;
}) {
  const palette = CARD_THEMES[theme];

  return (
    <div
      className={`relative overflow-hidden rounded-[26px] p-6 select-none ${className}`.trim()}
      style={{
        background: `linear-gradient(135deg, ${palette.bgStart} 0%, ${palette.bgEnd} 100%)`,
        color: palette.text,
        boxShadow:
          '14px 20px 36px rgba(80, 60, 40, 0.20), inset 4px 4px 12px rgba(255, 255, 255, 0.32), inset -6px -6px 14px rgba(0, 0, 0, 0.16)',
      }}
    >
      {/* Tactile Clay Orbs */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full blur-xl"
        style={{ background: palette.accentOrb }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full blur-xl"
        style={{ background: 'rgba(255, 255, 255, 0.14)' }}
        aria-hidden="true"
      />

      {/* Top Row */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-bold tracking-tight text-lg" style={{ fontFamily: 'var(--font-display)' }}>
            Pitaca
          </span>
          <span
            className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.18)',
              color: palette.text,
            }}
          >
            Virtual
          </span>
        </div>

        {/* Contactless SVG */}
        <svg className="w-6 h-6 opacity-80" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8.5 14.5a3.5 3.5 0 0 0 0-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 17a7 7 0 0 0 0-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M15.5 19.5a10.5 10.5 0 0 0 0-15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* EMV Clay Chip */}
      <div className="relative mt-6 mb-5 flex items-center gap-3">
        <div
          className="h-8 w-11 rounded-lg"
          style={{
            background: `linear-gradient(135deg, ${palette.chip} 0%, color-mix(in oklab, ${palette.chip}, black 15%) 100%)`,
            boxShadow: 'inset 1px 1px 3px rgba(255,255,255,0.6), 0 2px 6px rgba(0,0,0,0.15)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Card Number */}
      <div className="relative flex items-center gap-3 text-base sm:text-lg font-semibold tracking-[0.18em] tabular-nums">
        <span style={{ color: palette.mutedText }}>••••</span>
        <span style={{ color: palette.mutedText }}>••••</span>
        <span style={{ color: palette.mutedText }}>••••</span>
        <span>{lastFour}</span>
      </div>

      {/* Footer Row */}
      <div className="relative mt-6 flex items-end justify-between text-xs">
        <div>
          <p className="uppercase tracking-wider text-[10px]" style={{ color: palette.mutedText }}>
            Card Holder
          </p>
          <p className="mt-0.5 font-semibold tracking-wide">{holderName}</p>
        </div>
        <div className="text-right">
          <p className="uppercase tracking-wider text-[10px]" style={{ color: palette.mutedText }}>
            Valid Thru
          </p>
          <p className="mt-0.5 font-semibold tabular-nums">09/29</p>
        </div>
      </div>
    </div>
  );
}

export function ClayVaultIllustration({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vault-coin" x1="16" y1="8" x2="44" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="vault-box" x1="10" y1="22" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14948A" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      <circle cx="34" cy="18" r="10" fill="url(#vault-coin)" />
      <rect x="10" y="22" width="44" height="32" rx="12" fill="url(#vault-box)" />
      <rect x="20" y="26" width="24" height="4" rx="2" fill="#0A4E48" />
      <circle cx="32" cy="41" r="6" fill="#FAF7F2" />
      <circle cx="32" cy="41" r="2.5" fill="#E06D53" />
    </svg>
  );
}

export function ClayShieldIllustration({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="shield-body" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E87E64" />
          <stop offset="100%" stopColor="#C8563C" />
        </linearGradient>
      </defs>
      <path
        d="M32 6L52 14V30C52 43.2 43.4 53.5 32 58C20.6 53.5 12 43.2 12 30V14L32 6Z"
        fill="url(#shield-body)"
      />
      <path
        d="M24 32L29.5 37.5L41 25.5"
        stroke="#FFFDF9"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

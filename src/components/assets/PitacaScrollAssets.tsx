type ClayPersonProps = {
  name: string;
  bgStart: string;
  bgEnd: string;
  shirtColor: string;
  className?: string;
};

export function ClayPersonBadge({
  name,
  bgStart,
  bgEnd,
  shirtColor,
  className = '',
}: ClayPersonProps) {
  return (
    <div
      className={`clay-card-elevated inline-flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 select-none ${className}`.trim()}
    >
      <svg className="h-10 w-10 shrink-0 rounded-full" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`avatar-${name}`} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={bgStart} />
            <stop offset="100%" stopColor={bgEnd} />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22" fill={`url(#avatar-${name})`} />
        {/* Head */}
        <circle cx="24" cy="18" r="7" fill="#FFFDF9" />
        {/* Shoulders */}
        <path
          d="M11 40C12.5 32.5 17.5 29 24 29C30.5 29 35.5 32.5 37 40"
          fill={shirtColor}
        />
      </svg>
      <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
        {name}
      </span>
    </div>
  );
}

export function ClayCoinAsset({
  symbol = '$',
  className = 'h-14 w-14',
}: {
  symbol?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-full select-none ${className}`.trim()}
      style={{
        background: 'linear-gradient(135deg, #FCD34D 0%, #D97706 100%)',
        color: '#FFFDF9',
        boxShadow:
          '10px 14px 24px rgba(180, 110, 20, 0.24), inset 3px 3px 8px rgba(255, 255, 255, 0.65), inset -4px -4px 10px rgba(146, 64, 14, 0.35)',
      }}
      aria-hidden="true"
    >
      <div
        className="flex h-[74%] w-[74%] items-center justify-center rounded-full border-2 border-white/40 font-extrabold text-lg"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {symbol}
      </div>
    </div>
  );
}

export function ClayMoneyPill({
  amount = '+$120.00',
  label = 'Instant Transfer',
  className = '',
}: {
  amount?: string;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`clay-card-elevated inline-flex items-center gap-3 rounded-2xl px-4 py-2.5 select-none ${className}`.trim()}
    >
      <ClayCoinAsset className="h-9 w-9 text-sm" />
      <div>
        <p className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
          {label}
        </p>
        <p
          className="text-sm font-extrabold tabular-nums text-[var(--accent-primary)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {amount}
        </p>
      </div>
    </div>
  );
}

export function ClayMiniCardAsset({
  variant = 'coral',
  className = '',
}: {
  variant?: 'coral' | 'emerald';
  className?: string;
}) {
  const isCoral = variant === 'coral';
  return (
    <div
      className={`relative h-20 w-32 rounded-2xl p-3 select-none ${className}`.trim()}
      style={{
        background: isCoral
          ? 'linear-gradient(135deg, #E87E64 0%, #C8563C 100%)'
          : 'linear-gradient(135deg, #14948A 0%, #0F766E 100%)',
        color: '#FFFDF9',
        boxShadow:
          '10px 14px 26px rgba(120, 80, 50, 0.22), inset 3px 3px 8px rgba(255, 255, 255, 0.38), inset -4px -4px 10px rgba(0, 0, 0, 0.18)',
      }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-extrabold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
          Pitaca
        </span>
        <span className="h-2.5 w-4 rounded-sm bg-[#FDE6C4]/90" />
      </div>
      <div className="mt-5 flex items-center justify-between text-[10px] font-semibold tracking-widest opacity-85 tabular-nums">
        <span>••••</span>
        <span>4829</span>
      </div>
    </div>
  );
}

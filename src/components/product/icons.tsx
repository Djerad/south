function Shadow() {
  return <ellipse cx="60" cy="96" rx="40" ry="5" className="fill-car-shade" />;
}

export function HeadlightIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Headlight">
      <Shadow />
      <path
        d="M20 58 C20 46 32 38 48 37 L84 35 C96 35 100 44 96 52 L86 70 C82 78 72 82 60 82 L34 80 C24 79 20 70 20 58 Z"
        className="fill-ink"
      />
      <circle cx="42" cy="58" r="9" className="fill-car-glass" />
      <circle cx="42" cy="58" r="4" className="fill-white" />
      <circle cx="64" cy="60" r="6" className="fill-car-glass" />
      <path d="M30 46 L78 42" stroke="currentColor" className="text-white" strokeWidth="2" fill="none" />
      <path d="M70 66 L88 62" className="stroke-orange" strokeWidth="3" fill="none" />
    </svg>
  );
}

export function AlternatorIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Alternator">
      <Shadow />
      <circle cx="60" cy="58" r="30" className="fill-car-grey" />
      <circle cx="60" cy="58" r="30" fill="none" className="stroke-ink" strokeWidth="2" />
      <circle cx="60" cy="58" r="12" className="fill-ink" />
      <circle cx="60" cy="58" r="5" className="fill-car-grey" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = 60 + Math.cos(angle) * 30;
        const y = 58 + Math.sin(angle) * 30;
        return <circle key={i} cx={x} cy={y} r="3" className="fill-ink" />;
      })}
    </svg>
  );
}

export function BrakeDiscIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Brake discs">
      <Shadow />
      <circle cx="60" cy="58" r="32" className="fill-car-grey" />
      <circle cx="60" cy="58" r="32" fill="none" className="stroke-ink" strokeWidth="2" />
      <circle cx="60" cy="58" r="18" fill="none" className="stroke-ink" strokeWidth="1.5" />
      <circle cx="60" cy="58" r="6" className="fill-ink" />
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const x = 60 + Math.cos(angle) * 11;
        const y = 58 + Math.sin(angle) * 11;
        return <circle key={i} cx={x} cy={y} r="2" className="fill-ink" />;
      })}
    </svg>
  );
}

export function CosmeticBottleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cosmetic bottle">
      <Shadow />
      <rect x="38" y="30" width="10" height="10" className="fill-ink" />
      <rect x="34" y="40" width="18" height="50" className="fill-orange" />
      <rect x="34" y="40" width="18" height="6" className="fill-car-shade" />
      <rect x="58" y="48" width="26" height="42" className="fill-tint" stroke="currentColor" strokeWidth="1" />
      <rect x="58" y="48" width="26" height="10" className="fill-action" />
      <rect x="64" y="64" width="14" height="2" className="fill-action" />
      <rect x="64" y="70" width="10" height="2" className="fill-muted" />
    </svg>
  );
}

export function SheetMaskIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Sheet masks">
      <Shadow />
      <rect x="34" y="40" width="52" height="50" className="fill-tint" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="58" r="10" fill="none" className="stroke-action" strokeWidth="1.5" />
      <path d="M52 62 a8 8 0 0 0 16 0" fill="none" className="stroke-action" strokeWidth="1.5" />
      <rect x="42" y="78" width="36" height="4" className="fill-action" />
    </svg>
  );
}

export function NoodlesIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Instant noodles">
      <Shadow />
      <rect x="32" y="38" width="56" height="52" className="fill-car-red" />
      <rect x="32" y="38" width="56" height="14" className="fill-white" />
      <rect x="40" y="42" width="40" height="6" className="fill-car-red" />
      <circle cx="60" cy="70" r="14" fill="none" className="stroke-white" strokeWidth="2" />
    </svg>
  );
}

export function BoxIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Box">
      <Shadow />
      <path d="M22 46 L60 32 L98 46 L60 60 Z" className="fill-tint" stroke="currentColor" strokeWidth="1" />
      <path d="M22 46 L22 82 L60 96 L60 60 Z" className="fill-orange" />
      <path d="M98 46 L98 82 L60 96 L60 60 Z" className="fill-car-orange" />
      <path d="M40 38 L78 52" stroke="currentColor" className="text-action" strokeWidth="2" fill="none" />
    </svg>
  );
}

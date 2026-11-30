interface PortraitSlotProps {
  className?: string;
}

export function HeroPortraitSlot({ className = "" }: PortraitSlotProps) {
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-surface via-surface-raised to-surface-subtle p-6 sm:p-8 shadow-sm ${className}`}
      aria-label="Engineering visual container"
    >
      {/* Decorative tech grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(var(--foreground) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
        aria-hidden="true"
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-border/70 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan animate-pulse" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground-muted">
            Full-Stack Engineering
          </span>
        </div>
        <span className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-foreground-subtle">
          EST. 2021
        </span>
      </div>

      {/* Center Abstract Graphic / Portrait Accommodation */}
      <div className="relative z-10 my-6 flex flex-col items-center justify-center text-center">
        <div className="relative mb-4 flex h-28 w-28 items-center justify-center rounded-2xl border border-border/80 bg-surface shadow-inner">
          {/* Subtle geometric monogram / technical visual */}
          <svg
            className="h-16 w-16 text-cyan/80"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              x="8"
              y="8"
              width="48"
              height="48"
              rx="8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <path
              d="M18 42 L26 22 L34 38 L42 26 L46 42"
              stroke="var(--indigo)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="26" cy="22" r="3" fill="var(--cyan)" />
            <circle cx="34" cy="38" r="3" fill="var(--indigo)" />
            <circle cx="42" cy="26" r="3" fill="var(--cyan)" />
          </svg>
          <div className="absolute -bottom-2 -right-2 rounded-md border border-cyan/40 bg-surface px-1.5 py-0.5 font-mono text-[9px] font-bold text-cyan">
            mjc.
          </div>
        </div>

        <p className="font-display text-base font-bold text-foreground">
          Michael Jay Castillo
        </p>
        <p className="mt-1 max-w-[220px] font-mono text-xs text-foreground-muted">
          Frontend architecture &amp; backend systems delivery
        </p>
      </div>

      {/* Bottom Verified Statistics */}
      <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-border/70 pt-4 text-center">
        <div className="rounded-lg bg-surface/60 p-2 border border-border/60">
          <div className="font-display text-lg font-bold text-cyan">5+</div>
          <div className="font-mono text-[10px] text-foreground-subtle">
            Years Exp.
          </div>
        </div>
        <div className="rounded-lg bg-surface/60 p-2 border border-border/60">
          <div className="font-display text-lg font-bold text-indigo">4</div>
          <div className="font-mono text-[10px] text-foreground-subtle">
            Employers
          </div>
        </div>
        <div className="rounded-lg bg-surface/60 p-2 border border-border/60">
          <div className="font-display text-lg font-bold text-foreground">
            6
          </div>
          <div className="font-mono text-[10px] text-foreground-subtle">
            Case Studies
          </div>
        </div>
      </div>
    </div>
  );
}

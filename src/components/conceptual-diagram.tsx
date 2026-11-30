export function ConceptualArchitectureDiagram() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-border bg-surface-subtle p-6"
      aria-label="Conceptual system architecture diagram"
      role="img"
    >
      <div className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan" />
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-foreground-muted">
            Conceptual Architecture
          </span>
        </div>
        <span className="rounded border border-border/80 bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-foreground-subtle">
          Labeled Abstract
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Frontend Layer */}
        <div className="rounded-lg border border-border bg-surface p-4 transition-all hover:border-cyan/40">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-cyan">
              01 / Frontend
            </span>
            <div className="h-1.5 w-1.5 rounded-full bg-cyan/60" />
          </div>
          <p className="font-display text-sm font-medium text-foreground">
            Next.js & React App Router
          </p>
          <p className="mt-1 text-xs text-foreground-muted">
            Responsive interfaces, reusable components, and static pages.
          </p>
        </div>

        {/* API & Services Layer */}
        <div className="rounded-lg border border-border bg-surface p-4 transition-all hover:border-indigo/40">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-indigo">
              02 / Core & APIs
            </span>
            <div className="h-1.5 w-1.5 rounded-full bg-indigo/60" />
          </div>
          <p className="font-display text-sm font-medium text-foreground">
            Spring Boot & Modern APIs
          </p>
          <p className="mt-1 text-xs text-foreground-muted">
            Modular enterprise services, secure auth, tenant isolation.
          </p>
        </div>

        {/* Data Layer */}
        <div className="rounded-lg border border-border bg-surface p-4 transition-all hover:border-border-focus">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-foreground-subtle">
              03 / Data Layer
            </span>
            <div className="h-1.5 w-1.5 rounded-full bg-foreground-subtle/60" />
          </div>
          <p className="font-display text-sm font-medium text-foreground">
            Relational Persistence
          </p>
          <p className="mt-1 text-xs text-foreground-muted">
            Structured schemas, transactional integrity with PostgreSQL & MySQL.
          </p>
        </div>
      </div>

      {/* SVG Circuit Connector */}
      <div className="mt-4 flex items-center justify-center pt-2">
        <svg
          className="h-6 w-full max-w-md text-border"
          fill="none"
          viewBox="0 0 360 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M20 12 H160 M200 12 H340"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="20" cy="12" r="3" fill="var(--cyan)" />
          <circle cx="180" cy="12" r="4" fill="var(--indigo)" />
          <circle cx="340" cy="12" r="3" fill="var(--foreground-muted)" />
        </svg>
      </div>
    </div>
  );
}

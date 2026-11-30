interface IllustrationProps {
  className?: string;
}

export function FrontendModernizationIllustration({
  className = "",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Conceptual architecture transition from legacy React to modern Next.js and Material UI"
    >
      <rect
        width="400"
        height="220"
        rx="12"
        fill="var(--surface-subtle)"
        stroke="var(--border)"
        strokeWidth="1"
      />

      {/* Grid Pattern */}
      <defs>
        <pattern
          id="fm-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id="fm-flow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--indigo)" stopOpacity="0.4" />
          <stop offset="50%" stopColor="var(--cyan)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--cyan)" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" rx="12" fill="url(#fm-grid)" />

      {/* Left Node: Legacy React Component Hierarchy */}
      <g transform="translate(30, 40)">
        <rect
          width="130"
          height="140"
          rx="8"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <rect
          x="12"
          y="14"
          width="70"
          height="10"
          rx="3"
          fill="var(--foreground-subtle)"
          fillOpacity="0.5"
        />
        <circle
          cx="112"
          cy="19"
          r="4"
          fill="var(--foreground-subtle)"
          fillOpacity="0.4"
        />

        {/* Tree lines */}
        <path
          d="M25 40 v80 M25 55 h30 M25 85 h40 M25 115 h25"
          stroke="var(--border-focus)"
          strokeWidth="1.5"
        />
        <rect
          x="60"
          y="48"
          width="55"
          height="14"
          rx="4"
          fill="var(--surface-raised)"
          stroke="var(--border)"
        />
        <rect
          x="70"
          y="78"
          width="45"
          height="14"
          rx="4"
          fill="var(--surface-raised)"
          stroke="var(--border)"
        />
        <rect
          x="55"
          y="108"
          width="60"
          height="14"
          rx="4"
          fill="var(--surface-raised)"
          stroke="var(--border)"
        />
        <text
          x="12"
          y="132"
          fill="var(--foreground-subtle)"
          fontSize="9"
          fontFamily="var(--font-mono)"
        >
          Legacy React
        </text>
      </g>

      {/* Center Modernization Flow / Pipeline */}
      <g transform="translate(165, 95)">
        <path
          d="M0 15 H65"
          stroke="url(#fm-flow)"
          strokeWidth="2.5"
          strokeDasharray="4 3"
        />
        <polygon points="68,15 58,10 58,20" fill="var(--cyan)" />
        <circle
          cx="34"
          cy="15"
          r="14"
          fill="var(--surface)"
          stroke="var(--cyan)"
          strokeWidth="1.5"
        />
        <path
          d="M28 15 L32 19 L40 11"
          stroke="var(--cyan)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="34"
          y="38"
          textAnchor="middle"
          fill="var(--cyan)"
          fontSize="8.5"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          MODERNIZE
        </text>
      </g>

      {/* Right Node: Next.js + MUI Structured Modular Architecture */}
      <g transform="translate(240, 35)">
        <rect
          width="135"
          height="150"
          rx="8"
          fill="var(--surface)"
          stroke="var(--cyan)"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
        <rect
          x="12"
          y="12"
          width="75"
          height="10"
          rx="3"
          fill="var(--cyan)"
          fillOpacity="0.3"
        />
        <circle cx="118" cy="17" r="4" fill="var(--cyan)" />

        {/* Modular Layer Stacks */}
        <g transform="translate(12, 32)">
          <rect
            width="111"
            height="24"
            rx="5"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <rect
            x="8"
            y="7"
            width="40"
            height="10"
            rx="3"
            fill="var(--indigo)"
            fillOpacity="0.3"
          />
          <text
            x="54"
            y="16"
            fill="var(--foreground)"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            App Router
          </text>
        </g>
        <g transform="translate(12, 62)">
          <rect
            width="111"
            height="24"
            rx="5"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <rect
            x="8"
            y="7"
            width="40"
            height="10"
            rx="3"
            fill="var(--cyan)"
            fillOpacity="0.3"
          />
          <text
            x="54"
            y="16"
            fill="var(--foreground)"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            MUI Theming
          </text>
        </g>
        <g transform="translate(12, 92)">
          <rect
            width="111"
            height="24"
            rx="5"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <rect
            x="8"
            y="7"
            width="40"
            height="10"
            rx="3"
            fill="var(--foreground-muted)"
            fillOpacity="0.3"
          />
          <text
            x="54"
            y="16"
            fill="var(--foreground)"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            Shared State
          </text>
        </g>
        <text
          x="12"
          y="138"
          fill="var(--cyan)"
          fontSize="9"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          Next.js + MUI
        </text>
      </g>

      {/* Conceptual watermark */}
      <text
        x="385"
        y="210"
        textAnchor="end"
        fill="var(--foreground-subtle)"
        fillOpacity="0.5"
        fontSize="8"
        fontFamily="var(--font-mono)"
      >
        CONCEPTUAL ABSTRACTION
      </text>
    </svg>
  );
}

export function MultiTenantBillingIllustration({
  className = "",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Conceptual diagram of multi-tenant billing architecture with isolated Stripe configurations"
    >
      <rect
        width="400"
        height="220"
        rx="12"
        fill="var(--surface-subtle)"
        stroke="var(--border)"
        strokeWidth="1"
      />
      <g opacity="0.1" stroke="var(--border-focus)" strokeWidth="1">
        <line x1="0" y1="55" x2="400" y2="55" />
        <line x1="0" y1="110" x2="400" y2="110" />
        <line x1="0" y1="165" x2="400" y2="165" />
        <line x1="100" y1="0" x2="100" y2="220" />
        <line x1="200" y1="0" x2="200" y2="220" />
        <line x1="300" y1="0" x2="300" y2="220" />
      </g>

      {/* Central Core Dispatcher */}
      <g transform="translate(30, 75)">
        <rect
          width="100"
          height="70"
          rx="8"
          fill="var(--surface)"
          stroke="var(--indigo)"
          strokeWidth="1.5"
        />
        <text
          x="50"
          y="32"
          textAnchor="middle"
          fill="var(--foreground)"
          fontSize="10"
          fontFamily="var(--font-display)"
          fontWeight="600"
        >
          Core Billing
        </text>
        <text
          x="50"
          y="48"
          textAnchor="middle"
          fill="var(--foreground-muted)"
          fontSize="8"
          fontFamily="var(--font-mono)"
        >
          Tenant Resolver
        </text>
        <circle cx="50" cy="58" r="3" fill="var(--indigo)" />
      </g>

      {/* Splitting Paths */}
      <path
        d="M130 100 C155 100, 160 55, 185 55"
        stroke="var(--cyan)"
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <path d="M130 110 H185" stroke="var(--indigo)" strokeWidth="2" />
      <path
        d="M130 120 C155 120, 160 165, 185 165"
        stroke="var(--cyan)"
        strokeWidth="2"
        strokeDasharray="3 3"
      />

      {/* Tenant Blocks */}
      {[
        { y: 25, label: "Tenant A", key: "Stripe Key A", color: "var(--cyan)" },
        {
          y: 80,
          label: "Tenant B",
          key: "Stripe Key B",
          color: "var(--indigo)",
        },
        {
          y: 135,
          label: "Tenant C",
          key: "Stripe Key C",
          color: "var(--cyan)",
        },
      ].map((tenant, i) => (
        <g key={i} transform={`translate(185, ${tenant.y})`}>
          <rect
            width="180"
            height="48"
            rx="6"
            fill="var(--surface)"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <circle cx="16" cy="24" r="5" fill={tenant.color} />
          <text
            x="30"
            y="22"
            fill="var(--foreground)"
            fontSize="9.5"
            fontFamily="var(--font-display)"
            fontWeight="600"
          >
            {tenant.label}
          </text>
          <text
            x="30"
            y="36"
            fill="var(--foreground-subtle)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            Direct Client Transaction
          </text>
          <rect
            x="110"
            y="14"
            width="60"
            height="20"
            rx="4"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <text
            x="140"
            y="27"
            textAnchor="middle"
            fill="var(--foreground-muted)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            {tenant.key}
          </text>
        </g>
      ))}

      <text
        x="385"
        y="210"
        textAnchor="end"
        fill="var(--foreground-subtle)"
        fillOpacity="0.5"
        fontSize="8"
        fontFamily="var(--font-mono)"
      >
        CONCEPTUAL ABSTRACTION
      </text>
    </svg>
  );
}

export function WorkforcePlanningIllustration({
  className = "",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Conceptual diagram of responsive workforce allocation interface and hierarchical data planning"
    >
      <rect
        width="400"
        height="220"
        rx="12"
        fill="var(--surface-subtle)"
        stroke="var(--border)"
        strokeWidth="1"
      />

      {/* Dashboard frame */}
      <g transform="translate(25, 25)">
        <rect
          width="350"
          height="170"
          rx="8"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1.2"
        />

        {/* Top bar */}
        <line
          x1="0"
          y1="32"
          x2="350"
          y2="32"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <circle cx="18" cy="16" r="4" fill="var(--cyan)" />
        <circle cx="32" cy="16" r="4" fill="var(--indigo)" />
        <circle cx="46" cy="16" r="4" fill="var(--foreground-subtle)" />
        <rect
          x="70"
          y="11"
          width="110"
          height="10"
          rx="3"
          fill="var(--surface-raised)"
        />

        {/* Sidebar */}
        <line
          x1="85"
          y1="32"
          x2="85"
          y2="170"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <rect
          x="12"
          y="45"
          width="60"
          height="8"
          rx="2"
          fill="var(--foreground-muted)"
          fillOpacity="0.4"
        />
        <rect
          x="12"
          y="62"
          width="50"
          height="8"
          rx="2"
          fill="var(--foreground-subtle)"
          fillOpacity="0.3"
        />
        <rect
          x="12"
          y="79"
          width="55"
          height="8"
          rx="2"
          fill="var(--foreground-subtle)"
          fillOpacity="0.3"
        />
        <rect
          x="12"
          y="96"
          width="45"
          height="8"
          rx="2"
          fill="var(--foreground-subtle)"
          fillOpacity="0.3"
        />

        {/* Main Content: Timeline / Resource Matrix */}
        <g transform="translate(98, 42)">
          {/* Header Row */}
          <rect width="240" height="18" rx="4" fill="var(--surface-raised)" />
          <text
            x="12"
            y="12"
            fill="var(--foreground-muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            RESOURCE POOL
          </text>
          <text
            x="120"
            y="12"
            fill="var(--foreground-muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            ALLOCATION SCHEDULE
          </text>

          {/* Allocation bars */}
          {[
            {
              y: 26,
              name: "Engineering",
              offset: 100,
              width: 85,
              color: "var(--cyan)",
            },
            {
              y: 52,
              name: "Operations",
              offset: 130,
              width: 95,
              color: "var(--indigo)",
            },
            {
              y: 78,
              name: "Strategy",
              offset: 110,
              width: 70,
              color: "var(--cyan)",
            },
            {
              y: 104,
              name: "Analytics",
              offset: 145,
              width: 80,
              color: "var(--indigo)",
            },
          ].map((row, idx) => (
            <g key={idx} transform={`translate(0, ${row.y})`}>
              <line
                x1="0"
                y1="18"
                x2="240"
                y2="18"
                stroke="var(--border-subtle)"
                strokeWidth="1"
              />
              <text
                x="8"
                y="13"
                fill="var(--foreground)"
                fontSize="8.5"
                fontFamily="var(--font-display)"
              >
                {row.name}
              </text>
              <rect
                x={row.offset}
                y="3"
                width={row.width}
                height="12"
                rx="3"
                fill={row.color}
                fillOpacity="0.25"
                stroke={row.color}
                strokeWidth="1"
              />
              <circle cx={row.offset + 8} cy="9" r="2.5" fill={row.color} />
            </g>
          ))}
        </g>
      </g>

      <text
        x="385"
        y="210"
        textAnchor="end"
        fill="var(--foreground-subtle)"
        fillOpacity="0.5"
        fontSize="8"
        fontFamily="var(--font-mono)"
      >
        CONCEPTUAL ABSTRACTION
      </text>
    </svg>
  );
}

export function AIStrategyGeneratorIllustration({
  className = "",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Conceptual diagram of prompt ingestion, contextual synthesis, and structured strategy plan generation"
    >
      <rect
        width="400"
        height="220"
        rx="12"
        fill="var(--surface-subtle)"
        stroke="var(--border)"
        strokeWidth="1"
      />

      {/* Input Stage */}
      <g transform="translate(30, 45)">
        <rect
          width="90"
          height="130"
          rx="8"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <rect
          x="12"
          y="14"
          width="45"
          height="8"
          rx="2"
          fill="var(--foreground-muted)"
          fillOpacity="0.5"
        />
        <rect
          x="12"
          y="32"
          width="66"
          height="6"
          rx="2"
          fill="var(--surface-raised)"
        />
        <rect
          x="12"
          y="44"
          width="55"
          height="6"
          rx="2"
          fill="var(--surface-raised)"
        />
        <rect
          x="12"
          y="56"
          width="60"
          height="6"
          rx="2"
          fill="var(--surface-raised)"
        />
        <rect
          x="12"
          y="74"
          width="66"
          height="22"
          rx="4"
          fill="var(--surface-raised)"
          stroke="var(--border)"
        />
        <text
          x="16"
          y="88"
          fill="var(--cyan)"
          fontSize="7"
          fontFamily="var(--font-mono)"
        >
          User Goals
        </text>
        <text
          x="12"
          y="118"
          fill="var(--foreground-subtle)"
          fontSize="8"
          fontFamily="var(--font-mono)"
        >
          Input Data
        </text>
      </g>

      {/* Connecting Flow 1 */}
      <path
        d="M120 110 H160"
        stroke="var(--cyan)"
        strokeWidth="2"
        strokeDasharray="3 3"
      />

      {/* AI Reasoning Core */}
      <g transform="translate(160, 55)">
        <rect
          width="80"
          height="110"
          rx="10"
          fill="var(--surface)"
          stroke="var(--indigo)"
          strokeWidth="1.5"
        />
        <circle
          cx="40"
          cy="40"
          r="18"
          fill="var(--indigo)"
          fillOpacity="0.15"
          stroke="var(--indigo)"
          strokeWidth="1.5"
        />
        {/* Node connections inside AI core */}
        <circle cx="34" cy="36" r="3" fill="var(--cyan)" />
        <circle cx="46" cy="36" r="3" fill="var(--indigo)" />
        <circle cx="40" cy="46" r="3" fill="var(--cyan)" />
        <line
          x1="34"
          y1="36"
          x2="46"
          y2="36"
          stroke="var(--cyan)"
          strokeWidth="1"
        />
        <line
          x1="34"
          y1="36"
          x2="40"
          y2="46"
          stroke="var(--cyan)"
          strokeWidth="1"
        />
        <line
          x1="46"
          y1="36"
          x2="40"
          y2="46"
          stroke="var(--indigo)"
          strokeWidth="1"
        />

        <text
          x="40"
          y="74"
          textAnchor="middle"
          fill="var(--foreground)"
          fontSize="8.5"
          fontFamily="var(--font-display)"
          fontWeight="600"
        >
          Contextual
        </text>
        <text
          x="40"
          y="86"
          textAnchor="middle"
          fill="var(--foreground)"
          fontSize="8.5"
          fontFamily="var(--font-display)"
          fontWeight="600"
        >
          Synthesis
        </text>
        <text
          x="40"
          y="100"
          textAnchor="middle"
          fill="var(--indigo)"
          fontSize="7"
          fontFamily="var(--font-mono)"
        >
          AI Engine
        </text>
      </g>

      {/* Connecting Flow 2 */}
      <path
        d="M240 110 H280"
        stroke="var(--cyan)"
        strokeWidth="2"
        strokeDasharray="3 3"
      />

      {/* Structured Strategy Output */}
      <g transform="translate(280, 40)">
        <rect
          width="90"
          height="140"
          rx="8"
          fill="var(--surface)"
          stroke="var(--cyan)"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
        <rect
          x="12"
          y="14"
          width="55"
          height="8"
          rx="2"
          fill="var(--cyan)"
          fillOpacity="0.3"
        />

        {/* Generated Action Steps */}
        {[32, 54, 76, 98].map((y, idx) => (
          <g key={idx} transform={`translate(10, ${y})`}>
            <rect
              width="70"
              height="16"
              rx="3"
              fill="var(--surface-raised)"
              stroke="var(--border)"
            />
            <circle cx="8" cy="8" r="3" fill="var(--cyan)" />
            <rect
              x="16"
              y="5"
              width="46"
              height="6"
              rx="2"
              fill="var(--foreground-muted)"
              fillOpacity="0.4"
            />
          </g>
        ))}
        <text
          x="12"
          y="128"
          fill="var(--cyan)"
          fontSize="8"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          Strategy Plan
        </text>
      </g>

      <text
        x="385"
        y="210"
        textAnchor="end"
        fill="var(--foreground-subtle)"
        fillOpacity="0.5"
        fontSize="8"
        fontFamily="var(--font-mono)"
      >
        CONCEPTUAL ABSTRACTION
      </text>
    </svg>
  );
}

export function CISMCMSIllustration({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Conceptual diagram of Content Management System editorial dashboard and public website publishing pipeline"
    >
      <rect
        width="400"
        height="220"
        rx="12"
        fill="var(--surface-subtle)"
        stroke="var(--border)"
        strokeWidth="1"
      />

      {/* Left: CMS Editor Console */}
      <g transform="translate(30, 35)">
        <rect
          width="145"
          height="150"
          rx="8"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        <rect
          x="12"
          y="12"
          width="60"
          height="10"
          rx="3"
          fill="var(--indigo)"
          fillOpacity="0.3"
        />
        <text
          x="76"
          y="20"
          fill="var(--foreground)"
          fontSize="8"
          fontFamily="var(--font-mono)"
        >
          CMS Core
        </text>

        {/* Editor controls */}
        <g transform="translate(12, 34)">
          <rect
            width="121"
            height="22"
            rx="4"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <text
            x="8"
            y="14"
            fill="var(--foreground-muted)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            Academic News &amp; Events
          </text>
        </g>
        <g transform="translate(12, 62)">
          <rect
            width="121"
            height="22"
            rx="4"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <text
            x="8"
            y="14"
            fill="var(--foreground-muted)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            Curriculum Content
          </text>
        </g>
        <g transform="translate(12, 90)">
          <rect
            width="121"
            height="22"
            rx="4"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <text
            x="8"
            y="14"
            fill="var(--foreground-muted)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            Media Library Asset
          </text>
        </g>
        <rect
          x="12"
          y="120"
          width="75"
          height="18"
          rx="4"
          fill="var(--indigo)"
          fillOpacity="0.2"
          stroke="var(--indigo)"
        />
        <text
          x="50"
          y="132"
          textAnchor="middle"
          fill="var(--indigo)"
          fontSize="8"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          Publish Flow
        </text>
      </g>

      {/* Sync / Translation Pipeline */}
      <g transform="translate(185, 95)">
        <path
          d="M0 15 H30"
          stroke="var(--cyan)"
          strokeWidth="2"
          strokeDasharray="3 3"
        />
        <circle
          cx="15"
          cy="15"
          r="9"
          fill="var(--surface)"
          stroke="var(--border)"
        />
        <path
          d="M12 15 L18 15 M15 12 L15 18"
          stroke="var(--cyan)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Right: Public School Brochure Portal & CISM Connect */}
      <g transform="translate(225, 30)">
        <rect
          width="145"
          height="160"
          rx="8"
          fill="var(--surface)"
          stroke="var(--cyan)"
          strokeWidth="1.2"
        />

        {/* Browser bar */}
        <line
          x1="0"
          y1="24"
          x2="145"
          y2="24"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <circle cx="12" cy="12" r="3" fill="var(--cyan)" />
        <circle cx="20" cy="12" r="3" fill="var(--indigo)" />
        <circle cx="28" cy="12" r="3" fill="var(--foreground-subtle)" />
        <rect
          x="42"
          y="7"
          width="80"
          height="10"
          rx="3"
          fill="var(--surface-raised)"
        />

        {/* Hero Banner representation */}
        <rect
          x="10"
          y="32"
          width="125"
          height="42"
          rx="5"
          fill="var(--surface-raised)"
          stroke="var(--border)"
        />
        <rect
          x="18"
          y="42"
          width="55"
          height="8"
          rx="2"
          fill="var(--cyan)"
          fillOpacity="0.3"
        />
        <rect
          x="18"
          y="54"
          width="75"
          height="6"
          rx="2"
          fill="var(--foreground-subtle)"
          fillOpacity="0.4"
        />

        {/* Grid items */}
        <g transform="translate(10, 82)">
          <rect
            width="58"
            height="34"
            rx="4"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <rect
            x="6"
            y="8"
            width="30"
            height="5"
            rx="1.5"
            fill="var(--foreground-muted)"
            fillOpacity="0.4"
          />
          <rect
            x="67"
            width="58"
            height="34"
            rx="4"
            fill="var(--surface-raised)"
            stroke="var(--border)"
          />
          <rect
            x="73"
            y="8"
            width="30"
            height="5"
            rx="1.5"
            fill="var(--foreground-muted)"
            fillOpacity="0.4"
          />
        </g>

        <rect
          x="10"
          y="124"
          width="125"
          height="24"
          rx="4"
          fill="var(--surface-raised)"
          stroke="var(--border-subtle)"
        />
        <text
          x="72"
          y="139"
          textAnchor="middle"
          fill="var(--foreground-subtle)"
          fontSize="7.5"
          fontFamily="var(--font-mono)"
        >
          CISM Connect Support
        </text>
      </g>

      <text
        x="385"
        y="210"
        textAnchor="end"
        fill="var(--foreground-subtle)"
        fillOpacity="0.5"
        fontSize="8"
        fontFamily="var(--font-mono)"
      >
        CONCEPTUAL ABSTRACTION
      </text>
    </svg>
  );
}

export function CorporateWebsitesIllustration({
  className = "",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Conceptual diagram of multi-brand corporate website portfolio management and modular maintenance"
    >
      <rect
        width="400"
        height="220"
        rx="12"
        fill="var(--surface-subtle)"
        stroke="var(--border)"
        strokeWidth="1"
      />

      {/* Central Brand Controller */}
      <g transform="translate(30, 75)">
        <rect
          width="105"
          height="70"
          rx="8"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        <text
          x="52"
          y="30"
          textAnchor="middle"
          fill="var(--foreground)"
          fontSize="9.5"
          fontFamily="var(--font-display)"
          fontWeight="600"
        >
          Corporate
        </text>
        <text
          x="52"
          y="44"
          textAnchor="middle"
          fill="var(--foreground)"
          fontSize="9.5"
          fontFamily="var(--font-display)"
          fontWeight="600"
        >
          Portfolio
        </text>
        <text
          x="52"
          y="58"
          textAnchor="middle"
          fill="var(--foreground-subtle)"
          fontSize="7.5"
          fontFamily="var(--font-mono)"
        >
          CMS Maintenance
        </text>
      </g>

      {/* Fan out lines */}
      <path
        d="M135 98 C160 98, 165 52, 190 52"
        stroke="var(--cyan)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <path d="M135 110 H190" stroke="var(--indigo)" strokeWidth="1.5" />
      <path
        d="M135 122 C160 122, 165 168, 190 168"
        stroke="var(--cyan)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* 3 Brand Website Tiles */}
      {[
        {
          y: 25,
          label: "Brand Site A",
          role: "Land & Real Estate Portal",
          color: "var(--cyan)",
        },
        {
          y: 82,
          label: "Brand Site B",
          role: "Residential Community Hub",
          color: "var(--indigo)",
        },
        {
          y: 139,
          label: "Brand Site C",
          role: "Regional Development Site",
          color: "var(--cyan)",
        },
      ].map((site, i) => (
        <g key={i} transform={`translate(190, ${site.y})`}>
          <rect
            width="175"
            height="46"
            rx="6"
            fill="var(--surface)"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <circle cx="15" cy="23" r="4.5" fill={site.color} />
          <text
            x="28"
            y="21"
            fill="var(--foreground)"
            fontSize="9"
            fontFamily="var(--font-display)"
            fontWeight="600"
          >
            {site.label}
          </text>
          <text
            x="28"
            y="34"
            fill="var(--foreground-muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            {site.role}
          </text>

          {/* Mini UI wireframe */}
          <rect
            x="135"
            y="12"
            width="28"
            height="22"
            rx="3"
            fill="var(--surface-raised)"
            stroke="var(--border-subtle)"
          />
          <line
            x1="139"
            y1="17"
            x2="155"
            y2="17"
            stroke="var(--foreground-subtle)"
            strokeWidth="1"
          />
          <line
            x1="139"
            y1="22"
            x2="151"
            y2="22"
            stroke="var(--foreground-subtle)"
            strokeWidth="1"
          />
        </g>
      ))}

      <text
        x="385"
        y="210"
        textAnchor="end"
        fill="var(--foreground-subtle)"
        fillOpacity="0.5"
        fontSize="8"
        fontFamily="var(--font-mono)"
      >
        CONCEPTUAL ABSTRACTION
      </text>
    </svg>
  );
}

export function ProjectIllustration({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  switch (slug) {
    case "social-owl-frontend-modernization":
      return <FrontendModernizationIllustration className={className} />;
    case "social-owl-billing":
      return <MultiTenantBillingIllustration className={className} />;
    case "goteam-workforce-planning":
      return <WorkforcePlanningIllustration className={className} />;
    case "social-owl-ai-strategy-generator":
      return <AIStrategyGeneratorIllustration className={className} />;
    case "cism-website-and-cms":
      return <CISMCMSIllustration className={className} />;
    case "aboitiz-corporate-websites":
      return <CorporateWebsitesIllustration className={className} />;
    default:
      return null;
  }
}

export default function CommunityGridCard() {
  return (
    <div className="flex flex-col justify-between rounded-3xl bg-forest-900 p-8 text-white shadow-xl sm:p-10">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-solar uppercase">
          The Neighbourhood Grid
        </p>
        <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl">
          Good energy goes further together.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
          Track what you generate, share what you don&apos;t use, and find clean
          energy close to home.
        </p>

        {/* Kiambu Community Grid Interactive Schematic */}
        <div
          className="relative mt-8 overflow-hidden rounded-2xl border border-white/15 bg-forest-800/70 p-6"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          {/* Radial glow behind lightning node */}
          <div className="pointer-events-none absolute top-1/3 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-solar/20 blur-2xl" />

          <p className="relative text-[11px] font-semibold tracking-[0.14em] text-solar uppercase">
            Kiambu · Community Grid
          </p>

          <svg
            viewBox="0 0 360 210"
            className="relative mt-2 h-auto w-full"
            fill="none"
          >
            {/* Outer & Inner Sun/Power Node */}
            <circle
              cx="180"
              cy="56"
              r="30"
              stroke="#EBB13D"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <circle cx="180" cy="56" r="21" fill="#EBB13D" />
            {/* Lightning Bolt */}
            <path
              d="M182 44L172 58H180L178 68L188 54H180L182 44Z"
              fill="#122B1E"
            />

            {/* Vertical trunk + horizontal dashed grid bus */}
            <line
              x1="180"
              y1="77"
              x2="180"
              y2="136"
              stroke="#EBB13D"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />
            <line
              x1="76"
              y1="108"
              x2="284"
              y2="108"
              stroke="#EBB13D"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />
            <line
              x1="76"
              y1="108"
              x2="76"
              y2="136"
              stroke="#EBB13D"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />
            <line
              x1="284"
              y1="108"
              x2="284"
              y2="136"
              stroke="#EBB13D"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />

            {/* Junction Nodes */}
            <circle cx="76" cy="108" r="3.5" fill="#EBB13D" />
            <circle cx="180" cy="108" r="3.5" fill="#EBB13D" />
            <circle cx="284" cy="108" r="3.5" fill="#EBB13D" />

            {/* Three Connected Houses */}
            {[76, 180, 284].map((cx) => (
              <g key={cx}>
                <path
                  d={`M${cx - 22} 156 L${cx} 138 L${cx + 22} 156 V192 H${cx - 22} Z`}
                  fill="#122B1E"
                  stroke="#EBB13D"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <rect
                  x={cx - 4}
                  y="168"
                  width="8"
                  height="8"
                  fill="#EBB13D"
                />
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-2.5 text-sm text-white/80">
        <span className="h-2 w-2 rounded-full bg-solar" />
        <span>A more connected grid, one home at a time.</span>
      </div>
    </div>
  );
}
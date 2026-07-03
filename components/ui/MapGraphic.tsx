export default function MapGraphic({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-ink-2 ${className}`}>
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-70"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(111,227,224,0.08)" strokeWidth="1" />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(111,227,224,0.35)" />
            <stop offset="100%" stopColor="rgba(111,227,224,0)" />
          </radialGradient>
        </defs>
        <rect width="800" height="600" fill="url(#grid)" />
        <circle cx="400" cy="300" r="220" fill="url(#glow)" />
        {[120, 190, 260].map((r) => (
          <circle
            key={r}
            cx="400"
            cy="300"
            r={r}
            fill="none"
            stroke="rgba(111,227,224,0.18)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        ))}
        <path
          d="M60 480 L220 420 L340 460 L520 360 L680 400"
          fill="none"
          stroke="rgba(203,211,216,0.14)"
          strokeWidth="2"
        />
        <path
          d="M40 160 L200 200 L360 140 L540 220 L760 150"
          fill="none"
          stroke="rgba(203,211,216,0.1)"
          strokeWidth="2"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="relative flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-glow opacity-60" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-soft shadow-[0_0_24px_6px_rgba(111,227,224,0.5)]" />
        </span>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
    </div>
  );
}

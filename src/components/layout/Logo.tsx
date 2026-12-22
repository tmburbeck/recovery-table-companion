interface LogoProps {
  /** Size in px (square). Defaults to 32. */
  size?: number
  /** When true, renders the beam in the gold color (default). */
  showBeam?: boolean
}

/* ==========================================================================
   Lighthouse / beacon mark — editorial, geometric, scales cleanly.
   Uses CSS custom properties so it adapts to Calm and Store Mode.
   ========================================================================== */
export function Logo({ size = 32, showBeam = true }: LogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      role="img"
      aria-label="Recovery Table Companion lighthouse logo"
      className="shrink-0"
    >
      {showBeam && (
        <>
          <path d="M24 15 L4 7 L4 14 Z" fill="var(--on-dark-highlight)" opacity="0.85" />
          <path d="M24 15 L44 7 L44 14 Z" fill="var(--on-dark-highlight)" opacity="0.85" />
        </>
      )}
      <path
        d="M20 42 L22 16 H26 L28 42 Z"
        fill="var(--on-navy)"
        stroke="var(--on-navy)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect x="21.2" y="24" width="5.6" height="3" fill="var(--accent)" />
      <rect x="21.7" y="33" width="4.6" height="3" fill="var(--accent)" />
      <rect x="20.5" y="13" width="7" height="5" fill="var(--on-dark-highlight)" />
      <path d="M19 13 L24 8 L29 13 Z" fill="var(--on-navy)" />
      <rect x="17" y="42" width="14" height="2.5" rx="0.6" fill="var(--on-navy)" />
      <circle cx="24" cy="15.5" r="1.6" fill="var(--on-navy)" />
    </svg>
  )
}

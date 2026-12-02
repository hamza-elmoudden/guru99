/** Global IPTV brand mark: a TV screen with a play button on the brand gradient (colours from the CSS variables). Mirrored, with literal hex values, in app/icon.svg. */
export function BrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="brand-icon-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--icon-primary)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--bg-dark-alt)" }} />
          <stop offset="1" style={{ stopColor: "var(--bg-dark)" }} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#brand-icon-bg)" />
      <rect x="12" y="16" width="40" height="28" rx="5" fill="none" stroke="var(--text-on-dark)" strokeWidth="4" />
      <path d="M28 24.5v11l9-5.5z" fill="var(--bg-secondary)" />
      <path d="M24 50h16" stroke="var(--text-on-dark)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

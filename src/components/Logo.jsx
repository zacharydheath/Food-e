// Food-e fork-and-knife mark. Inherits color from the surrounding text.
// public/favicon.svg is the same drawing on a dark tile; keep them in sync.
export default function Logo({ size = 24, style }) {
  return (
    <svg width={size} height={size} viewBox="6 6 52 52" aria-hidden="true" style={{ display: 'block', ...style }}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 11v11M22.5 11v20M29 11v11" strokeWidth="3.5" />
        <path d="M16 22c0 6 2.8 9 6.5 9s6.5-3 6.5-9" strokeWidth="3.5" />
        <path d="M22.5 31v22" strokeWidth="5.5" />
        <path d="M42.5 36v17" strokeWidth="5.5" />
      </g>
      <path d="M39.5 37V13.5c0-2.2 2-3.2 3.6-2 4.6 3.4 7.4 10.8 6.4 22.5l-.3 3z" fill="currentColor" />
    </svg>
  )
}

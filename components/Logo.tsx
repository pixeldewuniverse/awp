/**
 * Logo sementara berbasis konsep "Four Pillars" — empat pilar vertikal
 * dengan ketinggian naik. Ganti dengan file logo final dari brand guideline.
 */
export function LogoMark({ className = 'h-8 w-8', accent = true }: { className?: string; accent?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="3" y="14" width="5" height="15" rx="1" fill="currentColor" />
      <rect x="10" y="10" width="5" height="19" rx="1" fill="currentColor" />
      <rect x="17" y="6" width="5" height="23" rx="1" fill="currentColor" />
      <rect x="24" y="2" width="5" height="27" rx="1" className={accent ? 'fill-secondary-500' : ''} fill="currentColor" />
    </svg>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${light ? 'text-white' : 'text-primary-700'}`}>
      <LogoMark />
      <span className="font-heading text-xl font-semibold tracking-tight">
        AWP <span className="font-body text-sm font-medium uppercase tracking-eyebrow opacity-70">Group</span>
      </span>
    </span>
  )
}

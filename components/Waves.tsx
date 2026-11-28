/**
 * Elemen visual "garis gelombang" dari Brand Identity (halaman sampul).
 * Murni dekoratif.
 */
export function Waves({ className = '', lines = 28 }: { className?: string; lines?: number }) {
  const paths = Array.from({ length: lines }, (_, i) => {
    const t = i / (lines - 1)
    const y0 = 520 - t * 60
    const amp = 70 + t * 90
    return `M -20 ${y0} C 180 ${y0 - amp} 360 ${y0 + amp * 0.9} 560 ${y0 - amp * 0.2} S 860 ${y0 - amp * 1.1} 1020 ${y0 - 180 - t * 120}`
  })
  return (
    <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="wave-stroke" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="rgb(var(--secondary-500))" stopOpacity="0" />
          <stop offset="0.45" stopColor="rgb(var(--secondary-300))" stopOpacity="0.9" />
          <stop offset="1" stopColor="rgb(var(--secondary-500))" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <path key={i} d={d} stroke="url(#wave-stroke)" strokeWidth="0.8" />
      ))}
    </svg>
  )
}

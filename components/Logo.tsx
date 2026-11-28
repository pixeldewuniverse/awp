/* eslint-disable @next/next/no-img-element -- logo SVG statis, tidak perlu optimasi next/image */

/**
 * Logo resmi AWP Group (diekstrak sebagai vektor dari "Logo AWP All").
 * Varian di /public/brand:
 *  - horizontal-color-dark(.svg | -tagline-dark.svg) → logo berwarna untuk latar gelap
 *    ("AWP" & tagline dibuat off-white agar terbaca)
 *  - horizontal-white(.svg | -tagline.svg) → latar gelap, monokrom
 *  - horizontal-solid-tagline / horizontal-color-tagline → latar terang
 *  - symbol-color / symbol-white → simbol saja
 */
type Variant =
  | 'horizontal-color-dark'
  | 'horizontal-color-tagline-dark'
  | 'horizontal-white'
  | 'horizontal-white-tagline'
  | 'horizontal-solid-tagline'
  | 'horizontal-color-tagline'
  | 'symbol-color'
  | 'symbol-white'

const ratio: Record<Variant, number> = {
  'horizontal-color-dark': 449 / 131,
  'horizontal-color-tagline-dark': 449 / 131,
  'horizontal-white': 440 / 111,
  'horizontal-white-tagline': 440 / 123,
  'horizontal-solid-tagline': 440 / 123,
  'horizontal-color-tagline': 449 / 131,
  'symbol-color': 1,
  'symbol-white': 1,
}

export function Logo({
  variant = 'horizontal-white',
  height = 36,
  className = '',
  decorative = false,
}: {
  variant?: Variant
  height?: number
  className?: string
  decorative?: boolean
}) {
  return (
    <img
      src={`/brand/${variant}.svg`}
      alt={decorative ? '' : 'AWP Group'}
      height={height}
      width={Math.round(height * ratio[variant])}
      className={`w-auto ${className}`}
      style={{ height }}
    />
  )
}

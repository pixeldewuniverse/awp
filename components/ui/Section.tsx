type SectionProps = {
  id?: string
  eyebrow?: string
  title?: string
  intro?: string
  children: React.ReactNode
  className?: string
  tone?: 'canvas' | 'surface' | 'dark'
}

const tones = {
  canvas: 'bg-canvas',
  surface: 'bg-surface',
  dark: 'bg-primary-900 text-white',
}

export function Section({ id, eyebrow, title, intro, children, className = '', tone = 'canvas' }: SectionProps) {
  const dark = tone === 'dark'
  return (
    <section id={id} className={`py-20 sm:py-24 ${tones[tone]} ${className}`}>
      <div className="container-x">
        {(eyebrow || title) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && <p className={`eyebrow ${dark ? 'text-secondary-300' : ''}`}>{eyebrow}</p>}
            {title && (
              <h2
                className={`mt-3 font-heading text-3xl font-semibold leading-tight sm:text-4xl ${dark ? 'text-white' : 'text-primary-900'}`}
              >
                {title}
              </h2>
            )}
            {intro && <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

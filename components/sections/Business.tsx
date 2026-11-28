import { Section } from '@/components/ui/Section'

const lines = [
  {
    title: 'Perdagangan Energi',
    body: 'Perdagangan komoditas energi dan bahan baku bioenergi, termasuk High Acid CPO (HACPO) untuk kebutuhan industri.',
    status: 'Berjalan',
    icon: 'M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5',
  },
  {
    title: 'Energi Hijau',
    body: 'Pengembangan bisnis energi terbarukan, termasuk pembangunan pabrik kelapa sawit (PKS) mini untuk rantai pasok bahan baku.',
    status: 'Dalam pengembangan',
    icon: 'M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l7-7',
  },
  {
    title: 'Logistik',
    body: 'Dukungan distribusi dan pengiriman komoditas agar pasokan sampai tepat waktu dan terdokumentasi.',
    status: 'Sektor pendukung',
    icon: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  },
  {
    title: 'Layanan Energi',
    body: 'Layanan pendukung terkait energi yang memperkuat ekosistem bisnis grup dan mitra.',
    status: 'Sektor pendukung',
    icon: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  },
]

export function Business() {
  return (
    <Section
      id="bisnis"
      tone="dark"
      eyebrow="Lini Bisnis"
      title="Fokus pada energi, didukung sektor yang saling menguatkan."
      intro="Diversifikasi strategis membuat setiap lini bisnis memperkuat yang lain dalam satu ekosistem."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {lines.map((l) => (
          <article
            key={l.title}
            className="group flex flex-col rounded-lg border border-canvas/10 bg-canvas/[0.03] p-6 transition-colors hover:border-secondary-500/50 hover:bg-canvas/[0.06] sm:p-7"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-500/15 text-secondary-300">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={l.icon} />
              </svg>
            </span>
            <h3 className="mt-6 font-heading text-xl font-semibold text-canvas">{l.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-canvas/70">{l.body}</p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-eyebrow text-secondary-300">{l.status}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

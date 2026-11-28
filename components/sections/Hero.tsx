import { ButtonLink } from '@/components/ui/Button'

const highlights = [
  { label: 'Fokus saat ini', value: 'Perdagangan HACPO' },
  { label: 'Dalam pengembangan', value: 'PKS mini' },
  { label: 'Basis operasi', value: 'Indonesia' },
]

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-primary-900 text-white">
      {/* Motif empat pilar sebagai latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/2 lg:block">
        <div className="flex h-full items-end justify-end gap-6 pr-12 opacity-[0.14]">
          {[45, 60, 75, 92].map((h, i) => (
            <div
              key={h}
              className={`w-20 rounded-t ${i === 3 ? 'bg-secondary-500 opacity-100' : 'bg-primary-300'}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_20%_0%,rgb(var(--primary-600))_0%,transparent_60%)]"
      />

      <div className="container-x pb-20 pt-36 sm:pb-28 sm:pt-44">
        <p className="eyebrow text-secondary-300">Perusahaan induk · Sektor kelapa sawit</p>
        <h1 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
          Menghubungkan hasil sawit ke <span className="text-secondary-300">rantai industri</span> yang tepat.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
          AWP Group memperdagangkan High Acid CPO (HACPO) untuk kebutuhan industri, sambil membangun pabrik kelapa sawit
          mini untuk memperkuat rantai pasok dari hulu.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#kontak" variant="secondary" size="lg">
            Ajukan Penawaran
          </ButtonLink>
          <ButtonLink href="#komoditas" variant="light" size="lg">
            Lihat Komoditas
          </ButtonLink>
        </div>

        <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-3">
          {highlights.map((h) => (
            <div key={h.label} className="bg-primary-900/80 px-5 py-4">
              <dt className="text-xs uppercase tracking-eyebrow text-white/50">{h.label}</dt>
              <dd className="mt-1 font-heading text-lg font-semibold">{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

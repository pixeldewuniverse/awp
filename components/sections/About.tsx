import { Section } from '@/components/ui/Section'

const missions = [
  {
    title: 'Membangun bisnis yang kuat',
    body: 'Mengembangkan bisnis yang kompetitif, tangguh, dan adaptif untuk menghasilkan nilai ekonomi berkelanjutan.',
  },
  {
    title: 'Menjalin kemitraan strategis',
    body: 'Membangun kemitraan yang tepercaya dan saling menguntungkan untuk kolaborasi dan keberhasilan jangka panjang.',
  },
  {
    title: 'Mendorong pertumbuhan yang bertanggung jawab',
    body: 'Bertumbuh dengan integritas, keunggulan operasional, serta kepedulian terhadap lingkungan dan sosial.',
  },
  {
    title: 'Memperluas peluang',
    body: 'Mengidentifikasi dan mengembangkan peluang baru melalui diversifikasi, inovasi, dan kolaborasi lintas industri.',
  },
  {
    title: 'Memberikan nilai yang bertahan',
    body: 'Menciptakan nilai ekonomi dan sosial bagi pemangku kepentingan serta kemakmuran bagi generasi mendatang.',
  },
]

export function About() {
  return (
    <>
      <Section id="tentang" tone="surface">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Tentang AWP Group</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight text-primary-900 sm:text-4xl">
              Satu ekosistem bisnis yang terintegrasi dan berkelanjutan.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg lg:col-span-7">
            <p>
              AWP Group adalah perusahaan induk terdiversifikasi yang berfokus membangun dan mengembangkan bisnis di
              berbagai industri — terutama <strong className="font-semibold text-ink">perdagangan energi</strong>,{' '}
              <strong className="font-semibold text-ink">energi hijau</strong>, serta sektor pendukung seperti logistik dan
              layanan terkait energi.
            </p>
            <p>
              Melalui diversifikasi strategis, kemitraan yang kuat, dan praktik bisnis yang bertanggung jawab, kami
              membangun ekosistem bisnis terintegrasi yang menghadirkan nilai ekonomi berkelanjutan dan pertumbuhan jangka
              panjang.
            </p>
            <p>
              Dengan komitmen pada integritas, inovasi, dan keunggulan operasional, kami terus menjajaki peluang baru dan
              membangun nilai yang bertahan bagi mitra, pemangku kepentingan, dan generasi mendatang.
            </p>
          </div>
        </div>
      </Section>

      <section className="relative overflow-hidden bg-canvas py-20 sm:py-24" aria-labelledby="visi-misi">
        <div className="container-x">
          <figure className="mx-auto max-w-4xl text-center">
            <p id="visi-misi" className="eyebrow">
              Visi
            </p>
            <blockquote className="mt-5 font-heading text-2xl font-medium italic leading-snug text-primary-900 sm:text-3xl lg:text-4xl">
              “Menjadi grup bisnis terdiversifikasi yang tepercaya, yang menciptakan kemakmuran berkelanjutan melalui
              pertumbuhan, kemitraan strategis, dan nilai jangka panjang.”
            </blockquote>
          </figure>

          <div className="mt-20">
            <p className="eyebrow text-center">Misi</p>
            <ol className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
              {missions.map((m, i) => (
                <li key={m.title} className="bg-surface p-6">
                  <span className="font-heading text-3xl font-semibold text-secondary-500">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-primary-900">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}

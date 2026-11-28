import { Section } from '@/components/ui/Section'

export function About() {
  return (
    <Section id="tentang" tone="surface">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">Tentang AWP Group</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight text-primary-900 sm:text-4xl">
            Tumbuh dari perdagangan, bergerak ke pengolahan.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7">
          <p>
            AWP Group adalah perusahaan induk yang bergerak di sektor kelapa sawit. Saat ini kami berperan sebagai
            perantara perdagangan <strong className="font-semibold text-ink">High Acid CPO (HACPO)</strong> —
            mempertemukan pemasok dengan pembeli industri seperti produsen biodiesel dan oleokimia.
          </p>
          <p>
            Langkah berikutnya adalah membangun <strong className="font-semibold text-ink">pabrik kelapa sawit (PKS) mini</strong>{' '}
            agar kami dapat mengolah bahan baku sendiri, menjaga kualitas sejak awal, dan menawarkan pasokan yang lebih
            konsisten kepada mitra.
          </p>
          <div className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="border-l-2 border-secondary-500 pl-4">
              <p className="text-sm font-semibold uppercase tracking-eyebrow text-primary-600">Misi</p>
              <p className="mt-1 text-base">Menyalurkan hasil sawit secara transparan, terukur, dan dapat ditelusuri.</p>
            </div>
            <div className="border-l-2 border-primary-500 pl-4">
              <p className="text-sm font-semibold uppercase tracking-eyebrow text-primary-600">Arah</p>
              <p className="mt-1 text-base">Dari perdagangan menuju pengolahan terintegrasi di hulu.</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

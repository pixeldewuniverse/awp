import { Card } from '@/components/ui/Card'
import { Section } from '@/components/ui/Section'

const hacpoSpecs = [
  { k: 'Bahan baku', v: 'Brondolan / TBS lewat matang' },
  { k: 'Parameter utama', v: 'FFA dan M&I (moisture & impurities)' },
  { k: 'Penentuan harga', v: 'Per hasil uji lab FFA & M&I' },
  { k: 'Pasar tujuan', v: 'Domestik — industri' },
]

const uses = ['Bahan baku biodiesel (setelah pre-treatment)', 'Industri oleokimia & fatty acid', 'Bahan bakar boiler / pembangkit']

const upcoming = [
  { name: 'Crude Palm Oil (CPO)', note: 'Dari PKS mini AWP' },
  { name: 'Palm Kernel', note: 'Produk samping pengolahan' },
  { name: 'Cangkang & biomassa', note: 'Untuk kebutuhan energi' },
]

export function Commodities() {
  return (
    <Section
      id="komoditas"
      eyebrow="Komoditas"
      title="Komoditas yang kami tangani hari ini, dan yang sedang kami siapkan."
      intro="Bagian dari lini Perdagangan Energi — bahan baku untuk industri bioenergi dan oleokimia."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <Card padding="lg" className="lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-success/10 px-2 py-1 text-xs font-semibold text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> Tersedia
              </span>
              <h3 className="mt-3 font-heading text-2xl font-semibold text-primary-900">High Acid CPO (HACPO)</h3>
            </div>
            <span className="font-heading text-5xl font-semibold text-secondary-300" aria-hidden="true">
              HA
            </span>
          </div>
          <p className="mt-4 leading-relaxed text-muted">
            Minyak sawit mentah dengan kadar asam lemak bebas (FFA) tinggi. Setiap lot diuji sebelum transaksi, sehingga
            pembeli mendapatkan spesifikasi yang jelas dan harga yang sesuai mutu.
          </p>

          <dl className="mt-6 divide-y divide-border border-y border-border">
            {hacpoSpecs.map((s) => (
              <div key={s.k} className="grid grid-cols-5 gap-4 py-3 text-sm">
                <dt className="col-span-2 text-muted">{s.k}</dt>
                <dd className="col-span-3 font-medium text-ink">{s.v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-sm font-semibold text-ink">Penggunaan umum</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-3">
            {uses.map((u) => (
              <li key={u} className="rounded bg-primary-50 px-3 py-2 text-sm text-primary-700">
                {u}
              </li>
            ))}
          </ul>
        </Card>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="rounded-md border border-dashed border-secondary-500/60 bg-secondary-100/50 p-6">
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-warning/15 px-2 py-1 text-xs font-semibold text-secondary-600">
              <span className="h-1.5 w-1.5 rounded-full bg-warning" /> Segera
            </span>
            <h3 className="mt-3 font-heading text-xl font-semibold text-primary-900">Setelah PKS mini beroperasi</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Portofolio akan berkembang ke produk hasil olahan sendiri.
            </p>
          </div>
          {upcoming.map((u) => (
            <Card key={u.name} padding="sm" className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-ink">{u.name}</p>
                <p className="text-sm text-muted">{u.note}</p>
              </div>
              <span className="text-xs font-medium uppercase tracking-eyebrow text-muted">Roadmap</span>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  )
}

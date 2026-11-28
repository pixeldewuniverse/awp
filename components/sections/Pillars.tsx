import { Section } from '@/components/ui/Section'

const pillars = [
  {
    no: '01',
    title: 'Perdagangan Komoditas',
    body: 'Menghubungkan pemasok HACPO dengan pembeli industri, dengan harga yang dinegosiasikan berdasarkan kualitas aktual.',
  },
  {
    no: '02',
    title: 'Pengolahan',
    body: 'Pembangunan PKS mini untuk mengolah TBS dan brondolan menjadi minyak sawit serta produk sampingannya.',
  },
  {
    no: '03',
    title: 'Kemitraan Pasokan',
    body: 'Membangun hubungan jangka panjang dengan pekebun dan pemasok agar bahan baku terjamin dan berkelanjutan.',
  },
  {
    no: '04',
    title: 'Ketertelusuran & Kepatuhan',
    body: 'Dokumentasi asal-usul dan hasil uji mutu di setiap transaksi, selaras dengan regulasi perdagangan sawit Indonesia.',
  },
]

export function Pillars() {
  return (
    <Section
      id="pilar"
      tone="dark"
      eyebrow="Empat Pilar"
      title="Empat fondasi cara kami bekerja."
      intro="Setiap pilar saling menopang — dari bahan baku hingga pengiriman ke pembeli."
    >
      <div className="grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <article key={p.no} className="group relative flex flex-col bg-primary-900 p-6 transition-colors hover:bg-primary-700 sm:p-8">
            <div className="mb-8 flex h-16 items-end gap-1.5" aria-hidden="true">
              {[0, 1, 2, 3].map((b) => (
                <span
                  key={b}
                  className={`w-2.5 rounded-sm transition-colors ${b === i ? 'bg-secondary-500' : 'bg-white/15 group-hover:bg-white/25'}`}
                  style={{ height: `${40 + b * 20}%` }}
                />
              ))}
            </div>
            <p className="font-heading text-sm text-secondary-300">{p.no}</p>
            <h3 className="mt-2 font-heading text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{p.body}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

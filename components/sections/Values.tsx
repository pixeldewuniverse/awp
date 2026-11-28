import { Logo } from '@/components/Logo'

const values = [
  { letter: 'P', name: 'Partnership', motto: 'Tumbuh bersama, sukses bersama.', body: 'Kemitraan yang dilandasi kepercayaan, kolaborasi, dan saling menghormati adalah fondasi keberhasilan berkelanjutan.' },
  { letter: 'R', name: 'Responsibility', motto: 'Berkomitmen melakukan yang benar.', body: 'Kami bertanggung jawab atas setiap keputusan dan dampaknya — dengan etika bisnis serta kepedulian lingkungan dan sosial.' },
  { letter: 'I', name: 'Integrity', motto: 'Kepercayaan dibangun lewat setiap tindakan.', body: 'Jujur, transparan, dan konsisten dalam menjalankan bisnis serta menepati setiap komitmen.' },
  { letter: 'D', name: 'Development', motto: 'Maju melalui pertumbuhan berkelanjutan.', body: 'Inovasi, adaptabilitas, dan diversifikasi strategis untuk memperkuat kapabilitas dan membuka peluang baru.' },
  { letter: 'E', name: 'Excellence', motto: 'Mengejar keunggulan, menghadirkan nilai.', body: 'Standar tinggi, profesionalisme, dan perbaikan berkelanjutan untuk solusi yang andal dan bermakna.' },
]

export function Values() {
  return (
    <section id="nilai" className="relative overflow-hidden bg-secondary-100 py-20 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 opacity-[0.07]">
        <Logo variant="symbol-white" height={420} decorative className="invert" />
      </div>
      <div className="container-x relative">
        <div className="max-w-2xl">
          <p className="eyebrow">Nilai Perusahaan</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight text-primary-900 sm:text-4xl">
            Grow with <span className="italic text-secondary-600">P.R.I.D.E.</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Nilai-nilai ini menjadi fondasi cara kami berbisnis, membangun hubungan, dan menciptakan dampak yang bertahan.
          </p>
        </div>

        <dl className="mt-12 grid gap-4 md:grid-cols-5">
          {values.map((v) => (
            <div key={v.letter} className="flex flex-col rounded-lg border border-sand bg-surface p-6">
              <dt>
                <span className="block font-heading text-5xl font-semibold leading-none text-primary-900">{v.letter}</span>
                <span className="mt-3 block text-xs font-semibold uppercase tracking-eyebrow text-secondary-600">{v.name}</span>
              </dt>
              <dd className="mt-4">
                <p className="font-heading text-base font-medium italic leading-snug text-primary-900">{v.motto}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

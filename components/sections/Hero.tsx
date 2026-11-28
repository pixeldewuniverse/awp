import { Logo } from '@/components/Logo'
import { Waves } from '@/components/Waves'
import { ButtonLink } from '@/components/ui/Button'

const focus = ['Perdagangan Energi', 'Energi Hijau', 'Logistik & Layanan Energi']

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-primary-900 text-canvas">
      <Waves className="absolute -bottom-10 left-0 -z-10 h-[70%] w-full opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_80%_20%,rgb(var(--primary-700))_0%,transparent_55%)]"
      />

      <div className="container-x grid items-center gap-12 pb-24 pt-36 sm:pb-32 sm:pt-44 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-secondary-300">Diversified Holding Company</p>
          <h1 className="mt-5 font-heading text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Building Value.
            <br />
            <span className="italic text-secondary-300">Shaping Tomorrow.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-canvas/75 sm:text-lg">
            AWP Group membangun dan mengembangkan bisnis lintas industri, dengan fokus utama pada perdagangan energi,
            energi hijau, serta sektor pendukung seperti logistik dan layanan energi.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#kontak" variant="secondary" size="lg">
              Jalin Kemitraan
            </ButtonLink>
            <ButtonLink href="#bisnis" variant="light" size="lg">
              Lini Bisnis
            </ButtonLink>
          </div>
          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-canvas/15 pt-6 text-sm text-canvas/70">
            {focus.map((f) => (
              <li key={f} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary-500" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden justify-center lg:col-span-5 lg:flex" aria-hidden="true">
          <div className="absolute inset-8 rounded-full bg-secondary-500/10 blur-3xl" />
          <div className="relative flex aspect-square w-full max-w-sm items-center justify-center rounded-full border border-canvas/10 bg-canvas/[0.04] p-14">
            <Logo variant="symbol-color" height={260} decorative className="drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}

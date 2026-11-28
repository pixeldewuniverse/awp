import Link from 'next/link'
import { Logo } from '@/components/Logo'
import { site } from '@/lib/site'

export function Footer() {
  return (
    <footer className="bg-primary-900 text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo variant="horizontal-color-tagline-dark" height={64} />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">Perusahaan induk terdiversifikasi di bidang perdagangan energi, energi hijau, logistik, dan layanan energi.</p>
        </div>
        <nav aria-label="Tautan footer">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-white/50">Navigasi</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-white/50">Kontak</p>
          <p className="mt-4">
            <a href={`mailto:${site.contact.email}`} className="hover:text-white">
              {site.contact.email}
            </a>
          </p>
          <p className="mt-1">
            <a href={`https://wa.me/${site.contact.whatsapp}`} className="hover:text-white">
              {site.contact.phone}
            </a>
          </p>
          <address className="mt-3 max-w-xs not-italic leading-relaxed">{site.contact.address}</address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} AWP Group. Hak cipta dilindungi.</p>
          <p>Indonesia</p>
        </div>
      </div>
    </footer>
  )
}

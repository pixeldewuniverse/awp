import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/playfair-display'
import '@fontsource-variable/montserrat'
import './globals.css'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: '/' },
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: 'id_ID',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#112E29',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-secondary-500 focus:px-4 focus:py-2 focus:text-primary-900"
        >
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  )
}

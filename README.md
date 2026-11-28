# AWP Group — Website Company Profile

Situs company profile AWP Group (perdagangan HACPO & pengembangan PKS mini).

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · tanpa component library.

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi
```

Deploy: hubungkan repo ini ke Vercel (framework preset Next.js, tanpa konfigurasi tambahan).

## Struktur

```
app/                 layout, halaman, globals.css (CSS variable brand)
components/ui/       Button, Card, Input/Textarea/Select, Section
components/sections/ Navbar, Hero, About, Pillars, Commodities, Process, Contact, Footer
components/Logo.tsx  logo sementara (konsep "Four Pillars")
lib/site.ts          konten & kontak terpusat
```

## Sebelum go-live

- [ ] Isi kontak resmi di `lib/site.ts` (email, telepon, WhatsApp, alamat) — saat ini placeholder.
- [ ] Ganti palet di `app/globals.css` (`:root`) bila brand guideline final berbeda.
- [ ] Ganti `components/Logo.tsx` & `app/icon.svg` dengan logo final.
- [ ] Tambahkan foto hasil sesi foto/video company profile.
- [ ] (Opsional) Sambungkan formulir kontak ke API route / Supabase.

## Design tokens

Warna dipakai lewat token Tailwind (`primary-*`, `secondary-*`, `ink`, `muted`, `canvas`, `surface`,
`border`, `success`, `warning`, `danger`) yang membaca CSS variable — jangan hardcode hex di komponen.
Font: `font-heading` (Fraunces) dan `font-body` (Plus Jakarta Sans), di-self-host lewat `@fontsource`.

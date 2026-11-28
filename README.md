# AWP Group — Website Company Profile

Situs company profile AWP Group — *Building Value, Shaping Tomorrow*. Desain mengikuti **Brand Identity AWP Group** (Mastiva Studio).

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
components/sections/ Navbar, Hero, About (+Visi/Misi), Business, Commodities, Values (P.R.I.D.E.), Process, Contact, Footer
components/Logo.tsx  logo resmi (SVG di public/brand/)
components/Waves.tsx elemen visual garis gelombang
lib/site.ts          konten & kontak terpusat
```

## Sebelum go-live

- [ ] Isi kontak resmi di `lib/site.ts` (email, telepon, WhatsApp, alamat) — saat ini placeholder.
- [ ] Opsional: ganti SVG di `public/brand/` dengan file master dari desainer (saat ini diekstrak dari PDF "Logo AWP All").
- [ ] Tambahkan foto hasil sesi foto/video company profile.
- [ ] (Opsional) Sambungkan formulir kontak ke API route / Supabase.

## Design tokens

Warna dipakai lewat token Tailwind (`primary-*`, `secondary-*`, `ink`, `muted`, `canvas`, `surface`,
`border`, `success`, `warning`, `danger`) yang membaca CSS variable — jangan hardcode hex di komponen.
Palet: Deep Forest Green `#112E29`, Sage Green `#618071`, Teak Brown `#AF8C62`, Beige Taupe `#D7C9BC`, Off-White `#F3EFE6`.
Font: `font-heading` (Playfair Display) dan `font-body` (Montserrat), di-self-host lewat `@fontsource`.

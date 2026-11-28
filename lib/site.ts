/**
 * Konten & kontak terpusat. Nilai bertanda TODO wajib diisi data resmi AWP
 * sebelum go-live.
 */
export const site = {
  name: 'AWP Group',
  tagline: 'Perdagangan & pengolahan hasil sawit',
  description:
    'AWP Group adalah perusahaan induk di sektor kelapa sawit: perdagangan High Acid CPO (HACPO) dan pengembangan pabrik kelapa sawit (PKS) mini.',
  contact: {
    email: 'kontak@awpgroup.example', // TODO: ganti dengan email resmi
    phone: '+62 800 0000 0000', // TODO: ganti dengan nomor resmi
    whatsapp: '6280000000000', // TODO: format internasional tanpa "+"
    address: 'Indonesia', // TODO: alamat kantor lengkap
  },
  nav: [
    { label: 'Tentang', href: '#tentang' },
    { label: 'Empat Pilar', href: '#pilar' },
    { label: 'Komoditas', href: '#komoditas' },
    { label: 'Proses', href: '#proses' },
    { label: 'Kontak', href: '#kontak' },
  ],
} as const

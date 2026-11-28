/**
 * Konten & kontak terpusat. Nilai bertanda TODO wajib diisi data resmi AWP
 * sebelum go-live. Teks profil mengikuti Brand Identity AWP Group.
 */
export const site = {
  name: 'AWP Group',
  url: 'https://awpersada.com',
  tagline: 'Building Value, Shaping Tomorrow',
  description:
    'AWP Group adalah perusahaan induk terdiversifikasi yang membangun dan mengembangkan bisnis lintas industri, dengan fokus pada perdagangan energi, energi hijau, logistik, dan layanan energi.',
  contact: {
    email: 'kontak@awpgroup.example', // TODO: ganti dengan email resmi
    phone: '+62 800 0000 0000', // TODO: ganti dengan nomor resmi
    whatsapp: '6280000000000', // TODO: format internasional tanpa "+"
    address: 'Indonesia', // TODO: alamat kantor lengkap
  },
  nav: [
    { label: 'Tentang', href: '#tentang' },
    { label: 'Bisnis', href: '#bisnis' },
    { label: 'Komoditas', href: '#komoditas' },
    { label: 'Nilai', href: '#nilai' },
    { label: 'Kontak', href: '#kontak' },
  ],
} as const

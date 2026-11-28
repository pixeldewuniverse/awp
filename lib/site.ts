/**
 * Konten & kontak terpusat. Teks profil mengikuti Brand Identity AWP Group.
 */
export const site = {
  name: 'AWP Group',
  url: 'https://awpersada.com',
  tagline: 'Building Value, Shaping Tomorrow',
  description:
    'AWP Group adalah perusahaan induk terdiversifikasi yang membangun dan mengembangkan bisnis lintas industri, dengan fokus pada perdagangan energi, energi hijau, logistik, dan layanan energi.',
  contact: {
    email: 'info@awpersada.com',
    phone: '+62 811 143 550',
    whatsapp: '62811143550', // format internasional tanpa "+" untuk wa.me
    address:
      'MyRepublic Plaza, Jl. BSD Green Office Park (GOP 6), Sampora, Kec. Cisauk, Kabupaten Tangerang, Banten 15345',
  },
  nav: [
    { label: 'Tentang', href: '#tentang' },
    { label: 'Bisnis', href: '#bisnis' },
    { label: 'Komoditas', href: '#komoditas' },
    { label: 'Nilai', href: '#nilai' },
    { label: 'Kontak', href: '#kontak' },
  ],
} as const

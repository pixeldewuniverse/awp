import type { Config } from 'tailwindcss'

/**
 * AWP Group design tokens.
 * Brand guideline belum final — semua warna dibaca dari CSS variable di
 * app/globals.css, jadi cukup ganti nilai di sana kalau palet resmi sudah ada.
 */
const withVar = (name: string) => `rgb(var(${name}) / <alpha-value>)`

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary: hijau sawit tua
        primary: {
          50: withVar('--primary-50'),
          100: withVar('--primary-100'),
          300: withVar('--primary-300'),
          500: withVar('--primary-500'),
          600: withVar('--primary-600'),
          700: withVar('--primary-700'),
          900: withVar('--primary-900'),
        },
        // Secondary / accent: amber minyak sawit mentah
        secondary: {
          100: withVar('--secondary-100'),
          300: withVar('--secondary-300'),
          500: withVar('--secondary-500'),
          600: withVar('--secondary-600'),
        },
        ink: withVar('--ink'),
        muted: withVar('--muted'),
        surface: withVar('--surface'),
        canvas: withVar('--canvas'),
        border: withVar('--border'),
        success: withVar('--success'),
        warning: withVar('--warning'),
        danger: withVar('--danger'),
      },
      fontFamily: {
        heading: ['"Fraunces Variable"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Korporat & industrial: sudut tegas
        DEFAULT: '3px',
        md: '4px',
        lg: '6px',
        xl: '10px',
      },
      maxWidth: {
        content: '80rem',
      },
      letterSpacing: {
        eyebrow: '0.18em',
      },
    },
  },
  plugins: [],
}

export default config

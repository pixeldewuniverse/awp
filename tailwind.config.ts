import type { Config } from 'tailwindcss'

/**
 * AWP Group design tokens — mengikuti Brand Identity AWP Group.
 * Nilai warna ada di CSS variable app/globals.css.
 */
const withVar = (name: string) => `rgb(var(${name}) / <alpha-value>)`

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary: Deep Forest Green (900) & Sage Green (500)
        primary: {
          50: withVar('--primary-50'),
          100: withVar('--primary-100'),
          300: withVar('--primary-300'),
          500: withVar('--primary-500'),
          600: withVar('--primary-600'),
          700: withVar('--primary-700'),
          900: withVar('--primary-900'),
        },
        // Secondary: Teak Brown
        secondary: {
          100: withVar('--secondary-100'),
          300: withVar('--secondary-300'),
          500: withVar('--secondary-500'),
          600: withVar('--secondary-600'),
        },
        sand: withVar('--sand'),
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
        heading: ['"Playfair Display Variable"', 'Georgia', 'serif'],
        body: ['"Montserrat Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Elegan & profesional: sedikit membulat
        DEFAULT: '4px',
        md: '8px',
        lg: '12px',
        xl: '20px',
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

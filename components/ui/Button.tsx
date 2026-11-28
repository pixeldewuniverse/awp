import Link from 'next/link'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-colors ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500 focus-visible:ring-offset-2 ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-primary-900 text-canvas hover:bg-primary-700 active:bg-primary-600',
  secondary: 'bg-secondary-500 text-primary-900 hover:bg-secondary-300',
  outline: 'border border-primary-500 text-primary-600 hover:bg-primary-50',
  ghost: 'text-primary-600 hover:bg-primary-50',
  light: 'border border-white/30 text-white hover:bg-white/10',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-base',
}

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: React.ReactNode }

export function buttonClass({ variant = 'primary', size = 'md', className = '' }: Omit<CommonProps, 'children'>) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`
}

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClass({ variant, size, className })} {...props}>
      {children}
    </button>
  )
}

export function ButtonLink({ variant, size, className, children, href }: CommonProps & { href: string }) {
  return (
    <Link href={href} className={buttonClass({ variant, size, className })}>
      {children}
    </Link>
  )
}

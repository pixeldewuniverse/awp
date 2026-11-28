type CardProps = {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
}

const paddings = { sm: 'p-4', md: 'p-6', lg: 'p-8' }

export function Card({ children, className = '', padding = 'md' }: CardProps) {
  return (
    <div className={`rounded-md border border-border bg-surface ${paddings[padding]} ${className}`}>{children}</div>
  )
}

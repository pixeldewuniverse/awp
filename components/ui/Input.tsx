type FieldProps = { label: string; error?: string; className?: string; id: string }

const fieldBase =
  'w-full rounded border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted/70 ' +
  'focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500'

export function Input({ label, error, className = '', id, ...props }: FieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input id={id} className={`${fieldBase} ${error ? 'border-danger' : 'border-border'} ${className}`} {...props} />
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  )
}

export function Textarea({
  label,
  error,
  className = '',
  id,
  ...props
}: FieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <textarea id={id} className={`${fieldBase} ${error ? 'border-danger' : 'border-border'} ${className}`} {...props} />
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  )
}

export function Select({
  label,
  className = '',
  id,
  children,
  ...props
}: FieldProps & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <select id={id} className={`${fieldBase} border-border ${className}`} {...props}>
        {children}
      </select>
    </div>
  )
}

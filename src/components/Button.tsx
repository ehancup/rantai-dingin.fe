import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'outline' | 'light'
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; full?: boolean }

const styles: Record<Variant, string> = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800 shadow-sm shadow-brand-900/20',
  outline: 'border border-line bg-white text-ink hover:bg-brand-50',
  light: 'bg-white/90 text-ink hover:bg-white',
}

export default function Button({ variant = 'primary', full, className = '', ...rest }: Props) {
  return (
    <button
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-[15px] font-semibold transition active:scale-[.98] disabled:opacity-50 ${styles[variant]} ${full ? 'w-full' : ''} ${className}`}
    />
  )
}
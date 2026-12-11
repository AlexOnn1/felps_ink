type P = { className?: string }

export function ArrowRight({ className = 'size-4' }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="square" />
    </svg>
  )
}

export function Plus({ className = 'size-4' }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
      <path d="M8 2.5v11M2.5 8h11" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowUpRight({ className = 'size-3.5' }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowLeft({ className = 'size-4' }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
      <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" strokeLinecap="square" />
    </svg>
  )
}

export function Close({ className = 'size-4' }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" strokeLinecap="square" />
    </svg>
  )
}

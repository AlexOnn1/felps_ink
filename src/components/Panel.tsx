import type { Work } from '../data/works'
import { styleLabel } from '../data/works'
import { useReveal } from './useReveal'

export function workCaption(work: Work, index?: number) {
  const parts = [
    index !== undefined ? String(index + 1).padStart(2, '0') : null,
    work.style ? styleLabel[work.style] : 'Estilo a confirmar',
    work.bodyPart || null,
    work.healed === undefined ? null : work.healed ? 'Healed' : 'Fresh',
  ].filter(Boolean)
  return parts.join(' · ').replace(/^(\d\d) · /, '$1 // ')
}

type Props = {
  work: Work
  index?: number
  className?: string
  sizes?: string
  priority?: boolean
  onOpen?: () => void
}

export function Panel({ work, index, className = '', sizes, priority, onOpen }: Props) {
  const { ref, hidden } = useReveal<HTMLDivElement>()
  const label = work.title || `Tatuagem publicada em ${formatDate(work.date)}`

  const body = work.src ? (
    <img
      src={work.src}
      alt={label}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className="size-full object-cover"
    />
  ) : (
    <div className="grid size-full place-items-center bg-surface">
      <span className="caption text-center">
        Foto pendente
        <br />
        <span className="text-paper/40">4:5</span>
      </span>
    </div>
  )

  return (
    <div
      ref={ref}
      data-hidden={hidden}
      className={`wipe panel group ${className}`}
      style={{ viewTransitionName: onOpen ? `work-${work.id}` : undefined }}
    >
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          className="block size-full cursor-zoom-in"
          aria-label={`Ampliar: ${label}`}
        >
          {body}
        </button>
      ) : (
        body
      )}
    </div>
  )
}

export function formatDate(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

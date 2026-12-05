import type React from 'react'
import type { Work } from '../data/works'
import { imgSrc, imgSrcSet, styleLabel } from '../data/works'
import { useReveal } from './useReveal'
import { cornerVars, type Corners } from './Manga'

export function workCaption(work: Work, index?: number) {
  const parts = [
    work.title,
    work.styles.includes('blackgrey') ? styleLabel.blackgrey : work.styles.includes('fineline') ? styleLabel.fineline : styleLabel[work.styles[0]],
    work.bodyPart || null,
  ].filter(Boolean)
  const num = index !== undefined ? String(index + 1).padStart(2, '0') + ' // ' : ''
  return num + parts.join(' · ')
}

type Props = {
  work: Work
  className?: string
  sizes?: string
  priority?: boolean
  onOpen?: () => void
  /** Nome da view transition; some quando o lightbox deste trabalho está aberto. */
  transitionName?: string
  /** Recortes dos cantos (calhas inclinadas). */
  corners?: Corners
  style?: React.CSSProperties
}

export function Panel({ work, className = '', sizes = '50vw', priority, onOpen, transitionName, corners, style }: Props) {
  const { ref, hidden } = useReveal<HTMLDivElement>()
  const cover = work.slides[0]
  const label = `Tatuagem de ${work.title} (${work.series})`

  const body = (
    <img
      src={imgSrc(cover)}
      srcSet={imgSrcSet(cover)}
      sizes={sizes}
      alt={label}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className="size-full object-cover transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-[1.02]"
    />
  )

  return (
    <div ref={ref} data-hidden={hidden} className={`wipe relative ${className}`} style={style}>
      <div className="ink group" style={{ ...cornerVars(corners), viewTransitionName: transitionName }}>
        <div className="ink-fill">
          {onOpen ? (
            <button type="button" onClick={onOpen} className="block size-full cursor-zoom-in" aria-label={`Ampliar: ${label}`}>
              {body}
            </button>
          ) : (
            body
          )}
        </div>
      </div>
    </div>
  )
}

export function formatDate(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
}

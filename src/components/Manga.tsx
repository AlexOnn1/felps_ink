import type { CSSProperties, ReactNode } from 'react'

/**
 * Peças da linguagem de mangá: lombada de capítulo, número de página,
 * linhas de impacto e balão de fala. Tudo em CSS/SVG estático.
 */

/** Cantos recortados de um quadro: [x, y] de cada canto, em px, a partir da borda da célula. */
export type Corners = {
  tl?: [number, number]
  tr?: [number, number]
  br?: [number, number]
  bl?: [number, number]
}

export function cornerVars(c: Corners = {}): CSSProperties {
  const [tlx, tly] = c.tl ?? [0, 0]
  const [trx, try_] = c.tr ?? [0, 0]
  const [brx, bry] = c.br ?? [0, 0]
  const [blx, bly] = c.bl ?? [0, 0]
  return {
    '--tlx': `${tlx}px`, '--tly': `${tly}px`,
    '--trx': `${trx}px`, '--try': `${try_}px`,
    '--brx': `${brx}px`, '--bry': `${bry}px`,
    '--blx': `${blx}px`, '--bly': `${bly}px`,
  } as CSSProperties
}

/** Lombada vertical com o número e o nome do capítulo. */
const kanji = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

export function Spine({ n }: { n: number }) {
  return (
    <p aria-hidden data-reveal="spine" className="spine caption">
      <span className="spine-kanji">{['第', kanji[n] ?? String(n), '話'].map((c, i) => <span key={i}>{c}</span>)}</span>
      <span className="spine-latin">Cap. {String(n).padStart(2, '0')}</span>
    </p>
  )
}

/**
 * Onomatopeia de mangá (SFX) em katakana, só traço, decorativa.
 * Cada caractere entra separado, como carimbo.
 */
export function Sfx({ text, className = '', reveal = true }: { text: string; className?: string; reveal?: boolean }) {
  return (
    <span aria-hidden data-reveal={reveal ? 'sfx' : undefined} className={`sfx ${className}`}>
      {[...text].map((c, i) => (
        <span key={i} style={{ '--k': i } as CSSProperties}>{c}</span>
      ))}
    </span>
  )
}

/** Número de página no canto externo, como num tankōbon. */
export function Folio({ n, side = 'right' }: { n: number; side?: 'left' | 'right' }) {
  return (
    <span aria-hidden className={`folio caption shrink-0 ${side === 'left' ? 'order-first' : 'order-last'}`}>
      {String(n).padStart(3, '0')}
    </span>
  )
}

/** Linhas de impacto (concentração) saindo de um ponto. Determinístico para não mudar a cada render. */
export function SpeedLines({ cx = 30, cy = 55, count = 90, className = '' }: { cx?: number; cy?: number; count?: number; className?: string }) {
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const lines = Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + rnd() * 0.05
    const inner = 22 + rnd() * 18
    const w = 0.15 + rnd() * 0.55
    const x1 = cx + Math.cos(a) * inner
    const y1 = cy + Math.sin(a) * inner
    const x2 = cx + Math.cos(a) * 160
    const y2 = cy + Math.sin(a) * 160
    const nx = Math.cos(a + Math.PI / 2) * w
    const ny = Math.sin(a + Math.PI / 2) * w
    return `M${x1.toFixed(2)} ${y1.toFixed(2)}L${(x2 + nx).toFixed(2)} ${(y2 + ny).toFixed(2)}L${(x2 - nx).toFixed(2)} ${(y2 - ny).toFixed(2)}Z`
  })
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 size-full ${className}`}>
      <path d={lines.join('')} fill="currentColor" />
    </svg>
  )
}

/** Balão de fala com rabicho. `tail` define de onde sai o rabicho. */
export function Balloon({ children, tail = 'bottom-left', shape = 'oval', className = '', as: Tag = 'div' }: {
  children: ReactNode
  tail?: 'bottom-left' | 'bottom-right' | 'top-left' | 'left'
  shape?: 'oval' | 'box'
  className?: string
  as?: 'div' | 'blockquote' | 'pre'
}) {
  return (
    <Tag className={`balloon balloon-${shape} tail-${tail} ${className}`}>
      {children}
    </Tag>
  )
}

import type React from 'react'
import type { Work } from '../data/works'
import { Panel } from './Panel'
import { S, type Layout } from './layouts'

/** Uma página de mangá: quadros com calhas inclinadas segundo o layout. */
export function PageGrid({ layout, works, sizes, priority, onOpen, transitionFor, className = '' }: {
  layout: Layout
  works: Work[]
  sizes: string
  priority?: boolean
  onOpen?: (w: Work) => void
  transitionFor?: (w: Work) => string | undefined
  className?: string
}) {
  return (
    <div
      className={`page-grid ${className}`}
      style={{ gridTemplateAreas: layout.grid, gridTemplateColumns: layout.cols, gridTemplateRows: layout.rows }}
    >
      {works.map((w, i) => {
        const slot = layout.slots[i]
        return (
          <Panel
            key={w.id}
            work={w}
            corners={slot.corners}
            style={{ gridArea: slot.area, marginTop: slot.mt ? -S : 0, marginLeft: slot.ml ? -S : 0, '--rv-d': `${[0, 110, 190][i] ?? 0}ms` } as React.CSSProperties}
            sizes={sizes}
            priority={priority}
            onOpen={onOpen ? () => onOpen(w) : undefined}
            transitionName={transitionFor?.(w)}
          />
        )
      })}
    </div>
  )
}

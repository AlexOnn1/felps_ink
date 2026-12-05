import type { Corners } from './Manga'

// Diagramação de página de mangá: calha G, inclinação S (px).
export const G = 8
export const S = 20
export type Slot = { area: string; corners: Corners; mt?: boolean; ml?: boolean }
export type Layout = { grid: string; cols: string; rows: string; slots: Slot[] }

export const layouts: Record<string, Layout> = {
  // Quadro largo em cima, dois embaixo.
  top: {
    grid: '"a a" "b c"', cols: '1fr 1fr', rows: '3fr 2fr',
    slots: [
      { area: 'a', corners: { bl: [0, S] } },
      { area: 'b', mt: true, corners: { tl: [0, G], tr: [G / 2, S / 2 + G], br: [G / 2 + S, 0] } },
      { area: 'c', mt: true, ml: true, corners: { tl: [G / 2 + S, S / 2 + G], tr: [0, S + G], bl: [G / 2, 0] } },
    ],
  },
  // Quadro alto à esquerda, dois empilhados à direita.
  left: {
    grid: '"a b" "a c"', cols: '3fr 2fr', rows: '1fr 1fr',
    slots: [
      { area: 'a', corners: { tr: [G / 2, 0], br: [G / 2 + S, 0] } },
      { area: 'b', ml: true, corners: { tl: [S + G / 2, 0], bl: [S / 2 + G / 2, G / 2], br: [0, G / 2 + S] } },
      { area: 'c', mt: true, ml: true, corners: { tl: [S / 2 + G / 2, G / 2 + S], tr: [0, G / 2], bl: [G / 2, 0] } },
    ],
  },
  // Dois empilhados à esquerda, quadro alto à direita.
  right: {
    grid: '"b a" "c a"', cols: '2fr 3fr', rows: '1fr 1fr',
    slots: [
      { area: 'a', ml: true, corners: { tl: [G / 2 + S, 0], bl: [G / 2, 0] } },
      { area: 'b', corners: { tr: [G / 2, 0], br: [G / 2 + S / 2, 0], bl: [0, G / 2 + S] } },
      { area: 'c', mt: true, corners: { tl: [0, G / 2], tr: [G / 2 + S / 2, G / 2 + S], br: [G / 2 + S, 0] } },
    ],
  },
  two: {
    grid: '"a b"', cols: '1fr 1fr', rows: '1fr',
    slots: [
      { area: 'a', corners: { tr: [G / 2, 0], br: [G / 2 + S, 0] } },
      { area: 'b', ml: true, corners: { tl: [G / 2 + S, 0], bl: [G / 2, 0] } },
    ],
  },
  one: { grid: '"a"', cols: '1fr', rows: '1fr', slots: [{ area: 'a', corners: {} }] },
}

import { useEffect, useMemo, useRef, useState } from 'react'
import type React from 'react'
import { site } from '../data/site'
import { flushSync } from 'react-dom'
import { works, styleLabel, imgSrc, imgSrcSet, type Work } from '../data/works'
import { formatDate } from './Panel'
import { PageGrid } from './PageGrid'
import { Folio, Spine } from './Manga'
import { layouts, type Layout } from './layouts'
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from './Icons'

/** Páginas visíveis antes do "ver mais": 4 páginas = 12 trabalhos. */
const INITIAL_PAGES = 4

type Filter = 'todos' | 'anime' | 'blackgrey' | 'fineline' | 'healed'

const filters: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'anime', label: 'Anime' },
  { id: 'blackgrey', label: 'Black & Grey' },
  { id: 'fineline', label: 'Fineline' },
  { id: 'healed', label: 'Cicatrizadas' },
]

/**
 * Ordem da galeria: alterna obras e séries e deixa para depois do "Ver mais" as peças
 * que já aparecem na capa, no reconhecimento, e nos depoimentos, para a página
 * não repetir a mesma tatuagem logo em seguida.
 */
const order = [
  'DP9WYlhEYI5', // Levi
  'DfkNNCjvVHE', // Itachi
  'DVV84i1FkhV', // Gastly, Haunter e Gengar
  'DDiNOz8Pghf', // Minato
  'DV_ORfMli1S', // Gohan Beast
  'DLS54WtJUrb', // Chopper
  'DZ1DQLRFruO', // Hatake Kakashi
  'DG8rGfHJCJB', // Mirai Trunks
  'DTNtYozkU7F', // Braum
  'DgdUnZOm6kt', // Kakashi, Jiraiya e Gojo
  'DGl5zuzpAoM', // Meowth
  'DF-1B3FJz1W', // Marca da Maldição
  'DYuZKgBlFpg', // Gengar Nº094
  // Já vistas em outras seções:
  'DYPjU1CuACB', 'DKpOvKXRBiX', 'DbEIvFkFtMT', 'DUQunUBkRzF', 'DOMBW1OEbnW', 'DVRzBddEUTr', 'DVdn472lq7D',
]
const rank = (w: Work) => { const i = order.indexOf(w.id); return i < 0 ? order.length : i }
const ordered = [...works].sort((a, b) => rank(a) - rank(b))

function matches(w: Work, f: Filter) {
  if (f === 'todos') return true
  if (f === 'healed') return w.healed === true
  return w.styles.includes(f)
}

const cycle = ['top', 'left', 'right'] as const

function paginate(list: Work[]) {
  const pages: { layout: Layout; works: Work[] }[] = []
  for (let i = 0, p = 0; i < list.length; i += 3, p++) {
    const chunk = list.slice(i, i + 3)
    const key = chunk.length === 3 ? cycle[p % 3] : chunk.length === 2 ? 'two' : 'one'
    pages.push({ layout: layouts[key], works: chunk })
  }
  return pages
}

function withTransition(update: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (doc.startViewTransition && !reduce) doc.startViewTransition(() => flushSync(update))
  else update()
}

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('todos')
  const [open, setOpen] = useState<Work | null>(null)
  const [expanded, setExpanded] = useState(false)
  const listRef = useRef<HTMLOListElement>(null)
  const list = useMemo(() => ordered.filter((w) => matches(w, filter)), [filter])
  const pages = useMemo(() => paginate(list), [list])
  const visible = expanded ? pages : pages.slice(0, INITIAL_PAGES)
  const hiddenCount = pages.slice(INITIAL_PAGES).reduce((n, p) => n + p.works.length, 0)
  // Filtro sem nenhum trabalho não aparece: evita um beco sem saída.
  const available = filters.map((f) => ({ ...f, count: works.filter((w) => matches(w, f.id)).length })).filter((f) => f.count > 0)

  const showMore = () => {
    setExpanded(true)
    // Leva o foco para o primeiro trabalho novo, para teclado e leitor de tela.
    requestAnimationFrame(() => {
      const first = listRef.current?.children[INITIAL_PAGES]?.querySelector('button')
      first?.focus({ preventScroll: true })
    })
  }

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <Spine n={1} />
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="galeria-title" className="text-section">Galeria</h2>
          <p className="caption mt-2" aria-live="polite">{String(list.length).padStart(2, '0')} / {String(works.length).padStart(2, '0')} trabalhos</p>
        </div>
        <div role="group" aria-label="Filtrar por estilo" data-reveal="rise" style={{ '--rv-d': '120ms' } as React.CSSProperties} className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {available.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => withTransition(() => { setFilter(f.id); setExpanded(false) })}
              className="label inline-flex min-h-11 shrink-0 items-center border border-line px-3.5 text-muted transition-colors hover:text-paper aria-pressed:border-paper aria-pressed:text-paper"
            >
              {filter === f.id && <span aria-hidden className="mr-1.5 inline-block h-px w-2.5 bg-crimson align-middle" />}
              {f.label}
              <span className="caption ml-2 text-[0.625rem]">{f.count}</span>
            </button>
          ))}
        </div>
      </div>

      <ol ref={listRef} className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 md:gap-y-16">
        {visible.map((page, p) => (
          <li key={page.works.map((w) => w.id).join()} data-reveal="page" data-side={p % 2 ? 'right' : 'left'} className="page" aria-label={`Página ${p + 1}`}>
            <PageGrid
              layout={page.layout}
              works={page.works}
              sizes="(min-width:768px) 30vw, 70vw"
              onOpen={(w) => withTransition(() => setOpen(w))}
              transitionFor={(w) => (open?.id === w.id ? undefined : `work-${w.id}`)}
            />
            <div data-reveal="rise" style={{ '--rv-d': '220ms' } as React.CSSProperties} className="flex items-start gap-4">
              <ul className="grid flex-1 grid-cols-3 gap-3">
                {page.works.map((w) => (
                  <li key={w.id} className="min-w-0">
                    <p className="text-sm leading-snug font-semibold tracking-[-0.015em]">{w.title}</p>
                    <p className="mt-0.5 text-sm leading-snug text-muted">{[w.series, w.bodyPart].filter(Boolean).join(' · ')}</p>
                  </li>
                ))}
              </ul>
              <Folio n={p + 1} side={p % 2 ? 'right' : 'left'} />
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        {!expanded && hiddenCount > 0 ? (
          <button type="button" onClick={showMore} className="btn btn-ghost w-full sm:w-auto">
            Ver mais {hiddenCount} trabalhos
          </button>
        ) : (
          <a href="#orcamento" className="btn btn-ghost w-full sm:w-auto">
            Gostou de algum? Monte seu orçamento
            <ArrowRight />
          </a>
        )}
        <a href={site.instagram.url} target="_blank" rel="noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-1.5 text-sm">
          Cicatrizadas e trabalhos novos no {site.instagram.handle}
          <ArrowUpRight />
        </a>
      </div>

      {open && <Lightbox work={open} onClose={() => withTransition(() => setOpen(null))} />}
    </section>
  )
}

/** Leva a tatuagem do lightbox para o campo "Personagem ou ideia" do orçamento. */
export type Reference = { idea: string; style: string; part: string }

function sendReference(work: Work) {
  const style = work.styles.includes('anime') ? 'Anime' : work.styles.includes('blackgrey') ? 'Black & Grey' : 'Fineline'
  const detail: Reference = { idea: `Algo na pegada do ${work.title} (${work.series})`, style, part: work.bodyPart }
  window.dispatchEvent(new CustomEvent('felps:reference', { detail }))
  requestAnimationFrame(() => document.getElementById('orcamento-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
}

function Lightbox({ work, onClose }: { work: Work; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const touch = useRef<number | null>(null)
  const [i, setI] = useState(0)
  const total = work.slides.length

  useEffect(() => {
    const d = ref.current
    d?.showModal()
    return () => d?.close()
  }, [])

  const go = (d: number) => setI((v) => (v + d + total) % total)

  const rows: [string, string][] = [
    ['Obra', work.series],
    ['Estilo', work.styles.map((s) => styleLabel[s]).join(' · ')],
    ['Local', work.bodyPart || 'Não informado'],
    ...(work.date ? [['Publicado', formatDate(work.date)] as [string, string]] : []),
    ...(work.note ? [['Destaque', work.note] as [string, string]] : []),
  ]

  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}
      aria-label={`${work.title}, ficha técnica`}
      className="m-auto h-dvh max-h-dvh w-full max-w-5xl overflow-hidden bg-transparent p-0 text-paper backdrop:bg-obsidian/95 md:h-auto md:max-h-[92dvh] md:overflow-y-auto"
    >
      <div className="flex h-full flex-col bg-surface md:grid md:grid-cols-[3fr_2fr] md:gap-px md:bg-line">
        <div
          className="relative min-h-0 flex-1 touch-pan-y bg-obsidian md:aspect-[4/5] md:max-h-[85dvh] md:flex-none"
          style={{ viewTransitionName: `work-${work.id}` }}
          onPointerDown={(e) => { touch.current = e.clientX }}
          onPointerUp={(e) => {
            if (touch.current === null || total < 2) return
            const dx = e.clientX - touch.current
            touch.current = null
            if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1)
          }}
        >
          <img
            key={work.slides[i]}
            src={imgSrc(work.slides[i], 1200)}
            srcSet={imgSrcSet(work.slides[i])}
            sizes="(min-width:768px) 60vw, 100vw"
            alt={`${work.title}, foto ${i + 1} de ${total}`}
            draggable={false}
            className="size-full object-contain select-none"
          />
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Fechar"
            className="absolute top-2 right-2 grid size-11 place-items-center bg-obsidian/80 text-paper hover:bg-obsidian"
          >
            <Close className="size-5" />
          </button>
          {total > 1 && (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-2">
              <button type="button" onClick={() => go(-1)} className="grid size-11 place-items-center bg-obsidian/80 text-paper hover:bg-obsidian" aria-label="Foto anterior"><ArrowLeft /></button>
              <span className="caption bg-obsidian/80 px-2 py-1 text-paper" aria-live="polite">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              <button type="button" onClick={() => go(1)} className="grid size-11 place-items-center bg-obsidian/80 text-paper hover:bg-obsidian" aria-label="Próxima foto"><ArrowRight /></button>
            </div>
          )}
        </div>
        <div className="flex max-h-[45dvh] shrink-0 flex-col bg-surface md:max-h-none">
          <div className="min-h-0 overflow-y-auto px-4 pt-4 md:p-5 md:pb-0">
            <p className="caption hidden md:block">Ficha técnica</p>
            <h3 className="text-2xl md:mt-3 md:text-3xl">{work.title}</h3>
            <dl className="mt-3 divide-y divide-line border-y border-line md:mt-5">
              {rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2 text-sm md:py-2.5">
                  <dt className="caption">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex gap-2 border-t border-line p-4 md:mt-auto md:border-0 md:p-5 md:pt-6">
            <button type="button" onClick={() => { sendReference(work); onClose() }} className="btn btn-primary flex-1 text-sm">
              Quero algo nessa pegada
            </button>
            <a href={work.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost text-sm" aria-label="Ver no Instagram">
              Instagram
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </dialog>
  )
}

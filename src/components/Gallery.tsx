import { useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { works, styleLabel, imgSrc, imgSrcSet, type Work } from '../data/works'
import { formatDate } from './Panel'
import { PageGrid } from './PageGrid'
import { Folio, Spine } from './Manga'
import { layouts, type Layout } from './layouts'

type Filter = 'todos' | 'anime' | 'blackgrey' | 'fineline' | 'healed'

const filters: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'anime', label: 'Anime' },
  { id: 'blackgrey', label: 'Black & Grey' },
  { id: 'fineline', label: 'Fineline' },
  { id: 'healed', label: 'Cicatrizadas' },
]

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
  const list = useMemo(() => works.filter((w) => matches(w, filter)), [filter])
  const pages = useMemo(() => paginate(list), [list])

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <Spine n={1} />
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="galeria-title" className="text-section">Galeria</h2>
          <p className="caption mt-2">{String(list.length).padStart(2, '0')} / {String(works.length).padStart(2, '0')} trabalhos</p>
        </div>
        <div role="group" aria-label="Filtrar por estilo" className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => withTransition(() => setFilter(f.id))}
              className="label shrink-0 border border-line px-3.5 py-2 text-muted transition-colors hover:text-paper aria-pressed:border-paper aria-pressed:text-paper"
            >
              {filter === f.id && <span aria-hidden className="mr-1.5 inline-block h-px w-2.5 bg-crimson align-middle" />}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="mt-10 max-w-md text-muted">
          As fotos de tatuagens cicatrizadas ficam no destaque Healed do{' '}
          <a className="text-paper underline" href="https://www.instagram.com/felps_ink/" target="_blank" rel="noreferrer">@felps_ink</a>.
        </p>
      ) : (
        <ol className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {pages.map((page, p) => (
            <li key={page.works.map((w) => w.id).join()} className="page" aria-label={`Página ${p + 1}`}>
              <PageGrid
                layout={page.layout}
                works={page.works}
                sizes="(min-width:768px) 30vw, 70vw"
                onOpen={(w) => withTransition(() => setOpen(w))}
                transitionFor={(w) => (open?.id === w.id ? undefined : `work-${w.id}`)}
              />
              <div className="flex items-start gap-4">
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
      )}

      {open && <Lightbox work={open} onClose={() => withTransition(() => setOpen(null))} />}
    </section>
  )
}

/** Leva a tatuagem do lightbox para o campo "Personagem ou ideia" do orçamento. */
function useAsReference(work: Work) {
  window.dispatchEvent(new CustomEvent('felps:reference', { detail: `Referência do portfólio: ${work.title} (${work.series})` }))
  requestAnimationFrame(() => document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' }))
}

function Lightbox({ work, onClose }: { work: Work; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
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
      className="m-auto max-h-dvh w-full max-w-5xl overflow-y-auto bg-transparent p-0 text-paper backdrop:bg-obsidian/95"
    >
      <div className="grid gap-px bg-line md:grid-cols-[3fr_2fr]">
        <div className="panel relative aspect-[4/5] max-h-[80dvh] w-full bg-obsidian" style={{ viewTransitionName: `work-${work.id}` }}>
          <img
            key={work.slides[i]}
            src={imgSrc(work.slides[i], 1200)}
            srcSet={imgSrcSet(work.slides[i])}
            sizes="(min-width:768px) 60vw, 100vw"
            alt={`${work.title}, foto ${i + 1} de ${total}`}
            className="size-full object-contain"
          />
          {total > 1 && (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-2">
              <button type="button" onClick={() => go(-1)} className="caption bg-obsidian/80 px-3 py-2 text-paper hover:bg-obsidian" aria-label="Foto anterior">Ant.</button>
              <span className="caption bg-obsidian/80 px-2 py-1 text-paper">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              <button type="button" onClick={() => go(1)} className="caption bg-obsidian/80 px-3 py-2 text-paper hover:bg-obsidian" aria-label="Próxima foto">Próx.</button>
            </div>
          )}
        </div>
        <div className="flex flex-col bg-surface p-5">
          <p className="caption">Ficha técnica</p>
          <h3 className="mt-3 text-3xl">{work.title}</h3>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5 text-sm">
                <dt className="caption">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <button type="button" onClick={() => { useAsReference(work); onClose() }} className="btn btn-primary flex-1 text-sm">Usar como referência</button>
            <a href={work.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost text-sm">Instagram</a>
            <button type="button" onClick={onClose} autoFocus className="btn btn-ghost text-sm">Fechar</button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

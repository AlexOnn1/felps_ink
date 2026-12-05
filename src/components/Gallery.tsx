import { useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { works, styleLabel, type Work } from '../data/works'
import { Panel, workCaption, formatDate } from './Panel'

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
  return w.style === f
}

// Ritmo de página de mangá: um painel grande a cada sete, alternando o lado.
const isBig = (i: number) => i % 7 === 0 || i % 7 === 4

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

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="galeria-title" className="text-4xl sm:text-5xl">Galeria</h2>
        <div role="group" aria-label="Filtrar por estilo" className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => withTransition(() => setFilter(f.id))}
              className="caption shrink-0 border border-line px-3 py-2 transition-colors hover:text-paper aria-pressed:border-paper aria-pressed:text-paper"
            >
              {filter === f.id && <span aria-hidden className="mr-1.5 inline-block h-px w-2.5 bg-crimson align-middle" />}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="mt-10 max-w-md text-muted">
          Ainda não há trabalhos marcados nesta categoria. Enquanto isso, veja tudo no{' '}
          <a className="text-paper underline" href="https://www.instagram.com/felps_ink/" target="_blank" rel="noreferrer">@felps_ink</a>.
        </p>
      ) : (
        <ul className="mt-8 grid grid-flow-dense grid-cols-2 gap-x-1.5 gap-y-3 md:grid-cols-4">
          {list.map((w, i) => (
            <li key={w.id} className={isBig(i) ? 'col-span-2 row-span-2' : ''}>
              <figure className="flex h-full flex-col">
                <Panel
                  work={w}
                  className="aspect-[4/5] w-full"
                  sizes="(min-width:768px) 25vw, 50vw"
                  onOpen={() => withTransition(() => setOpen(w))}
                />
                <figcaption className="caption mt-1.5 truncate">{workCaption(w, works.indexOf(w))}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      {open && <Lightbox work={open} onClose={() => withTransition(() => setOpen(null))} />}
    </section>
  )
}

function Lightbox({ work, onClose }: { work: Work; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    d?.showModal()
    return () => d?.close()
  }, [])

  const rows: [string, string][] = [
    ['Estilo', work.style ? styleLabel[work.style] : 'A confirmar'],
    ['Local', work.bodyPart || 'A confirmar'],
    ['Estado', work.healed === undefined ? 'A confirmar' : work.healed ? 'Cicatrizada' : 'Recém-feita'],
    ['Publicado', formatDate(work.date)],
  ]

  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
      aria-label="Detalhes do trabalho"
      className="m-auto max-h-dvh w-full max-w-5xl bg-transparent p-0 text-paper backdrop:bg-obsidian/94"
    >
      <div className="grid gap-px bg-line md:grid-cols-[3fr_2fr]">
        <div className="panel aspect-[4/5] max-h-[78dvh] w-full" style={{ viewTransitionName: `work-${work.id}` }}>
          {work.src ? (
            <img src={work.src} alt={work.title || 'Tatuagem'} className="size-full object-contain" />
          ) : (
            <div className="grid size-full place-items-center"><span className="caption">Foto pendente</span></div>
          )}
        </div>
        <div className="flex flex-col bg-surface p-5">
          <p className="caption text-paper">Ficha técnica</p>
          <h3 className="mt-3 text-2xl">{work.title || 'Título a confirmar'}</h3>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5 text-sm">
                <dt className="caption">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex gap-2 pt-6">
            <a href={work.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost flex-1 text-sm">Ver no Instagram</a>
            <button type="button" onClick={onClose} autoFocus className="btn btn-ghost text-sm">Fechar</button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

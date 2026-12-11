import type React from 'react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { site, whatsappLink } from '../data/site'
import { ArrowRight } from './Icons'
import { Balloon, Spine } from './Manga'
import type { Reference } from './Gallery'

const styles = ['Anime', 'Black & Grey', 'Fineline', 'Ainda não sei']
const parts = ['Antebraço', 'Braço', 'Ombro', 'Perna', 'Panturrilha', 'Costas', 'Costela', 'Outro']
const whens = [site.agenda.open ? site.agenda.label : 'O quanto antes', 'Próximos meses', 'Sem pressa']

/** Régua mental para quem não sabe medir em cm. */
function sizeHint(cm: number) {
  if (cm <= 9) return 'mais ou menos um cartão de crédito'
  if (cm <= 17) return 'mais ou menos um celular'
  if (cm <= 27) return 'meio antebraço'
  return 'antebraço inteiro ou mais'
}

function Choice({ name, options, value, onChange, legend }: {
  name: string; options: string[]; value: string; onChange: (v: string) => void; legend: string
}) {
  return (
    <fieldset>
      <legend className="label mb-2.5">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <label key={o} className="label inline-flex min-h-11 cursor-pointer items-center border border-line px-3.5 text-muted transition-colors hover:text-paper has-checked:border-paper has-checked:bg-paper has-checked:text-obsidian has-focus-visible:outline has-focus-visible:outline-paper">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Quote() {
  const [style, setStyle] = useState('Anime')
  const [idea, setIdea] = useState('')
  const [part, setPart] = useState('Antebraço')
  const [size, setSize] = useState(15)
  const [when, setWhen] = useState(whens[0])
  const [fromGallery, setFromGallery] = useState<string | null>(null)
  const ideaRef = useRef<HTMLInputElement>(null)
  const ideaId = useId()
  const sizeId = useId()
  const hintId = useId()
  useEffect(() => {
    const onRef = (e: Event) => {
      const r = (e as CustomEvent<Reference>).detail
      setIdea(r.idea)
      setStyle(r.style)
      if (parts.includes(r.part)) setPart(r.part)
      setFromGallery(r.idea)
      const el = ideaRef.current
      el?.classList.remove('flash')
      requestAnimationFrame(() => el?.classList.add('flash'))
    }
    window.addEventListener('felps:reference', onRef)
    return () => window.removeEventListener('felps:reference', onRef)
  }, [])

  const message = useMemo(() => [
    'Oi, Felps! Vim pelo site e quero um orçamento.',
    `Estilo: ${style}`,
    `Personagem/ideia: ${idea.trim() || '(vou mandar a referência)'}`,
    `Local: ${part}`,
    `Tamanho aproximado: ${size} cm`,
    `Quando: ${when}`,
  ].join('\n'), [style, idea, part, size, when])

  return (
    <section id="orcamento" aria-labelledby="orcamento-title" className="border-t border-line bg-surface">
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
        <Spine n={5} />
        <div className="lg:col-span-4">
          <h2 id="orcamento-title" className="text-section">Monte seu orçamento</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            O valor depende do tamanho, do nível de detalhe e do local do corpo. Escolha as opções e a mensagem já chega pronta no WhatsApp.
          </p>
          <p className="mt-6 text-sm text-muted">
            Prefere o Instagram? Agendamentos também pelo{' '}
            <a href={site.booking.url} target="_blank" rel="noreferrer" className="link-quiet">{site.booking.handle}</a>
          </p>
        </div>

        <form id="orcamento-form" data-reveal="rise" style={{ '--rv-d': '120ms' } as React.CSSProperties} className="grid scroll-mt-20 gap-7 lg:col-span-5" onSubmit={(e) => e.preventDefault()}>
          <Choice name="estilo" legend="Estilo" options={styles} value={style} onChange={setStyle} />
          <div>
            <label htmlFor={ideaId} className="label mb-2.5 block">Personagem ou ideia</label>
            <input
              id={ideaId}
              ref={ideaRef}
              value={idea}
              onChange={(e) => { setIdea(e.target.value); setFromGallery(null) }}
              placeholder="Ex.: Guts, Berserk, cena do eclipse"
              className="h-12 w-full border border-line bg-obsidian px-3.5 text-base placeholder:text-muted focus:border-paper focus:outline-none"
            />
            <p role="status" className="mt-2 min-h-5 text-sm text-muted">
              {fromGallery && 'Referência trazida da galeria. Estilo e local também foram preenchidos; ajuste o que quiser.'}
            </p>
          </div>
          <Choice name="local" legend="Parte do corpo" options={parts} value={part} onChange={setPart} />
          <div>
            <div className="mb-2.5 flex items-baseline justify-between">
              <label htmlFor={sizeId} className="label">Tamanho</label>
              <output htmlFor={sizeId} className="caption text-paper">{size} cm</output>
            </div>
            <input
              id={sizeId}
              type="range"
              min={5}
              max={40}
              step={1}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              aria-describedby={hintId}
              className="h-11 w-full accent-paper"
            />
            <p id={hintId} className="mt-1 text-sm text-muted">{size} cm é {sizeHint(size)}. O Felps confirma a medida com você.</p>
          </div>
          <Choice name="quando" legend="Quando quer tatuar" options={whens} value={when} onChange={setWhen} />
        </form>

        <div data-reveal="rise" style={{ '--rv-d': '220ms' } as React.CSSProperties} className="flex flex-col lg:col-span-3">
          <p className="label mb-2.5">Prévia da mensagem</p>
          <Balloon as="pre" shape="box" tail="bottom-right" className="flex-1 font-sans text-[0.9375rem] leading-relaxed whitespace-pre-wrap">{message}</Balloon>
          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="btn btn-primary mt-10 w-full">
            Enviar no WhatsApp
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  )
}

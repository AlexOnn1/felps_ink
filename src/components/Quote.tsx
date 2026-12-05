import { useEffect, useId, useMemo, useState } from 'react'
import { site, whatsappLink } from '../data/site'
import { ArrowRight } from './Icons'
import { Balloon, Spine } from './Manga'

const styles = ['Anime', 'Black & Grey', 'Fineline', 'Ainda não sei']
const parts = ['Antebraço', 'Braço', 'Perna', 'Panturrilha', 'Costas', 'Costela', 'Outro']

function Choice({ name, options, value, onChange, legend }: {
  name: string; options: string[]; value: string; onChange: (v: string) => void; legend: string
}) {
  return (
    <fieldset>
      <legend className="label mb-2.5">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <label key={o} className="label cursor-pointer border border-line px-3.5 py-2.5 text-muted transition-colors hover:text-paper has-checked:border-paper has-checked:bg-paper has-checked:text-obsidian has-focus-visible:outline has-focus-visible:outline-paper">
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
  const ideaId = useId()
  useEffect(() => {
    const onRef = (e: Event) => setIdea((e as CustomEvent<string>).detail)
    window.addEventListener('felps:reference', onRef)
    return () => window.removeEventListener('felps:reference', onRef)
  }, [])
  const sizeId = useId()

  const message = useMemo(() => [
    'Oi, Felps! Vim pelo site e quero um orçamento.',
    `Estilo: ${style}`,
    `Personagem/ideia: ${idea.trim() || '(vou mandar a referência)'}`,
    `Local: ${part}`,
    `Tamanho aproximado: ${size} cm`,
  ].join('\n'), [style, idea, part, size])

  return (
    <section id="orcamento" aria-labelledby="orcamento-title" className="border-t border-line bg-surface">
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
        <Spine n={5} />
        <div className="lg:col-span-4">
          <h2 id="orcamento-title" className="text-section">Monte seu orçamento</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            O valor depende do tamanho, do nível de detalhe e do local do corpo. Escolha as opções e a mensagem já chega pronta no WhatsApp.
          </p>
          <p className="mt-6 text-sm text-muted">Agendamentos também pelo {site.booking.handle}</p>
        </div>

        <form className="grid gap-7 lg:col-span-5" onSubmit={(e) => e.preventDefault()}>
          <Choice name="estilo" legend="Estilo" options={styles} value={style} onChange={setStyle} />
          <div>
            <label htmlFor={ideaId} className="label mb-2.5 block">Personagem ou ideia</label>
            <input
              id={ideaId}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Ex.: Guts, Berserk, cena do eclipse"
              className="h-12 w-full border border-line bg-obsidian px-3.5 text-base placeholder:text-muted focus:border-paper focus:outline-none"
            />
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
              className="w-full accent-paper"
            />
          </div>
        </form>

        <div className="flex flex-col lg:col-span-3">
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

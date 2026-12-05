import { site } from '../data/site'
import { works } from '../data/works'
import { Panel } from './Panel'

export function Hero() {
  const [a, b, c] = [works[0], works[2], works[1]]
  return (
    <section id="topo" aria-labelledby="hero-title" className="mx-auto max-w-7xl px-4 pt-4 pb-14 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-10 lg:pt-12 lg:pb-24">
      {/* Página de mangá: um painel alto + dois empilhados */}
      <div className="grid grid-cols-3 grid-rows-2 gap-1.5 lg:order-2 lg:col-span-7">
        <Panel work={a} priority className="col-span-2 row-span-2 aspect-[4/5]" sizes="(min-width:1024px) 38vw, 66vw" />
        <Panel work={b} priority className="h-full" sizes="(min-width:1024px) 19vw, 33vw" />
        <Panel work={c} className="h-full" sizes="(min-width:1024px) 19vw, 33vw" />
      </div>

      <div className="mt-6 flex flex-col lg:order-1 lg:col-span-5 lg:mt-0 lg:justify-end">
        {site.agenda.open && (
          <p className="caption mb-4 inline-flex items-center gap-2 self-start border border-line px-2.5 py-1.5 text-paper">
            <span aria-hidden className="size-1.5 rounded-full bg-crimson" />
            Agenda aberta · {site.agenda.label}
          </p>
        )}
        <h1 id="hero-title" className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl">
          Anime tattoo em Maceió.
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          Especialista em anime e mangá. Traço fino, contraste de nanquim e o personagem que você escolher, do rascunho à pele cicatrizada.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <a href="#orcamento" className="btn btn-primary w-full sm:w-auto">Montar orçamento</a>
          <a href="#galeria" className="btn btn-ghost w-full sm:w-auto">Ver trabalhos</a>
        </div>
      </div>
    </section>
  )
}

import { site } from '../data/site'
import { works } from '../data/works'
import { Panel } from './Panel'
import { ArrowRight } from './Icons'

export function Hero() {
  const [a, b, c] = [works[0], works[2], works[1]]
  return (
    <section id="topo" aria-labelledby="hero-title" className="mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-12 lg:pt-10 lg:pb-28">
      {/* Página de mangá: painel alto + dois empilhados, com a calha em diagonal */}
      <div className="manga-page lg:order-2 lg:col-span-6">
        <Panel work={a} priority className="manga-main" sizes="(min-width:1024px) 40vw, 66vw" />
        <Panel work={b} priority className="manga-top" sizes="(min-width:1024px) 20vw, 34vw" />
        <Panel work={c} className="manga-bottom" sizes="(min-width:1024px) 20vw, 34vw" />
      </div>

      <div className="mt-8 flex flex-col lg:order-1 lg:col-span-6 lg:mt-0 lg:justify-end lg:pb-2">
        {site.agenda.open && (
          <p className="caption mb-5 inline-flex items-center gap-2 self-start text-paper">
            <span aria-hidden className="size-1.5 bg-crimson" />
            Agenda aberta · {site.agenda.label}
          </p>
        )}
        <h1 id="hero-title" className="text-display">
          Anime tattoo
          <br />
          em Maceió.
        </h1>
        <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-muted">
          Personagens de mangá e anime em black &amp; grey, com o vermelho entrando só onde a cena pede.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#orcamento" className="btn btn-primary w-full sm:w-auto">
            Montar orçamento
            <ArrowRight />
          </a>
          <a href="#galeria" className="link-quiet">Ver os trabalhos</a>
        </div>
      </div>
    </section>
  )
}

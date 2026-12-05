import { site } from '../data/site'
import { works } from '../data/works'
import { ArrowRight } from './Icons'
import { Folio, SpeedLines } from './Manga'
import { PageGrid } from './PageGrid'
import { layouts } from './layouts'

/** Capa do volume: página dupla, quadros à direita e página de título à esquerda. */
export function Hero() {
  const cover = [works[0], works[2], works[1]]
  return (
    <section id="topo" aria-labelledby="hero-title" className="mx-auto grid max-w-7xl gap-6 px-4 pt-4 pb-16 sm:px-6 lg:h-[min(calc(100svh-4rem),58rem)] lg:min-h-[38rem] lg:grid-cols-2 lg:gap-10 lg:pt-8 lg:pb-8">
      <div className="relative aspect-[4/5] lg:order-2 lg:aspect-auto lg:pb-7">
        <PageGrid layout={layouts.left} works={cover} priority sizes="(min-width:1024px) 40vw, 90vw" className="h-full" />
        <span className="hidden lg:inline"><Folio n={2} side="right" /></span>
      </div>

      <div className="relative lg:order-1 lg:pb-7">
        <div className="relative flex h-full flex-col justify-end overflow-hidden border-2 border-paper p-5 sm:p-8 lg:p-10">
          <SpeedLines cx={62} cy={34} count={110} className="text-paper/[0.09]" />
          <div className="relative">
            {site.agenda.open && (
              <p className="narration caption mb-6 !text-obsidian">Agenda de {site.agenda.label.toLowerCase()} aberta</p>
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
        </div>
        <span className="hidden lg:inline"><Folio n={1} side="left" /></span>
      </div>
    </section>
  )
}

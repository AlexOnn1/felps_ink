import type React from 'react'
import { site } from '../data/site'
import { works } from '../data/works'
import { ArrowRight } from './Icons'
import { Folio, Sfx, SpeedLines } from './Manga'
import { PageGrid } from './PageGrid'
import { layouts } from './layouts'

/** Mikasa, Luffy Gear 4 e Gohan SSJ2: três obras diferentes na capa. */
const coverIds = ['DYPjU1CuACB', 'DKpOvKXRBiX', 'DbEIvFkFtMT']

/** Capa do volume: página dupla, quadros à direita e página de título à esquerda. */
export function Hero() {
  // Peças que não aparecem em outras seções (galeria abre com outras, depoimentos e Sobre têm as suas).
  const cover = coverIds.map((id) => works.find((w) => w.id === id)!).filter(Boolean)
  return (
    <section id="topo" aria-labelledby="hero-title" className="mx-auto grid max-w-7xl gap-6 px-4 pt-4 pb-16 sm:px-6 lg:h-[min(calc(100svh-4rem),58rem)] lg:min-h-[38rem] lg:grid-cols-2 lg:gap-10 lg:pt-8 lg:pb-8">
      <div className="hero-cover relative order-2 aspect-[4/5] lg:aspect-auto lg:pb-7">
        <PageGrid layout={layouts.left} works={cover} priority sizes="(min-width:1024px) 40vw, 90vw" className="h-full" />
        <span className="hidden lg:inline"><Folio n={2} side="right" /></span>
      </div>

      <div className="relative order-1 lg:pb-7">
        <div className="relative flex h-full flex-col justify-end overflow-hidden border-2 border-paper p-5 pt-6 sm:p-8 lg:p-10">
          <SpeedLines cx={62} cy={34} count={110} className="hero-lines text-paper/[0.09]" />
          <Sfx text="ゴゴゴ" reveal={false} className="hero-sfx absolute top-4 right-4 sm:top-6 sm:right-6" />
          <div className="relative">
            {site.agenda.open && (
              <p style={{ '--i': 0 } as React.CSSProperties} className="intro narration label mb-5 inline-flex items-center gap-2 lg:mb-6"><span aria-hidden className="status-dot" />Agenda de {site.agenda.label.toLowerCase()} aberta</p>
            )}
            <h1 id="hero-title" className="text-display">
              <span className="intro-line"><span style={{ '--i': 1 } as React.CSSProperties}>Anime tattoo</span></span>
              <span className="intro-line"><span style={{ '--i': 2 } as React.CSSProperties}>em Maceió.</span></span>
            </h1>
            <p style={{ '--i': 3 } as React.CSSProperties} className="intro mt-4 max-w-[36ch] text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
              Personagens de mangá e anime em black &amp; grey, com o vermelho entrando só onde a cena pede.
            </p>
            <div style={{ '--i': 3 } as React.CSSProperties} className="intro mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 sm:mt-8">
              <a href="#orcamento" className="btn btn-primary w-full sm:w-auto">
                Montar orçamento
                <ArrowRight />
              </a>
              <a href="#galeria" className="link-quiet inline-flex min-h-11 items-center">Ver os trabalhos</a>
            </div>
          </div>
        </div>
        <span className="hidden lg:inline"><Folio n={1} side="left" /></span>
      </div>
    </section>
  )
}

import type React from 'react'
import { site } from '../data/site'
import { works, imgSrc, imgSrcSet } from '../data/works'
import { ArrowUpRight } from './Icons'
import { Sfx } from './Manga'

/**
 * Faixa de reconhecimento como uma tira de dois quadros:
 * a frase da bio como título de capa e, ao lado, a tatuagem premiada.
 */
export function Proof() {
  const award = works.find((w) => w.note?.startsWith('Premiado')) ?? works[3]
  const cover = award.slides[0]
  const links: [string, string, string][] = [
    [`${site.followers} seguidores`, `Instagram ${site.instagram.handle}`, site.instagram.url],
    [`${site.google.rating} no Google`, `${site.google.reviews} avaliações · deixe a sua`, site.googleReviews],
  ]
  return (
    <section aria-label="Reconhecimento" className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="proof-strip">
        <figure data-reveal="panel" className="proof-text">
          <div className="ink">
            <div className="ink-fill flex flex-col justify-between gap-10 bg-obsidian p-6 sm:p-8 lg:p-10">
              <Sfx text="ドン" className="proof-sfx absolute right-6 bottom-6 hidden sm:flex lg:right-10 lg:bottom-10" />
              <div>
                <blockquote className="font-display text-[clamp(2.75rem,1.5rem+4.5vw,5.25rem)] leading-[0.95] font-extrabold tracking-[-0.02em] text-balance">
                  {site.bioClaim}.
                </blockquote>
                <figcaption className="caption mt-4">Bio do {site.instagram.handle}</figcaption>
              </div>
              <ul className="flex flex-wrap gap-2">
                {links.map(([title, sub, href]) => (
                  <li key={title} className="w-full sm:w-auto">
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-col gap-1 border border-paper/40 px-4 py-3 transition-colors hover:border-paper hover:bg-paper hover:text-obsidian"
                    >
                      <span>{title}</span>
                      <span className="caption inline-flex items-center gap-1.5 group-hover:text-obsidian">
                        {sub}
                        <ArrowUpRight />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </figure>

        <a href={award.instagram} target="_blank" rel="noreferrer" data-reveal="panel" style={{ '--rv-d': '140ms' } as React.CSSProperties} className="proof-photo group" aria-label={`${award.title}, ${award.note}. Ver no Instagram`}>
          <div className="ink">
            <div className="ink-fill">
              <img
                src={imgSrc(cover)}
                srcSet={imgSrcSet(cover)}
                sizes="(min-width:1024px) 40vw, 100vw"
                alt={`Tatuagem de ${award.title} (${award.series})`}
                loading="lazy"
                decoding="async"
                className="panel-img size-full object-cover"
              />
              <p className="narration absolute bottom-4 left-4 flex items-center gap-2 text-base font-semibold">
                Premiado na Expo Tattoo Milênio
                <ArrowUpRight />
              </p>
            </div>
          </div>
        </a>
      </div>
    </section>
  )
}

import type React from 'react'
import { site } from '../data/site'
import { ArrowUpRight } from './Icons'
import { Balloon } from './Manga'

const AWARD_POST = 'https://www.instagram.com/felps_ink/p/DVdn472lq7D/'

export function Proof() {
  const facts: [string, string, string][] = [
    ['Premiado na Expo Tattoo Milênio', 'Gogeta vs Broly', AWARD_POST],
    [`${site.followers} seguidores`, `Instagram ${site.instagram.handle}`, site.instagram.url],
    ['Avaliações no Google', 'Ler ou deixar a sua', site.googleReviews],
  ]
  return (
    <section aria-label="Reconhecimento" className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid border-2 border-paper lg:grid-cols-12">
        <figure className="tone relative flex flex-col items-start justify-center gap-10 px-5 pt-10 pb-8 sm:px-8 lg:col-span-7 lg:px-12 lg:py-14" style={{ '--tone-alpha': 0.2 } as React.CSSProperties}>
          <Balloon as="blockquote" tail="bottom-left" className="max-w-[24ch] font-display text-2xl leading-[1.2] font-extrabold tracking-[-0.01em] text-balance sm:text-3xl">
            {site.bioClaim}.
          </Balloon>
          <figcaption className="caption ml-6">Bio do {site.instagram.handle}</figcaption>
        </figure>
        <ul className="grid divide-y-2 divide-paper lg:grid-rows-3 border-t-2 border-paper lg:col-span-5 lg:border-t-0 lg:border-l-2">
          {facts.map(([title, sub, href]) => (
            <li key={title}>
              <a href={href} target="_blank" rel="noreferrer" className="group flex h-full flex-col justify-center gap-1 px-5 py-5 transition-colors hover:bg-paper hover:text-obsidian sm:px-8">
                <span className="text-lg">{title}</span>
                <span className="caption inline-flex items-center gap-1.5 group-hover:text-obsidian">
                  {sub}
                  <ArrowUpRight />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

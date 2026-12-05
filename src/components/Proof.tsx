import { site } from '../data/site'
import { ArrowUpRight } from './Icons'

const AWARD_POST = 'https://www.instagram.com/felps_ink/p/DVdn472lq7D/'

export function Proof() {
  const facts: [string, string, string][] = [
    ['Premiado na Expo Tattoo Milênio', 'Gogeta vs Broly', AWARD_POST],
    [`${site.followers} seguidores`, `Instagram ${site.instagram.handle}`, site.instagram.url],
    ['Avaliações no Google', 'Ler ou deixar a sua', site.googleReviews],
  ]
  return (
    <section aria-label="Reconhecimento" className="border-y border-line">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-14">
        <figure className="lg:col-span-6">
          <blockquote className="font-display text-3xl leading-[1.15] font-extrabold tracking-[-0.02em] text-balance sm:text-4xl">
            “{site.bioClaim}.”
          </blockquote>
          <figcaption className="caption mt-3">Bio do {site.instagram.handle}</figcaption>
        </figure>
        <ul className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
          {facts.map(([title, sub, href]) => (
            <li key={title}>
              <a href={href} target="_blank" rel="noreferrer" className="group flex items-baseline justify-between gap-4 py-3.5 hover:text-paper">
                <span>{title}</span>
                <span className="caption inline-flex items-center gap-1.5 transition-colors group-hover:text-paper">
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

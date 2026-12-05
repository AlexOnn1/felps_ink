import { site } from '../data/site'

export function Proof() {
  return (
    <section aria-label="Reconhecimento" className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        <figure className="bg-surface px-4 py-6 sm:px-6">
          <blockquote className="font-display text-xl leading-snug">“{site.bioClaim}”</blockquote>
          <figcaption className="caption mt-2">Bio do {site.instagram.handle}</figcaption>
        </figure>
        <div className="bg-surface px-4 py-6 sm:px-6">
          <p className="font-display text-xl">{site.followers} seguidores</p>
          <a href={site.instagram.url} target="_blank" rel="noreferrer" className="caption mt-2 inline-block underline hover:text-paper">
            Instagram {site.instagram.handle}
          </a>
        </div>
        <div className="bg-surface px-4 py-6 sm:px-6">
          <p className="font-display text-xl">Premiado na Expo Tattoo Milênio</p>
          <a href="https://www.instagram.com/felps_ink/p/DVdn472lq7D/" target="_blank" rel="noreferrer" className="caption mt-2 inline-block underline hover:text-paper">
            Gogeta vs Broly
          </a>
        </div>
        <div className="bg-surface px-4 py-6 sm:px-6">
          <p className="font-display text-xl">Avaliações no Google</p>
          <a href={site.googleReviews} target="_blank" rel="noreferrer" className="caption mt-2 inline-block underline hover:text-paper">
            Ler e deixar avaliação
          </a>
        </div>
      </div>
    </section>
  )
}

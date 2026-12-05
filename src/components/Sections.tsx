import { site } from '../data/site'
import { testimonials, works } from '../data/works'
import { Panel } from './Panel'
import { ArrowRight, Plus } from './Icons'

export function Healed() {
  const shown = works.filter((w) => w.healed).slice(0, 3)
  if (!shown.length) return null
  return (
    <section aria-labelledby="healed-title" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <h2 id="healed-title" className="text-section">Cicatrizadas</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            Como a tatuagem fica depois que a pele fecha. Mais exemplos no destaque Healed do Instagram.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-1.5 lg:col-span-8">
          {shown.map((w) => (
            <Panel key={w.id} work={w} className="aspect-[4/5]" sizes="(min-width:1024px) 22vw, 33vw" />
          ))}
        </div>
      </div>
    </section>
  )
}

const steps = [
  ['Orçamento', 'Você manda estilo, personagem, local e tamanho pelo WhatsApp, com as referências que tiver.'],
  ['Desenho', 'Felps cria a arte em cima da referência e ajusta ao corpo antes da sessão.'],
  ['Sessão', 'Data marcada pelo ' + site.booking.handle + '. Chegue alimentado e hidratado.'],
  ['Cicatrização', 'Você leva as orientações de cuidado e pode mandar foto para acompanhamento.'],
]

export function Process() {
  return (
    <section id="processo" aria-labelledby="processo-title" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <h2 id="processo-title" className="text-section max-w-[14ch]">Do pedido à pele</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex gap-4 lg:flex-col lg:gap-6 lg:px-6 lg:first:pl-0">
              <span aria-hidden className="font-display text-5xl leading-none font-extrabold text-paper/25 tabular-nums">{i + 1}</span>
              <div>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-2 max-w-[32ch] leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section aria-labelledby="dep-title" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <h2 id="dep-title" className="text-section">Quem já tatuou</h2>
        <div className="mt-10 grid gap-px bg-line md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.author} className="bg-obsidian p-6">
              <blockquote className="font-display text-xl leading-snug">“{t.quote}”</blockquote>
              <figcaption className="caption mt-4">{t.author} · {t.source}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
        <h2 id="sobre-title" className="text-section lg:col-span-4">Felps</h2>
        <div className="space-y-4 leading-relaxed text-muted lg:col-span-5">
          <p>
            Tatuador em {site.city}, especializado em anime e mangá. Trabalha com black &amp; grey e fineline, muitas vezes com detalhes em vermelho.
          </p>
          <p>
            Flashes disponíveis e criações novas aparecem no{' '}
            <a href={site.instagram.url} target="_blank" rel="noreferrer" className="text-paper underline">{site.instagram.handle}</a>.
          </p>
        </div>
      </div>
    </section>
  )
}

const faq = [
  ['Quanto custa?', 'Depende do tamanho, do detalhe e do local. Monte o orçamento acima e o valor vem pelo WhatsApp.'],
  ['Posso levar o meu personagem?', 'Sim. Mande a referência da cena ou do personagem; o desenho é adaptado ao seu corpo.'],
  ['Como cuido depois?', 'Lave com sabonete neutro, seque sem esfregar e use a pomada indicada em camada fina. Nada de sol, piscina ou mar até cicatrizar.'],
  ['Quanto tempo para cicatrizar?', 'A pele costuma fechar em algumas semanas. Se algo parecer fora do normal, mande foto pelo WhatsApp.'],
]

export function Care() {
  return (
    <section id="cuidados" aria-labelledby="cuidados-title" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
        <h2 id="cuidados-title" className="text-section lg:col-span-4">Dúvidas e cuidados</h2>
        <div className="border-t border-line lg:col-span-8">
          {faq.map(([q, a]) => (
            <details key={q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="size-4 shrink-0 text-muted transition-transform duration-200 ease-[var(--ease-out-quint)] group-open:rotate-45" />
              </summary>
              <p className="max-w-prose pb-5 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const links: [string, string][] = [
    ['Instagram ' + site.instagram.handle, site.instagram.url],
    ['Reservas ' + site.booking.handle, site.booking.url],
    ['Como chegar', site.maps],
    ['Avaliações no Google', site.googleReviews],
    ['Todos os links', site.linktree],
  ]
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:pt-28">
        <p className="text-section max-w-[16ch] font-display font-extrabold">
          {site.agenda.open ? `Agenda de ${site.agenda.label.toLowerCase()} aberta.` : 'Próximas datas pelo WhatsApp.'}
        </p>
        <a href="#orcamento" className="btn btn-primary mt-8 w-full sm:w-auto">
          Montar orçamento
          <ArrowRight />
        </a>
        <div className="mt-20 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-baseline md:justify-between">
          <p className="caption">Felps Ink · Anime tattoo · {site.city}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noreferrer" className="link-quiet no-underline hover:underline">{label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

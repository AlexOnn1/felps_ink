import { site, whatsappLink } from '../data/site'
import { testimonials, works } from '../data/works'
import { Panel } from './Panel'
import type React from 'react'
import { ArrowRight, ArrowUpRight, Plus } from './Icons'
import { Balloon, Spine, cornerVars } from './Manga'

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
  ['Sessão', 'No estúdio na Ponta Verde, com data marcada pelo ' + site.booking.handle + '. Chegue alimentado e hidratado.'],
  ['Cicatrização', 'Você leva as orientações de cuidado e pode mandar foto para acompanhamento.'],
]

const tones = [0.07, 0.12, 0.18, 0.26]

/** Processo como 4-koma: quatro quadros lidos de cima para baixo, a retícula escurecendo a cada passo. */
export function Process() {
  return (
    <section id="processo" aria-labelledby="processo-title" className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
      <Spine n={2} />
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <h2 id="processo-title" className="text-section max-w-[12ch]">Do pedido à pele</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">Quatro quadros, do primeiro contato até a pele fechada.</p>
        </div>
      </div>
      <ol className="grid gap-2 lg:col-span-6 lg:col-start-7">
        {steps.map(([title, text], i) => (
          <li
            key={title}
            data-reveal="koma"
            className="tone flex min-h-44 flex-col justify-between gap-6 border-2 border-paper p-4 sm:p-5"
            style={{ '--tone-alpha': tones[i] } as React.CSSProperties}
          >
            <h3 className="narration self-start text-2xl leading-none">
              <span className="mr-2 font-mono text-xs font-normal tabular-nums">{i + 1}</span>
              {title}
            </h3>
            <p className="max-w-[34ch] self-end border border-paper/40 bg-obsidian px-3.5 py-3 leading-relaxed text-paper/90">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Prova social: o cliente fala, em balão, ao lado do quadro com a tatuagem dele. */
export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section id="clientes" aria-labelledby="clientes-title" className="border-t border-line">
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <Spine n={3} />
        <h2 id="clientes-title" className="text-section max-w-[14ch]">Quem já tatuou</h2>
        <p className="mt-4 max-w-md leading-relaxed text-muted">Comentários dos próprios clientes nos posts das suas tatuagens.</p>
        <ul className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {testimonials.map((t) => {
            const work = works.find((w) => w.id === t.workId)
            return (
              <li key={t.workId}>
                <figure className="grid grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] items-start gap-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-center sm:gap-6">
                  {work && <Panel work={work} className="aspect-[4/5]" sizes="(min-width:768px) 20vw, 40vw" />}
                  <div data-reveal="pop" style={{ '--rv-d': '160ms' } as React.CSSProperties}>
                    <Balloon as="blockquote" shape="box" tail="left" className="!px-4 !py-3 text-base leading-snug font-medium sm:!px-6 sm:!py-5 sm:text-[1.0625rem]">
                      {t.quote}
                    </Balloon>
                    <figcaption className="mt-4 text-sm leading-normal">
                      <span className="font-semibold">{t.author}</span>
                      <span className="text-muted">, cliente do {work?.title ?? 'post'}</span>
                      <br />
                      <a href={t.url} target="_blank" rel="noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-1">
                        Ver no Instagram
                      </a>
                    </figcaption>
                  </div>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** Quantos trabalhos do portfólio vêm de cada obra, das mais tatuadas para as menos. */
function seriesCount() {
  const count = new Map<string, number>()
  for (const w of works) {
    for (const name of w.series.split(' · ')) {
      const key = name.replace(/ (Z|Super)$/, '')
      count.set(key, (count.get(key) ?? 0) + 1)
    }
  }
  return [...count].sort((a, b) => b[1] - a[1]).filter(([, n]) => n > 1)
}

/**
 * Sobre como a página "perfil do autor" de um volume de mangá:
 * quadro com uma peça assinatura, texto corrido curto, ficha técnica e o recado do autor em balão.
 */
export function About() {
  const top = seriesCount()
  const sheet: [string, React.ReactNode][] = [
    ['Estúdio', <>Ponta Verde, Maceió<br /><span className="text-muted">Sala 810, hora marcada</span></>],
    ['No portfólio', top.map(([name, n]) => `${name} ${n}`).join(' · ')],
    ['Google', <a href={site.googleReviews} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">{site.google.rating} em {site.google.reviews} avaliações</a>],
    ['Prêmio', 'Gogeta vs Broly, Expo Tattoo Milênio'],
  ]
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="border-t border-line">
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-28">
        <Spine n={4} />
        <div className="lg:col-span-5">
          <h2 id="sobre-title" className="text-section">Felps</h2>
          <figure className="mt-8 max-w-sm">
            <div data-reveal="panel" className="relative aspect-[4/5]">
              <div className="ink group" style={cornerVars({ br: [24, 0] })}>
                <div className="ink-fill">
                  <img
                    src="/about/felps-estudio.webp"
                    width={512}
                    height={641}
                    alt="Felps tatuando no estúdio, de máscara e luvas pretas, com a máquina na mão"
                    loading="lazy"
                    decoding="async"
                    className="panel-img size-full object-cover"
                  />
                </div>
              </div>
            </div>
            <figcaption className="mt-3 text-sm leading-relaxed text-muted">Felps no estúdio, na Ponta Verde.</figcaption>
          </figure>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="max-w-[58ch] space-y-5 text-lg leading-relaxed text-paper/90">
            <p>
              Se você quer o seu personagem na pele do jeito que ele aparece no mangá, é com o Felps. Ele atende numa sala na Ponta Verde e quase tudo que sai de lá é preto e cinza: traço limpo, sombra no pontilhado e o preto bem fechado.
            </p>
            <p>
              O vermelho ele usa pouco, e é aí que ele pesa. Repara no sangue no rosto da Mikasa ou no corvo do Itachi, lá na galeria.
            </p>
            <p>
              Tem peça grande também. O Gogeta vs Broly do Gaba foram 17 horas de máquina, e ele mesmo disse que foram as mais rápidas da vida. Essa tattoo levou prêmio na Expo Tattoo Milênio.
            </p>
          </div>

          <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
            {sheet.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1.5 bg-obsidian p-4">
                <dt className="label text-muted">{k}</dt>
                <dd className="leading-snug">{v}</dd>
              </div>
            ))}
          </dl>

          <figure className="mt-12">
            {site.authorNote ? (
              <Balloon as="blockquote" shape="box" tail="bottom-left" className="max-w-[40ch] text-lg leading-snug font-medium">
                {site.authorNote}
              </Balloon>
            ) : (
              <div className="max-w-[40ch] rounded-[1.75rem] border-2 border-dashed border-paper/40 px-6 py-5 text-muted">
                <p className="font-medium text-paper">Espaço para um recado do Felps</p>
                <p className="mt-1 text-sm leading-relaxed">Uma ou duas frases dele, do jeito que ele fala: o primeiro personagem que tatuou, ou o que mais curte fazer.</p>
              </div>
            )}
            <figcaption className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
              <span className="text-sm text-muted">Felps, {site.instagram.handle}</span>
              <a href="#orcamento" className="link-quiet inline-flex min-h-11 items-center gap-1.5">
                Manda teu personagem <ArrowRight />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

const faq = [
  ['Quanto custa?', 'Depende do tamanho, do detalhe e do local. Monte o orçamento acima e o valor vem pelo WhatsApp.'],
  ['Posso levar o meu personagem?', 'Sim. Mande a referência da cena ou do personagem; o desenho é adaptado ao seu corpo.'],
  ['Como cuido depois?', 'Lave com sabonete neutro, seque sem esfregar e use a pomada indicada em camada fina. Nada de sol, piscina ou mar até cicatrizar.'],
  ['Onde fica o estúdio?', `${site.address.street}, ${site.address.district}. Seg a sex das 10h às 18h e sábado das 10h às 14h, sempre com hora marcada.`],
  ['Quanto tempo para cicatrizar?', 'A pele costuma fechar em algumas semanas. Se algo parecer fora do normal, mande foto pelo WhatsApp.'],
]

export function Care() {
  return (
    <section id="cuidados" aria-labelledby="cuidados-title" className="border-t border-line">
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
        <Spine n={6} />
        <h2 id="cuidados-title" className="text-section lg:col-span-4">Dúvidas e cuidados</h2>
        <div className="border-t border-line lg:col-span-8">
          {faq.map(([q, a], i) => (
            <details key={q} data-reveal="rise" style={{ '--rv-d': `${i * 60}ms` } as React.CSSProperties} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold tracking-[-0.015em] [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="size-4 shrink-0 text-muted transition-transform duration-200 ease-[var(--ease-out-quint)] group-open:rotate-45" />
              </summary>
              <p className="max-w-[62ch] -mt-1 pb-6 leading-relaxed text-muted">{a}</p>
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
    ['TikTok ' + site.tiktok.handle, site.tiktok.url],
    ['Telegram', site.telegram.url],
    ['Avaliações no Google', site.googleReviews],
  ]
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:pt-28">
        <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:justify-between">
          <div>
            <p data-reveal="cut" className="font-display text-[clamp(4rem,2rem+9vw,10rem)] leading-[0.9] font-extrabold tracking-[-0.02em]">Continua...</p>
            <p data-reveal="rise" style={{ '--rv-d': '120ms' } as React.CSSProperties} className="mt-4 text-xl text-muted">
              {site.agenda.open ? `Agenda de ${site.agenda.label.toLowerCase()} aberta. O próximo capítulo é o seu.` : 'Próximas datas pelo WhatsApp.'}
            </p>
          </div>
          <span aria-hidden data-reveal="stamp" className="hanko shrink-0">FELPS<br />INK</span>
        </div>
        <a href="#orcamento" className="btn btn-primary mt-8 w-full sm:w-auto">
          Montar orçamento
          <ArrowRight />
        </a>

        <div data-reveal="rise" className="mt-20 grid gap-px border border-line bg-line sm:grid-cols-3">
          <address className="flex flex-col gap-3 bg-obsidian p-5 not-italic sm:p-6">
            <p className="label">Estúdio</p>
            <p className="leading-relaxed">
              {site.address.street}<br />
              {site.address.district}<br />
              <span className="text-muted">CEP {site.address.zip}</span>
            </p>
            <a href={site.maps} target="_blank" rel="noreferrer" className="link-quiet mt-auto inline-flex min-h-11 items-center gap-1.5 text-sm">
              Como chegar <ArrowUpRight />
            </a>
          </address>
          <div className="flex flex-col gap-3 bg-obsidian p-5 sm:p-6">
            <p className="label">Horário</p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
              {site.hours.map(([d, h]) => (
                <div key={d} className="contents">
                  <dt className="text-muted">{d}</dt>
                  <dd className="tabular-nums">{h}</dd>
                </div>
              ))}
            </dl>
            <p className="caption mt-auto pt-2">Sessões com hora marcada</p>
          </div>
          <div className="flex flex-col gap-3 bg-obsidian p-5 sm:p-6">
            <p className="label">Contato</p>
            <a href={whatsappLink('Oi, Felps! Vim pelo site.')} target="_blank" rel="noreferrer" className="text-lg tabular-nums underline-offset-4 hover:underline">
              WhatsApp {site.phone}
            </a>
            <p className="text-sm leading-relaxed text-muted">Para orçamento, use o formulário acima: a mensagem já sai com estilo, local e tamanho.</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-baseline md:justify-between">
          <p className="caption">Felps Ink · Anime tattoo · {site.city}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-0 text-sm sm:gap-y-2">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noreferrer" className="link-quiet inline-flex min-h-11 items-center no-underline hover:underline sm:min-h-0">{label}</a></li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-sm text-muted">
          Desenvolvido por{' '}
          <a href="https://alexon.dev" target="_blank" rel="noopener" className="credit inline-flex min-h-11 items-center gap-1 font-medium text-paper/70 sm:min-h-0">
            AlexOn Dev
            <ArrowUpRight />
          </a>
        </p>
      </div>
    </footer>
  )
}

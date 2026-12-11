import { useEffect } from 'react'

/**
 * Revelações no scroll para tudo que tiver `data-reveal` (panel, cut, rise, pop, stamp).
 * Um único IntersectionObserver para a página toda. Só esconde o que ainda está abaixo
 * da dobra quando aparece; o que já está na tela fica parado (sem piscar, sem atrasar o clique).
 * Cada elemento anima uma vez. Com movimento reduzido nada é escondido.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.setAttribute('data-rv', 'in')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )

    const seen = new WeakSet<Element>()
    const scan = () => {
      // Títulos de seção ganham o corte de lâmina sem precisar marcar um a um.
      document.querySelectorAll<HTMLElement>('main section h2:not([data-reveal])').forEach((h) => { h.dataset.reveal = 'cut' })
      document.querySelectorAll<HTMLElement>('main section h2 + p:not([data-reveal])').forEach((p) => {
        p.dataset.reveal = 'rise'
        p.style.setProperty('--rv-d', '90ms')
      })
      const fold = window.innerHeight * 0.92
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        if (el.getBoundingClientRect().top < fold) return
        el.setAttribute('data-rv', 'out')
        io.observe(el)
      })
    }

    scan()
    // "Ver mais" e filtros da galeria montam elementos novos: varre de novo.
    const mo = new MutationObserver(scan)
    mo.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { ArrowRight } from './Icons'

/**
 * Barra de orçamento fixa no rodapé do celular: aparece depois da capa
 * e some quando o próprio orçamento (ou o rodapé) está na tela.
 */
export function Dock() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('topo')
    const targets = [document.getElementById('orcamento'), document.querySelector('footer')].filter(Boolean) as Element[]
    if (!hero || !('IntersectionObserver' in window)) return
    let heroVisible = true
    const targetVisible = new Set<Element>()
    const update = () => setShown(!heroVisible && targetVisible.size === 0)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting
        else if (e.isIntersecting) targetVisible.add(e.target)
        else targetVisible.delete(e.target)
      }
      update()
    })
    io.observe(hero)
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  return (
    <div
      data-shown={shown}
      aria-hidden={!shown}
      className="dock fixed inset-x-0 bottom-0 z-30 border-t border-line bg-obsidian px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="flex items-center gap-3">
        {site.agenda.open && (
          <p className="label flex min-w-0 flex-1 items-center gap-2 text-muted">
            <span aria-hidden className="status-dot" />
            <span className="truncate">{site.agenda.label} aberto</span>
          </p>
        )}
        <a href="#orcamento" tabIndex={shown ? 0 : -1} className={`btn btn-primary shrink-0 ${site.agenda.open ? '' : 'flex-1'}`}>
          Montar orçamento
          <ArrowRight />
        </a>
      </div>
    </div>
  )
}

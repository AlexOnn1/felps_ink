import { useEffect, useRef, useState } from 'react'

/** Marca o elemento como escondido até entrar na tela, uma única vez. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight) return // já visível: sem animação
    setHidden(true)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHidden(false)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return { ref, hidden }
}

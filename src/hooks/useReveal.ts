import { useEffect, type CSSProperties } from 'react'

/** Marca um elemento para aparecer quando entrar na tela. `delay` cria a cascata entre irmãos. */
export function reveal(delay = 0) {
  return { 'data-reveal': '', style: { '--d': `${delay}ms` } as CSSProperties }
}

/*
  Um único observador para a página toda: quando um [data-reveal] entra na tela, ganha [data-shown]
  e o CSS faz a entrada. Só acontece uma vez por elemento.
  `dep` (o idioma) refaz a observação, porque trocar de idioma recria parte dos elementos.
*/
export function useReveal(dep: unknown) {
  useEffect(() => {
    const pending = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')]
    const show = (el: Element) => el.setAttribute('data-shown', '')

    if (typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pending.forEach(show)
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          show(e.target)
          io.unobserve(e.target)
        }),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    pending.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

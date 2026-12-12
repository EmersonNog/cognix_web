import { useLayoutEffect, type CSSProperties } from 'react'

type SrProps = {
  'data-sr': '' | 'pop'
  style: CSSProperties
}

/**
 * Marca um alvo de entrada ao rolar. `index` escalona a entrada (70 ms por item, até 5).
 * Se o elemento já tem `style`, combine: `style={{ ...sr(i).style, ...outro }}`.
 */
export function sr(index = 0, variant: '' | 'pop' = ''): SrProps {
  return {
    'data-sr': variant,
    style: { '--cx-d': `${Math.min(index, 5) * 70}ms` } as CSSProperties,
  }
}

/** Liga as entradas da página inteira; os alvos são os elementos com `sr(i)`. */
export function useScrollReveal() {
  // Layout effect: a classe entra antes da primeira pintura (sem piscar o conteúdo).
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      return
    }

    const root = document.documentElement
    root.classList.add('cx-sr-on')

    const targets = Array.from(document.querySelectorAll('[data-sr]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-sr-in', '')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    targets.forEach((t) => io.observe(t))

    // Rolagem rápida ou aba em segundo plano: entra tudo que já passou pela tela.
    const catchUp = (limit: number) => {
      for (const el of document.querySelectorAll('[data-sr]:not([data-sr-in])')) {
        if (el.getBoundingClientRect().top < limit) {
          el.setAttribute('data-sr-in', '')
        }
      }
    }
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        ticking = false
        catchUp(window.innerHeight * 0.94)
      })
    }
    const safety = window.setTimeout(() => catchUp(window.innerHeight), 4000)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      io.disconnect()
      window.clearTimeout(safety)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      root.classList.remove('cx-sr-on')
    }
  }, [])
}

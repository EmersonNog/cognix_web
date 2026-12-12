import { useEffect, useRef, useState } from 'react'

import { cn } from '@/app/view/lp/ui/cn'

// Navegação lateral pelas seções da LP (ordem da página).
const SECTION_LABELS: [id: string, label: string][] = [
  ['hero', 'Início'],
  ['economia', 'Horas × acertos'],
  ['modelos', '17 matérias'],
  ['agente', 'Professores por voz'],
  ['whatsapp', 'Trilha'],
  ['calculadora', 'Calculadora'],
  ['integracoes', 'Modos de estudo'],
  ['imagens', 'Desempenho'],
  ['mapa-mental', 'Mapa mental'],
  ['videos', 'Provas 2010–2026'],
  ['funcionalidades', 'Tudo o que cai'],
  ['areas', 'Plano de estudos'],
  ['oferta', 'Planos'],
  ['garantia', 'Teste grátis'],
  ['prova-social', 'Conte acertos'],
  ['diagnostico', 'Diagnóstico'],
  ['comparativo', 'Questões × aula'],
  ['contagem', 'Contagem'],
  ['cta-final', 'Baixe o app'],
  ['faq', 'Dúvidas'],
]
const SECTIONS = SECTION_LABELS.map(([id, label]) => ({ id, label }))

/**
 * Barra de progresso, pontos de navegação por seção e parallax do hero.
 * Parallax: dentro de #hero, marque `data-parallax="tile"` (arco de capas, em ordem),
 * `"phone"` e `"flo"` (cards flutuantes). Esses elementos não podem usar `translate` no style do React.
 */
export function ScrollLayer() {
  const barRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(-1)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const secEls = SECTIONS.map((s) => document.getElementById(s.id))
    const hero = document.getElementById('hero')
    const tiles = hero ? Array.from(hero.querySelectorAll<HTMLElement>('[data-parallax="tile"]')) : []
    const phone = hero?.querySelector<HTMLElement>('[data-parallax="phone"]')
    const flos = hero ? Array.from(hero.querySelectorAll<HTMLElement>('[data-parallax="flo"]')) : []
    const doc = document.documentElement
    let ticking = false

    const frame = () => {
      ticking = false
      const y = window.scrollY
      const max = doc.scrollHeight - window.innerHeight
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      }

      if (!reduce && hero && y < hero.offsetHeight * 1.2) {
        const mid = (tiles.length - 1) / 2
        tiles.forEach((t, i) => {
          const k = (i - mid) / mid // -1..1
          t.style.translate = `${k * y * 0.08}px ${-y * (0.18 + Math.abs(k) * 0.12)}px`
        })
        if (phone) phone.style.translate = `0 ${-y * 0.06}px`
        flos.forEach((f, i) => {
          f.style.translate = `0 ${-y * (0.1 + i * 0.05)}px`
        })
      }

      // Seção ativa = a que cruza 40% da altura da tela.
      const line = window.innerHeight * 0.4
      setActive(
        secEls.findLastIndex((s) => {
          if (!s) return false
          const r = s.getBoundingClientRect()
          return r.top <= line && r.bottom > line
        }),
      )
      setVisible(y > window.innerHeight * 0.6)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(frame)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const goTo = (id: string) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-1 origin-[0_50%] bg-lime shadow-[0_0_12px_rgba(198,255,0,.7)] [transform:scaleX(0)]"
      />
      <nav
        aria-label="Seções da página"
        className={cn(
          'fixed top-1/2 right-[18px] z-[60] flex translate-x-3 -translate-y-1/2 flex-col gap-2.5 opacity-0 transition-[opacity,translate] duration-300 max-[1100px]:hidden',
          visible ? 'pointer-events-auto translate-x-0 opacity-100' : 'pointer-events-none',
        )}
      >
        {SECTIONS.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => {
              e.preventDefault()
              goTo(s.id)
            }}
            className="group flex h-3.5 items-center justify-end gap-2.5"
          >
            <span
              className={cn(
                'pointer-events-none translate-x-1.5 rounded-full bg-ink px-2.5 py-1 text-[12px] font-bold whitespace-nowrap text-on-dark opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100',
                i === active && 'translate-x-0',
              )}
            >
              {s.label}
            </span>
            <i
              className={cn(
                'size-2 flex-none rounded-full border-2 border-transparent bg-ink/25 transition-all duration-200 group-hover:bg-ink',
                i === active && 'size-3 border-ink bg-lime group-hover:bg-lime',
              )}
            />
          </a>
        ))}
      </nav>
    </>
  )
}

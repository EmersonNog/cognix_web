import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import flashcards from '@/assets/lp/cognix/covers/flashcards.jpg'
import multiplayer from '@/assets/lp/cognix/covers/multiplayer.jpg'
import pomodoro from '@/assets/lp/cognix/covers/pomodoro.jpg'
import professora from '@/assets/lp/cognix/covers/professora.jpg'
import questoes from '@/assets/lp/cognix/covers/questoes.jpg'
import icon from '@/assets/lp/cognix/icon.png'
import { sr } from '@/app/controller/lp/useScrollReveal'
import { Button } from '@/app/view/lp/ui/Button'
import { eyebrow, hl } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

import './IntegracoesSection.css'

type Tile = {
  label: string
  desc: string
  x: number
  y: number
  d: string
  r: string
  /** Some entre 981 e 1200px (antigo data-far). */
  far?: boolean
  img?: string
  svg?: ReactNode
}

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const TILES: Tile[] = [
  { label: 'Questões', desc: 'Por área e por assunto, com gabarito na hora e dica em cada questão.', x: -440, y: 10, d: '0s', r: '-6deg', img: questoes },
  { label: 'Professores', desc: 'Cog e Nix, por voz: explicar um tema, fazer uma pergunta ou revisar seus erros.', x: -560, y: 250, d: '-2s', r: '5deg', far: true, img: professora },
  { label: 'Flashcards', desc: 'Revise no seu ritmo: crie seus cartões e toque para virar.', x: -400, y: 290, d: '-4s', r: '-3deg', img: flashcards },
  { label: 'Multiplayer', desc: 'Ao vivo com amigos: entre pelo PIN da sala e dispute o ranking.', x: 440, y: 10, d: '-1s', r: '6deg', img: multiplayer },
  { label: 'Pomodoro', desc: 'Foco e pausa, com sons de fundo para manter a concentração.', x: 585, y: 150, d: '-3s', r: '-5deg', far: true, img: pomodoro },
  {
    label: 'Mapa mental',
    desc: 'Por matéria: conceitos centrais, aplicações, padrões de questão e pontos de revisão.',
    x: 420,
    y: 290,
    d: '-5s',
    r: '4deg',
    svg: (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="3" />
        <circle cx="4.5" cy="5" r="2" />
        <circle cx="19.5" cy="5" r="2" />
        <circle cx="4.5" cy="19" r="2" />
        <circle cx="19.5" cy="19" r="2" />
        <path d="M6 6.4l3.8 3.8M18 6.4l-3.8 3.8M6 17.6l3.8-3.8M18 17.6l-3.8-3.8" />
      </svg>
    ),
  },
  {
    label: 'Chat com IA',
    desc: 'Pergunte ao Cognix: explicar matéria, resolver questão, revisar para prova ou tirar dúvida.',
    x: -590,
    y: 110,
    d: '-6s',
    r: '4deg',
    far: true,
    svg: (
      <svg {...svgProps}>
        <path d="M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12z" />
        <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
      </svg>
    ),
  },
]

const CHIPS = ['Explicar matéria', 'Resolver questão', 'Revisar para prova', 'Tirar dúvida'] as const
const CMDS = [
  'Me explica a diferença entre prescrição e decadência no Direito Civil.',
  'Resolve essa questão de Ética passo a passo e me diz por que a B está errada.',
  'Monta uma revisão de Constitucional para eu fazer antes da prova.',
  'Advogado pode anunciar os serviços nas redes sociais?',
]

const imHover =
  'group-hover:scale-[1.08] group-hover:shadow-[0_0_0_3px_var(--color-lime),0_0_0_5px_var(--color-ink),0_20px_36px_-16px_rgba(27,29,31,.55)] group-focus-visible:scale-[1.08] group-focus-visible:shadow-[0_0_0_3px_var(--color-lime),0_0_0_5px_var(--color-ink),0_20px_36px_-16px_rgba(27,29,31,.55)] group-aria-expanded:scale-[1.08] group-aria-expanded:shadow-[0_0_0_3px_var(--color-lime),0_0_0_5px_var(--color-ink),0_20px_36px_-16px_rgba(27,29,31,.55)] group-active:scale-[1.01]'

export function IntegracoesSection() {
  const fileiraRef = useRef<HTMLDivElement>(null)
  const popRef = useRef<HTMLDivElement>(null)
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [open, setOpen] = useState<number | null>(null)
  const [popPos, setPopPos] = useState<{ left: number; top: number } | null>(null)

  const close = (focusBack: boolean) => {
    if (open !== null && focusBack) tileRefs.current[open]?.focus()
    setOpen(null)
  }

  // Posiciona o balão sob o modo aberto, preso às bordas da fileira.
  useLayoutEffect(() => {
    if (open === null) return
    const fileira = fileiraRef.current
    const tile = tileRefs.current[open]
    const pop = popRef.current
    if (!fileira || !tile || !pop) return
    const fr = fileira.getBoundingClientRect()
    const tr = tile.getBoundingClientRect()
    const pw = pop.offsetWidth
    const left = Math.max(8, Math.min(tr.left - fr.left + tr.width / 2 - pw / 2, fr.width - pw - 8))
    setPopPos({ left, top: tr.bottom - fr.top + 10 })
  }, [open])

  // Fecha com clique fora, Esc ou redimensionamento.
  useEffect(() => {
    if (open === null) return
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element
      if (!popRef.current?.contains(t) && !t.closest?.('#integracoes [data-ig-tile]')) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        tileRefs.current[open]?.focus()
        setOpen(null)
      }
    }
    const onResize = () => setOpen(null)
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  /* Pergunte ao Cognix: digita o comando e avança sozinho até o primeiro clique num chip. */
  const [play, setPlay] = useState({ idx: 0, auto: true, run: 0 })
  const [typed, setTyped] = useState('')
  useEffect(() => {
    const c = CMDS[play.idx]
    let i = 0
    let timer = 0
    const type = () => {
      setTyped(c.slice(0, ++i))
      if (i < c.length) {
        timer = window.setTimeout(type, 28)
        return
      }
      if (play.auto) timer = window.setTimeout(() => setPlay((p) => ({ ...p, idx: (p.idx + 1) % CMDS.length })), 2600)
    }
    type()
    return () => window.clearTimeout(timer)
  }, [play])

  return (
    <section
      id="integracoes"
      aria-labelledby="integracoes-title"
      className="relative overflow-hidden bg-paper pt-[72px] pb-[84px] text-ink"
    >
      <div ref={fileiraRef} className="relative mx-auto min-h-[330px] max-w-[760px] max-[980px]:min-h-0" {...sr(0)}>
        <div className="relative z-[1] mx-auto max-w-[640px] px-4 text-center">
          <p className={eyebrow}>Modos de treino</p>
          <h2
            id="integracoes-title"
            className="font-display text-[52px] leading-[1.14] font-normal tracking-[-.035em] max-[620px]:text-[34px]"
          >
            Estude do jeito que <span className={hl}>preferir.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[540px] text-[20px] leading-[1.55] text-muted max-[620px]:text-[17px]">
            Questões, professores por voz, flashcards, partidas ao vivo com amigos, pomodoro, mapa mental e chat com IA.
            Tudo dentro do mesmo app.
          </p>
        </div>
        <div className="max-[980px]:mx-auto max-[980px]:mt-[30px] max-[980px]:flex max-[980px]:max-w-[560px] max-[980px]:flex-wrap max-[980px]:justify-center max-[980px]:gap-x-2.5 max-[980px]:gap-y-3.5 max-[980px]:px-4">
          {TILES.map((t, n) => (
            <button
              key={t.label}
              ref={(el) => {
                tileRefs.current[n] = el
              }}
              type="button"
              data-ig-tile
              data-far={t.far ? '' : undefined}
              data-desc={t.desc}
              aria-expanded={open === n}
              aria-controls="ig-pop"
              onClick={() => setOpen((o) => (o === n ? null : n))}
              style={{ '--x': t.x, '--y': t.y, '--d': t.d, '--r': t.r } as CSSProperties}
              className={cn(
                'group absolute top-[calc(var(--y)*1px-48px)] left-[calc(50%+var(--x)*1px-48px)] z-[2] w-24 cursor-pointer p-0 text-center animate-[integracoes-float_7s_ease-in-out_infinite] [animation-delay:var(--d)] hover:[animation-play-state:paused] focus-visible:outline-none focus-within:[animation-play-state:paused] aria-expanded:[animation-play-state:paused]',
                'max-[980px]:static max-[980px]:block max-[980px]:w-[84px] max-[980px]:animate-none',
                t.far && 'max-[1200px]:hidden max-[980px]:block',
              )}
            >
              <span
                className={cn(
                  'block size-24 rotate-(--r) overflow-hidden rounded-[20px] border-3 border-white bg-white shadow-[0_18px_34px_-16px_rgba(27,29,31,.5),0_0_0_1px_rgba(27,29,31,.06)] transition-[scale,box-shadow] duration-200 max-[980px]:mx-auto max-[980px]:size-[72px] max-[980px]:rotate-0 max-[980px]:rounded-[16px]',
                  t.svg &&
                    'grid place-items-center border-2 border-ink bg-lime [&_svg]:size-10 max-[980px]:[&_svg]:size-[30px]',
                  imHover,
                )}
              >
                {t.img ? (
                  <img src={t.img} alt="" className="size-full rounded-[16px] object-cover max-[980px]:rounded-[13px]" />
                ) : (
                  t.svg
                )}
              </span>
              <b className="mt-2.5 inline-block rounded-full bg-ink px-2.5 py-1 text-[12px] font-bold whitespace-nowrap text-on-dark max-[980px]:px-2 max-[980px]:py-[3px] max-[980px]:text-[10.5px]">
                {t.label}
              </b>
            </button>
          ))}
        </div>
        <div
          ref={popRef}
          id="ig-pop"
          role="dialog"
          aria-modal="false"
          aria-labelledby="ig-pop-t"
          hidden={open === null}
          style={popPos ?? undefined}
          className="absolute z-20 w-[260px] animate-[integracoes-pop_.2s_ease] rounded-[18px] border-2 border-ink bg-white px-4 pt-4 pb-3.5 text-left shadow-[0_24px_50px_-20px_rgba(27,29,31,.55)] max-[620px]:w-[calc(100%-32px)] max-[620px]:max-w-[340px]"
        >
          <button
            type="button"
            aria-label="Fechar"
            onClick={() => close(true)}
            className="absolute top-2.5 right-2.5 grid size-7 cursor-pointer place-items-center rounded-full hover:bg-paper focus-visible:outline-2 focus-visible:outline-ink"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="size-3.5">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <h3 id="ig-pop-t" data-pop-t className="pr-7 font-display text-[20px] font-normal tracking-[-.02em]">
            {open !== null && TILES[open].label}
          </h3>
          <p data-pop-d className="mt-1.5 text-[14px] leading-[1.45] text-muted">
            {open !== null && TILES[open].desc}
          </p>
          <Button
            href="#oferta"
            checkout
            className="mt-3 w-full px-4 py-[11px] text-[14px] font-extrabold shadow-[inset_0_0_0_2px_var(--color-ink)]"
          >
            Quero esse modo
          </Button>
        </div>
      </div>

      <div className="relative mx-auto mt-11 max-w-[620px] px-4" {...sr(1)}>
        <span className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,255,0,.6),rgba(198,255,0,0))]" />
        <div className="relative rounded-[24px] border-2 border-ink bg-white pt-[18px] pr-[18px] pb-3.5 pl-5 text-left text-muted shadow-[0_24px_50px_-26px_rgba(27,29,31,.55)]">
          <p className="mt-2.5 flex items-center gap-2 text-[12px] font-extrabold tracking-[.12em] text-muted uppercase">
            <img src={icon} alt="" className="size-[22px] rounded-[6px]" />
            Pergunte ao Cognix
          </p>
          <p
            data-q
            aria-live="polite"
            className="mt-3 min-h-[52px] text-[18px] leading-[1.45] font-semibold after:ml-0.5 after:inline-block after:h-[18px] after:w-0.5 after:animate-[integracoes-blink_1s_steps(1)_infinite] after:bg-ink after:align-[-3px] after:content-[''] max-[620px]:text-[15.5px]"
          >
            {typed}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {CHIPS.map((label, n) => (
              <button
                key={label}
                type="button"
                data-chip
                aria-pressed={play.idx === n}
                onClick={() => setPlay((p) => ({ idx: n, auto: false, run: p.run + 1 }))}
                className="cursor-pointer rounded-full border border-[#D9DBD5] bg-white px-[13px] py-[7px] font-[inherit] text-[13px] font-bold text-muted transition-[background-color,color,border-color] duration-[250ms] hover:-translate-y-px hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-px aria-pressed:border-ink aria-pressed:bg-lime aria-pressed:text-ink max-[620px]:px-2.5 max-[620px]:py-1.5 max-[620px]:text-[12px]"
              >
                {label}
              </button>
            ))}
            <span className="ml-auto grid size-10 place-items-center rounded-full bg-ink text-lime" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="size-[17px]">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import { Button } from '@/app/view/lp/ui/Button'
import { cn } from '@/app/view/lp/ui/cn'
import { eyebrow, h2, hl, lead } from '@/app/view/lp/ui/classes'
import administrativo from '@/assets/lp/cognix/covers/direito_administrativo.jpg'
import ambiental from '@/assets/lp/cognix/covers/direito_ambiental.jpg'
import civil from '@/assets/lp/cognix/covers/direito_civil.jpg'
import constitucional from '@/assets/lp/cognix/covers/direito_constitucional.jpg'
import consumidor from '@/assets/lp/cognix/covers/direito_do_consumidor.jpg'
import trabalho from '@/assets/lp/cognix/covers/direito_do_trabalho.jpg'
import empresarial from '@/assets/lp/cognix/covers/direito_empresarial.jpg'
import internacional from '@/assets/lp/cognix/covers/direito_internacional.jpg'
import penal from '@/assets/lp/cognix/covers/direito_penal.jpg'
import processualCivil from '@/assets/lp/cognix/covers/direito_processual_civil.jpg'
import processualTrabalho from '@/assets/lp/cognix/covers/direito_processual_do_trabalho.jpg'
import processualPenal from '@/assets/lp/cognix/covers/direito_processual_penal.jpg'
import tributario from '@/assets/lp/cognix/covers/direito_tributario.jpg'
import humanos from '@/assets/lp/cognix/covers/direitos_humanos.jpg'
import eca from '@/assets/lp/cognix/covers/eca.jpg'
import etica from '@/assets/lp/cognix/covers/etica_profissional.jpg'
import filosofia from '@/assets/lp/cognix/covers/filosofia_do_direito.jpg'

type Materia = { slug: string; nome: string; capa: string; d: string; questoes?: number }

const MATERIAS: readonly Materia[] = [
  { slug: 'etica_profissional', nome: 'Ética Profissional', capa: etica, questoes: 150, d: 'Estatuto da Advocacia, Regulamento Geral e Código de Ética e Disciplina da OAB.' },
  { slug: 'direito_constitucional', nome: 'Direito Constitucional', capa: constitucional, questoes: 334, d: 'Constituição, direitos fundamentais, organização do Estado e controle de constitucionalidade.' },
  { slug: 'direito_civil', nome: 'Direito Civil', capa: civil, questoes: 313, d: 'Parte geral, obrigações, contratos, responsabilidade civil, família e sucessões.' },
  { slug: 'direito_administrativo', nome: 'Direito Administrativo', capa: administrativo, questoes: 196, d: 'Princípios, atos administrativos, licitações, contratos e servidores públicos.' },
  { slug: 'direito_penal', nome: 'Direito Penal', capa: penal, questoes: 228, d: 'Teoria do crime, penas e crimes em espécie.' },
  { slug: 'direito_processual_penal', nome: 'Direito Processual Penal', capa: processualPenal, d: 'Inquérito, ação penal, provas, prisões e recursos.' },
  { slug: 'direito_processual_civil', nome: 'Direito Processual Civil', capa: processualCivil, d: 'Procedimento comum, tutelas provisórias, sentença, recursos e execução.' },
  { slug: 'direito_do_trabalho', nome: 'Direito do Trabalho', capa: trabalho, d: 'Contrato de trabalho, jornada, remuneração e rescisão.' },
  { slug: 'direito_processual_do_trabalho', nome: 'Direito Processual do Trabalho', capa: processualTrabalho, d: 'Reclamação trabalhista, audiência, recursos e execução na Justiça do Trabalho.' },
  { slug: 'direito_empresarial', nome: 'Direito Empresarial', capa: empresarial, d: 'Empresário, sociedades, títulos de crédito, falência e recuperação.' },
  { slug: 'direito_tributario', nome: 'Direito Tributário', capa: tributario, d: 'Tributos, competência tributária, limitações ao poder de tributar e crédito tributário.' },
  { slug: 'direito_do_consumidor', nome: 'Direito do Consumidor', capa: consumidor, d: 'Relações de consumo, responsabilidade do fornecedor e práticas abusivas.' },
  { slug: 'direito_ambiental', nome: 'Direito Ambiental', capa: ambiental, questoes: 92, d: 'Princípios, licenciamento, responsabilidade e proteção do meio ambiente.' },
  { slug: 'eca', nome: 'ECA', capa: eca, d: 'Estatuto da Criança e do Adolescente: proteção integral, medidas e atos infracionais.' },
  { slug: 'direitos_humanos', nome: 'Direitos Humanos', capa: humanos, d: 'Sistemas de proteção, tratados e direitos humanos na Constituição.' },
  { slug: 'direito_internacional', nome: 'Direito Internacional', capa: internacional, d: 'Direito internacional público e privado: tratados, nacionalidade e cooperação.' },
  { slug: 'filosofia_do_direito', nome: 'Filosofia do Direito', capa: filosofia, d: 'Correntes do pensamento jurídico, justiça e interpretação do Direito.' },
]

const N = MATERIAS.length
// Deslocamento, escala e véu por distância do card ativo (0..5)
const X = [0, 196, 362, 504, 626, 730]
const S = [1, 0.86, 0.74, 0.64, 0.56, 0.5]
const V = [0, 0.18, 0.36, 0.52, 0.66, 0.8]
const AUTOPLAY_MS = 3200

const setaCls =
  'absolute top-1/2 z-30 -mt-[23px] grid size-[46px] place-items-center rounded-full bg-ink text-on-dark transition-[translate,scale,background-color] duration-[180ms] hover:-translate-y-0.5 hover:bg-black active:translate-y-px active:scale-[.96]'

export function ModelosSection() {
  const [active, setActive] = useState(2)
  const [width, setWidth] = useState(0)
  const [dragDx, setDragDx] = useState(0)
  const [dragging, setDragging] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const cfRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const paused = useRef(false)
  const drag = useRef<{ x0: number | null; moved: boolean; pid: number | null }>({
    x0: null,
    moved: false,
    pid: null,
  })

  const go = useCallback((n: number) => setActive(((n % N) + N) % N), [])
  const auto = useCallback(() => {
    window.clearInterval(timer.current)
    if (!paused.current) {
      timer.current = window.setInterval(() => setActive((a) => (a + 1) % N), AUTOPLAY_MS)
    }
  }, [])
  const pause = useCallback(() => {
    paused.current = true
    window.clearInterval(timer.current)
  }, [])
  const resume = useCallback(() => {
    paused.current = false
    auto()
  }, [auto])

  // Largura do palco (layout responsivo do carrossel)
  useLayoutEffect(() => {
    const measure = () => setWidth(stageRef.current?.clientWidth ?? 0)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    auto()
    // Vindo do hero: seleciona a matéria
    const onSubject = (e: Event) => {
      const slug = (e as CustomEvent<{ slug?: string }>).detail?.slug
      const i = MATERIAS.findIndex((m) => m.slug === slug)
      if (i >= 0) {
        go(i)
        auto()
      }
    }
    window.addEventListener('cognix:subject', onSubject)
    return () => {
      window.clearInterval(timer.current)
      window.removeEventListener('cognix:subject', onSubject)
    }
  }, [auto, go])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest('button, a')) return
    drag.current = { x0: e.clientX, moved: false, pid: e.pointerId }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (d.x0 === null || e.pointerId !== d.pid) return
    const dx = e.clientX - d.x0
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      setDragging(true)
      try {
        stageRef.current?.setPointerCapture(e.pointerId)
      } catch {
        // ponteiro já liberado
      }
      pause()
    }
    if (d.moved) setDragDx(dx * 0.6)
  }
  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (d.x0 === null) return
    const dx = e.clientX - d.x0
    setDragging(false)
    setDragDx(0)
    if (d.moved) {
      if (dx < -50) go(active + 1)
      else if (dx > 50) go(active - 1)
      if (e.pointerType !== 'mouse') resume()
    }
    d.x0 = null
  }

  const f = Math.min(1, width / 1440) * (width < 620 ? 1.3 : 1)
  const sc = width < 620 ? 0.82 : 1
  const atual = MATERIAS[active]

  return (
    <section
      id="modelos"
      aria-labelledby="modelos-title"
      className="relative overflow-hidden bg-paper pt-16 pb-[72px] text-ink"
    >
      <div {...sr(0)} className="mx-auto max-w-[940px] px-6 text-center">
        <p className={eyebrow}>Matérias</p>
        <h2
          id="modelos-title"
          className={cn(h2, 'text-[52px] leading-[1.04] tracking-[-.035em] max-[620px]:text-[34px]')}
        >
          <span className={hl}>17 matérias</span> do Exame de Ordem
        </h2>
        <p
          className={cn(
            lead,
            'mx-auto mt-[18px] max-w-[580px] text-[20px] leading-[1.55] max-[620px]:text-[17px]',
          )}
        >
          Todas as matérias da 1ª fase, de Ética a Processo Penal, cada uma com a sua capa e as suas
          questões.
        </p>
      </div>

      <div
        {...sr(1)}
        ref={cfRef}
        className="relative mt-[30px]"
        onFocus={pause}
        onBlur={(e) => {
          if (!cfRef.current?.contains(e.relatedTarget as Node | null)) resume()
        }}
      >
        <span className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,255,0,.7),rgba(198,255,0,0))]" />
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Matérias do Exame de Ordem. Use as setas do teclado para navegar."
          className="relative h-[380px] touch-pan-y select-none focus-visible:rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-ink max-[620px]:h-[330px]"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onKeyDown={(e) => {
            const alvo =
              e.key === 'ArrowLeft' ? active - 1
              : e.key === 'ArrowRight' ? active + 1
              : e.key === 'Home' ? 0
              : e.key === 'End' ? N - 1
              : null
            if (alvo === null) return
            e.preventDefault()
            go(alvo)
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        >
          {MATERIAS.map((m, i) => {
            let d = i - active
            if (d > N / 2) d -= N
            if (d < -N / 2) d += N
            const longe = Math.abs(d) > 5
            const a = Math.min(Math.abs(d), 5)
            const on = a === 0
            return (
              <div
                key={m.slug}
                data-slug={m.slug}
                data-d={m.d}
                onClick={() => {
                  if (drag.current.moved) {
                    drag.current.moved = false
                    return
                  }
                  go(i)
                  auto()
                }}
                style={{
                  transform: `translateX(${Math.sign(d) * X[a] * f + dragDx}px) scale(${S[a] * sc})`,
                  opacity: longe ? 0 : 1,
                  zIndex: 20 - a,
                }}
                className={cn(
                  // p-7 vinha da classe global .card
                  'absolute top-1/2 left-1/2 -mt-40 -ml-[120px] h-80 w-60 cursor-pointer overflow-hidden rounded-[22px] border-4 border-white bg-white p-7 shadow-[0_24px_50px_-24px_rgba(27,29,31,.55)] after:absolute after:inset-0 after:rounded-[18px] after:bg-[linear-gradient(180deg,rgba(0,0,0,0)_40%,rgba(0,0,0,.78))] after:content-[""]',
                  dragging ? '[transition:none]' : '[transition:transform_.55s_cubic-bezier(.2,.7,.2,1),opacity_.4s]',
                  on && 'cursor-default shadow-[0_34px_70px_-26px_rgba(27,29,31,.7)]',
                )}
              >
                <img
                  src={m.capa}
                  alt=""
                  draggable={false}
                  className="pointer-events-none size-full rounded-[18px] object-cover"
                />
                <div className="absolute right-3.5 bottom-[30px] left-4 z-[1] text-white">
                  <b className="block font-serif text-[19px] leading-[1.12] font-bold tracking-[.02em] uppercase">
                    {m.nome}
                  </b>
                  {m.questoes !== undefined && (
                    <small className="mt-[5px] block text-[12.5px] font-semibold opacity-[.92]">
                      {m.questoes} questões
                    </small>
                  )}
                </div>
                <span
                  className="pointer-events-none absolute inset-0 z-[2] bg-paper transition-opacity duration-500"
                  style={{ opacity: V[a] }}
                />
              </div>
            )
          })}

          <button
            type="button"
            aria-label="Matéria anterior"
            className={cn(setaCls, 'left-[calc(50%-150px)] max-[620px]:left-2')}
            onClick={() => {
              go(active - 1)
              auto()
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <Button
            href="#oferta"
            checkout
            className="absolute top-[calc(50%+160px)] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 px-[18px] py-[11px] text-[13.5px] font-extrabold whitespace-nowrap shadow-[inset_0_0_0_2px_var(--color-ink),0_10px_24px_-10px_rgba(27,29,31,.5)] hover:translate-y-[calc(-50%-2px)] active:translate-y-[calc(-50%+1px)] max-[620px]:top-[calc(50%+131px)] max-[620px]:px-3.5 max-[620px]:py-2.5 max-[620px]:text-[12.5px]"
          >
            Treinar {atual.nome}
          </Button>
          <button
            type="button"
            aria-label="Próxima matéria"
            className={cn(setaCls, 'left-[calc(50%+104px)] max-[620px]:right-2 max-[620px]:left-auto')}
            onClick={() => {
              go(active + 1)
              auto()
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
        <p
          aria-live="polite"
          className="mx-auto mt-[18px] min-h-14 max-w-[700px] px-6 text-center text-[18px] leading-[1.5] text-muted max-[620px]:text-[16px]"
        >
          <b className="text-ink">{atual.nome}:</b> {atual.d}
        </p>
        <p className="mt-2.5 text-center text-[13px] font-bold tracking-[.12em] text-dim">
          {active + 1} / {N}
        </p>
        <div
          role="group"
          aria-label="Escolher matéria"
          className="mx-auto mt-4 flex max-w-[420px] flex-wrap justify-center gap-1.5 px-4"
        >
          {MATERIAS.map((m, i) => (
            <button
              key={m.slug}
              type="button"
              aria-label={m.nome}
              aria-current={i === active ? 'true' : 'false'}
              onClick={() => {
                go(i)
                auto()
              }}
              className="h-2.5 w-2.5 rounded-full bg-[#C9CBC5] p-0 transition-[width,background-color] duration-250 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink aria-[current=true]:w-7 aria-[current=true]:bg-ink"
            />
          ))}
        </div>
        <p className="mt-2.5 text-center text-[12px] text-dim max-[620px]:hidden">
          Arraste, use as setas do teclado ou toque numa capa.
        </p>
      </div>
    </section>
  )
}

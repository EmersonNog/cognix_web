import { useEffect, useRef, useState } from 'react'

import icon from '@/assets/lp/cognix/icon.png'
import { sr } from '@/app/controller/lp/useScrollReveal'
import { brl, LP_EXAM_START, LP_OFFER } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { container, eyebrow, h2, hl, lead, section } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

type CalcKey = 'dpw' | 'goal' | 'mpq'
type Opt = { v: number; label: string }

const DPW: Opt[] = [3, 4, 5, 6, 7].map((v) => ({ v, label: String(v) }))
const GOAL: Opt[] = [
  { v: 2600, label: 'Todas as 2.600' },
  { v: 1300, label: 'Metade (1.300)' },
  { v: 650, label: 'Só as matérias fracas (650)' },
]
const MPQ: Opt[] = [2, 3, 4].map((v) => ({ v, label: `${v} min` }))

const daysLeft = () => Math.max(0, Math.ceil((LP_EXAM_START.getTime() - Date.now()) / 86400000))
const fmt = (n: number) => Math.round(n).toLocaleString('pt-BR')

const segBtn =
  'min-h-[38px] cursor-pointer rounded-[12px] border border-ink/[.22] bg-white px-3.5 text-[14px] font-bold text-ink transition-[translate,scale,background-color,border-color] duration-150 hover:-translate-y-px hover:border-ink active:translate-y-px active:scale-[.98] aria-pressed:border-2 aria-pressed:border-ink aria-pressed:bg-lime'

/** Número que desliza do valor anterior ao novo em 300 ms (ease-out cúbico), como no original. */
function AnimatedNumber({ value }: { value: number }) {
  const [shown, setShown] = useState(0)
  const from = useRef(0)
  useEffect(() => {
    const start = from.current
    from.current = value
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let t0 = -1
    const step = (t: number) => {
      if (t0 < 0) t0 = t
      const k = reduce || start === value ? 1 : Math.min(1, (t - t0) / 300)
      const e = 1 - Math.pow(1 - k, 3)
      setShown(start + (value - start) * e)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    let raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <>{fmt(shown)}</>
}

function Seg({
  name,
  opts,
  value,
  onPick,
  className,
  btnClass,
}: {
  name: CalcKey
  opts: Opt[]
  value: number
  onPick: (k: CalcKey, v: number) => void
  className?: string
  btnClass?: string
}) {
  return (
    <div className={cn('mt-2 flex flex-wrap gap-1.5', className)} data-cl={name}>
      {opts.map((o) => (
        <button
          key={o.v}
          type="button"
          data-v={o.v}
          aria-pressed={value === o.v}
          className={cn(segBtn, btnClass)}
          onClick={() => onPick(name, o.v)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function CalculadoraSection() {
  const [state, setState] = useState<Record<CalcKey, number>>({ dpw: 5, goal: 1300, mpq: 3 })
  const [dl, setDl] = useState(daysLeft)

  // Recalcula os dias restantes a cada minuto.
  useEffect(() => {
    const id = window.setInterval(() => setDl(daysLeft()), 60000)
    return () => window.clearInterval(id)
  }, [])

  const pick = (k: CalcKey, v: number) => {
    setDl(daysLeft())
    setState((s) => ({ ...s, [k]: v }))
  }

  const studyDays = Math.max(1, Math.floor((dl * state.dpw) / 7))
  const perDay = Math.ceil(state.goal / studyDays)
  const minutes = perDay * state.mpq
  const hard = minutes > 180
  const q = 'mt-[18px]'
  const qLabel = 'text-[13.5px] font-bold text-muted'

  return (
    <section className={section} id="calculadora">
      <div
        className={cn(
          container,
          'grid grid-cols-[minmax(0,420px)_minmax(0,660px)] items-center justify-between gap-14 max-[1100px]:grid-cols-1 max-[1100px]:gap-10',
        )}
      >
        <div {...sr(0)}>
          <p className={eyebrow}>Calculadora · 1ª fase</p>
          <h2 className={h2}>
            Quantas questões por dia até <span className={hl}>10/01</span>?
          </h2>
          <p className={cn(lead, 'max-w-[420px]')}>
            Escolha quantos dias por semana você estuda e qual é a sua meta. A conta é feita com os dias que faltam para
            a prova.
          </p>
          <div className="mt-7 inline-flex items-baseline gap-2.5 rounded-[16px] bg-ink px-[18px] py-3.5 text-on-dark">
            <strong
              data-cl-days
              className="font-display text-[44px] leading-none font-normal tracking-[-.03em] text-lime tabular-nums"
            >
              {fmt(dl)}
            </strong>
            <span className="text-[15px] font-bold">dias para a 1ª fase</span>
          </div>
          <p className="mt-3 text-[13px] text-muted">Data prevista no edital da FGV: 10/01/2027, às 13h (Brasília).</p>
        </div>

        <div className="relative" data-calc {...sr(1)}>
          <span
            className="pointer-events-none absolute top-1/2 left-1/2 h-[115%] w-[120%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(198,255,0,.5),rgba(198,255,0,.15)_55%,transparent)]"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-[1.15fr_1fr] overflow-hidden rounded-[26px] border border-ink/10 bg-white font-sans shadow-lp max-[680px]:grid-cols-1">
            <div className="p-6 max-[680px]:p-[18px]">
              <div className="flex items-center gap-2.5 border-b border-line pb-3.5">
                <img src={icon} alt="" width="28" height="28" className="size-7 rounded-[8px]" />
                <b className="text-[17px] font-extrabold">Meu ritmo até a prova</b>
              </div>

              <div className={q} role="group" aria-labelledby="cl-l1">
                <p id="cl-l1" className={qLabel}>
                  Quantos dias por semana você estuda?
                </p>
                <Seg
                  name="dpw"
                  opts={DPW}
                  value={state.dpw}
                  onPick={pick}
                  btnClass="min-w-10 flex-1 p-0 aria-pressed:bg-ink aria-pressed:text-lime"
                />
              </div>

              <div className={q} role="group" aria-labelledby="cl-l2">
                <p id="cl-l2" className={qLabel}>
                  Meta de questões
                </p>
                <Seg
                  name="goal"
                  opts={GOAL}
                  value={state.goal}
                  onPick={pick}
                  className="flex-col"
                  btnClass="px-3.5 py-[9px] text-left"
                />
              </div>

              <div className={q} role="group" aria-labelledby="cl-l3">
                <p id="cl-l3" className={qLabel}>
                  Tempo por questão
                </p>
                <Seg name="mpq" opts={MPQ} value={state.mpq} onPick={pick} />
              </div>
            </div>

            <div
              className="flex flex-col justify-center border-l border-line bg-paper px-6 py-7 text-center max-[680px]:border-t max-[680px]:border-l-0"
              aria-live="polite"
            >
              <small className="text-[13px] font-extrabold tracking-[.14em] text-muted uppercase">Seu ritmo</small>
              <span className="mt-2.5 inline-block self-center rounded-[16px] bg-lime px-4 py-1 font-display text-[clamp(56px,6vw,76px)] leading-[1.02] font-normal tracking-[-.04em] tabular-nums shadow-[0_10px_40px_-12px_rgba(166,214,0,.9)]">
                ≈{' '}
                <span data-cl-out="perDay">
                  <AnimatedNumber value={perDay} />
                </span>
              </span>
              <p className="mt-2 text-[16px] font-bold">questões por dia</p>
              <div className="mt-[18px] grid gap-1.5 text-[15px] font-semibold text-muted [&_b]:text-ink [&_b]:tabular-nums">
                <span>
                  ≈{' '}
                  <b data-cl-out="min">
                    <AnimatedNumber value={minutes} />
                  </b>{' '}
                  min por dia
                </span>
                <span>
                  em{' '}
                  <b data-cl-out="studyDays">
                    <AnimatedNumber value={studyDays} />
                  </b>{' '}
                  dias de estudo
                </span>
              </div>
              <p
                className={cn(
                  'mt-4 self-center rounded-[12px] bg-ink px-3.5 py-2 text-[14px] leading-[1.35] font-extrabold text-on-dark',
                  hard && 'border-2 border-ink bg-white text-ink',
                )}
                data-cl-out="verdict"
              >
                {hard ? 'Puxado: foque nas matérias que mais caem.' : 'Dá tempo.'}
              </p>
              <div className="mt-[22px] flex flex-wrap justify-center gap-2.5">
                <Button
                  href="#oferta"
                  checkout
                  className="px-[22px] py-3.5 text-[15px] max-[680px]:w-full max-[680px]:whitespace-normal"
                >
                  Montar meu plano por R$ {brl(LP_OFFER.firstMonth)}
                </Button>
                <Button
                  href="#modelos"
                  variant="ghost"
                  className="px-[22px] py-3.5 text-[15px] max-[680px]:w-full max-[680px]:whitespace-normal"
                >
                  Ver as 17 matérias
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

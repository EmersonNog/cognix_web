import { useEffect, useRef, useState, type CSSProperties } from 'react'

import { LP_CTA } from '@/app/model/lp/offer'
import { sr } from '@/app/controller/lp/useScrollReveal'
import { Button } from '@/app/view/lp/ui/Button'
import { cn } from '@/app/view/lp/ui/cn'
import { container, h2, hl, lead, section } from '@/app/view/lp/ui/classes'

const MIN = 2010
const MAX = 2026
const YEARS = Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i)

// Trilho preenchido até --p (Chrome e Firefox).
const rangeCls =
  'mt-[22px] block h-[34px] w-full cursor-pointer appearance-none bg-transparent focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-[4px] [&::-webkit-slider-runnable-track]:bg-[linear-gradient(90deg,var(--color-ink)_var(--p),var(--color-line)_var(--p))] [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-[4px] [&::-moz-range-track]:bg-[linear-gradient(90deg,var(--color-ink)_var(--p),var(--color-line)_var(--p))]'
export function VideosSection() {
  const [year, setYear] = useState(MIN)
  const stopped = useRef(false)
  const timer = useRef<number | null>(null)

  const stop = () => {
    stopped.current = true
    if (timer.current !== null) {
      window.clearInterval(timer.current)
      timer.current = null
    }
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setYear(MAX)
      return
    }
    // 2010 → 2026 em ~3s, segura 1s e recomeça (ciclo de 4s)
    stopped.current = false
    const steps = MAX - MIN
    let i = 0
    let hold = 0
    setYear(MIN)
    timer.current = window.setInterval(() => {
      if (stopped.current) return
      if (i < steps) {
        i++
        setYear(MIN + i)
      } else if (++hold > 4) {
        i = 0
        hold = 0
        setYear(MIN)
      }
    }, 3000 / steps)
    return stop
  }, [])

  const pct = `${((year - MIN) / (MAX - MIN)) * 100}%`

  return (
    <section className={cn(section, 'text-center')} id="videos">
      <div className={container}>
        <div {...sr(0)}>
          <h2 className={cn(h2, 'text-[clamp(36px,4.6vw,60px)] leading-[1.05]')}>
            <span className={hl}>2010 a 2026</span>
          </h2>
          <p className={cn(lead, 'mt-[10px]')}>
            Provas da FGV, ano a ano. Treine com o Exame de Ordem como ele cai de verdade.
          </p>
        </div>

        <div
          {...sr(1)}
          className="relative mx-auto mt-12 max-w-[760px] overflow-hidden rounded-[28px] border border-ink/10 bg-white px-14 pt-12 pb-11 shadow-lp before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(rgba(27,29,31,.09)_1px,transparent_1.2px)] before:bg-size-[18px_18px] before:content-[''] *:relative max-[620px]:rounded-[22px] max-[620px]:px-[22px] max-[620px]:pt-9 max-[620px]:pb-8"
        >
          <p className="text-[13px] font-extrabold tracking-[.22em] text-dim uppercase">Exame de Ordem · FGV</p>
          <div
            className="mt-1.5 font-display text-[clamp(96px,16vw,188px)] leading-none font-normal tracking-[-.04em] text-ink tabular-nums"
            aria-live="polite"
          >
            {year}
          </div>
          <input
            className={cn(
              rangeCls,
              '[&::-webkit-slider-thumb]:-mt-[11px] [&::-webkit-slider-thumb]:size-[26px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-ink [&::-webkit-slider-thumb]:bg-lime [&::-webkit-slider-thumb]:shadow-[0_0_0_6px_rgba(198,255,0,.25)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:ease-[ease] active:[&::-webkit-slider-thumb]:scale-[1.12]',
              '[&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-ink [&::-moz-range-thumb]:bg-lime [&::-moz-range-thumb]:shadow-[0_0_0_6px_rgba(198,255,0,.25)]',
            )}
            style={{ '--p': pct } as CSSProperties}
            type="range"
            min={MIN}
            max={MAX}
            step={1}
            value={year}
            aria-label="Escolha o ano da prova"
            onPointerDown={stop}
            onKeyDown={stop}
            onTouchStart={stop}
            onFocus={stop}
            onChange={(e) => {
              stop()
              setYear(Number(e.currentTarget.value))
            }}
          />
          <div
            className="mt-1 flex justify-between text-[13px] font-extrabold text-dim tabular-nums"
            aria-hidden="true"
          >
            <span>2010</span>
            <span>2026</span>
          </div>
          <div className="mt-8 flex justify-center gap-3">
            {(
              [
                ['48', 'provas'],
                ['17', 'anos'],
              ] as const
            ).map(([n, label]) => (
              <div key={label} className="min-w-24 rounded-2xl bg-ink px-[18px] pt-3 pb-2.5 leading-none text-on-dark">
                <b className="block font-display text-[40px] font-normal tracking-[-.03em] text-lime max-[620px]:text-[32px]">
                  {n}
                </b>
                <span className="mt-1.5 block text-[14px] font-bold">{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-[26px] flex flex-wrap justify-center gap-1.5" role="group" aria-label="Anos das provas">
            {YEARS.map((y) => (
              <button
                key={y}
                type="button"
                className="h-[34px] rounded-full border border-ink/[.22] bg-white px-[11px] text-[13px] font-bold text-ink tabular-nums transition-[translate,scale,background-color,border-color] duration-150 ease-[ease] hover:-translate-y-px hover:border-ink active:translate-y-px active:scale-[.97] aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-lime"
                aria-pressed={y === year}
                onClick={() => {
                  stop()
                  setYear(y)
                }}
              >
                {y}
              </button>
            ))}
          </div>
          <p className="mt-[22px] text-[13px] font-semibold text-muted">Arraste ou toque em um ano.</p>
        </div>

        <div {...sr(2)} className="mt-9 flex flex-wrap justify-center gap-2.5">
          <Button href="#oferta" checkout>
            {LP_CTA}
          </Button>
          <Button variant="ghost" href="#calculadora">
            Calcular meu ritmo
          </Button>
        </div>
      </div>
    </section>
  )
}

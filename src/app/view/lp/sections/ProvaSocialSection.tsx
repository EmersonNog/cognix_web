import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { cn } from '@/app/view/lp/ui/cn'
import { sectionDark } from '@/app/view/lp/ui/classes'

type Tab = 'h' | 'a'

const GOAL_SECS = 6 * 3600
const GOAL_HITS = 40
const DOTS = Array.from({ length: 80 }, (_, i) => i)

const pad = (n: number) => (n < 10 ? '0' : '') + n

export function ProvaSocialSection() {
  const [tab, setTab] = useState<Tab>('a')
  const [secs, setSecs] = useState(0)
  const [hits, setHits] = useState(GOAL_HITS)
  const timer = useRef<number | null>(null)
  const tabH = useRef<HTMLButtonElement>(null)
  const tabA = useRef<HTMLButtonElement>(null)

  const stop = () => {
    if (timer.current !== null) window.clearInterval(timer.current)
    timer.current = null
  }
  useEffect(() => stop, [])

  // Cada aba reinicia sua animação (relógio até 6h ou bolinhas até 40)
  const select = (t: Tab) => {
    stop()
    setTab(t)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (t === 'h') {
      let s = 0
      const tick = () => {
        s = Math.min(GOAL_SECS, s + (reduce ? GOAL_SECS : 397))
        setSecs(s)
        if (s >= GOAL_SECS) stop()
      }
      tick()
      if (s < GOAL_SECS) timer.current = window.setInterval(tick, 40)
    } else {
      let n = 0
      const tick = () => {
        n = reduce ? GOAL_HITS : n + 1
        setHits(n)
        if (n >= GOAL_HITS) stop()
      }
      tick()
      if (n < GOAL_HITS) timer.current = window.setInterval(tick, 30)
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, t: Tab) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const other: Tab = t === 'h' ? 'a' : 'h'
      ;(other === 'h' ? tabH : tabA).current?.focus()
      select(other)
    }
  }

  const done = secs >= GOAL_SECS
  const tabClass =
    'min-w-[120px] rounded-full px-5 py-2.5 text-[15px] font-extrabold text-on-dark-muted transition-[background-color,color] duration-200 hover:text-on-dark aria-selected:text-ink max-[480px]:min-w-0'

  return (
    <section
      id="prova-social"
      className={cn(
        sectionDark,
        "relative isolate overflow-hidden py-[140px] text-center max-[620px]:py-24 before:absolute before:top-[58%] before:left-1/2 before:-z-1 before:h-[360px] before:w-[min(900px,120vw)] before:-translate-1/2 before:bg-[radial-gradient(closest-side,rgba(198,255,0,.16),transparent)] before:content-['']",
      )}
    >
      <div className="mx-auto max-w-[980px] px-6">
        <p {...sr(0)} className="text-[12px] font-extrabold tracking-[.18em] text-on-dark-muted uppercase">
          Exame de Ordem · 1ª fase
        </p>
        <h2
          {...sr(1)}
          className="mt-[22px] font-display text-[clamp(40px,6.4vw,92px)] leading-[1.02] font-normal tracking-[-.035em] text-on-dark"
        >
          Pare de contar horas.{' '}
          <span className="block text-lime [text-shadow:0_0_22px_rgba(198,255,0,.55),0_0_60px_rgba(198,255,0,.3)]">
            Conte acertos.
          </span>
        </h2>
        <p
          {...sr(2)}
          className="mx-auto mt-[30px] max-w-[620px] text-[clamp(17px,1.5vw,20px)] leading-[1.55] text-on-dark-muted"
        >
          A OAB não quer saber quantas horas você estudou.{' '}
          <b className="text-on-dark">Ela quer saber quantas questões você acerta.</b>
        </p>
        <div
          {...sr(3)}
          className="mt-10 inline-grid grid-cols-[1fr_1fr] gap-1 rounded-full border border-on-dark/16 bg-on-dark/8 p-1"
          role="tablist"
          aria-label="Comparar horas e acertos"
        >
          <button
            ref={tabH}
            type="button"
            role="tab"
            id="ps-t-h"
            aria-controls="ps-p-h"
            aria-selected={tab === 'h'}
            tabIndex={tab === 'h' ? 0 : -1}
            data-ps="h"
            className={cn(tabClass, 'aria-selected:bg-on-dark')}
            onClick={() => select('h')}
            onKeyDown={(e) => onKeyDown(e, 'h')}
          >
            Horas
          </button>
          <button
            ref={tabA}
            type="button"
            role="tab"
            id="ps-t-a"
            aria-controls="ps-p-a"
            aria-selected={tab === 'a'}
            tabIndex={tab === 'a' ? 0 : -1}
            data-ps="a"
            className={cn(tabClass, 'aria-selected:bg-lime')}
            onClick={() => select('a')}
            onKeyDown={(e) => onKeyDown(e, 'a')}
          >
            Acertos
          </button>
        </div>
        <div
          {...sr(4)}
          className="mx-auto mt-[22px] min-h-[196px] max-w-[560px] rounded-[22px] border border-on-dark/10 bg-ink-2 px-6 py-[26px]"
        >
          <div id="ps-p-h" role="tabpanel" aria-labelledby="ps-t-h" hidden={tab !== 'h'}>
            <p
              className="font-display text-[clamp(48px,8vw,72px)] leading-[1.05] tracking-[-.02em] text-on-dark-muted tabular-nums"
              aria-hidden="true"
            >
              {pad(Math.floor(secs / 3600))}:{pad(Math.floor((secs % 3600) / 60))}:{pad(secs % 60)}
            </p>
            <p
              className={cn('mt-3 text-[16px] text-on-dark-muted', done && 'font-bold text-on-dark')}
              aria-live="polite"
            >
              {done ? '6h estudadas… e aí? A prova não pergunta isso.' : 'Contando horas de estudo…'}
            </p>
          </div>
          <div id="ps-p-a" role="tabpanel" aria-labelledby="ps-t-a" hidden={tab !== 'a'}>
            <p className="font-display leading-none">
              <strong className="text-[clamp(56px,9vw,80px)] font-normal tracking-[-.04em] text-lime tabular-nums">
                {hits}
              </strong>
              <span className="text-[clamp(28px,4vw,40px)] text-on-dark-muted">/80</span>
            </p>
            <div className="mx-auto mt-[18px] grid max-w-[420px] grid-cols-[repeat(20,1fr)] gap-[5px]" aria-hidden="true">
              {DOTS.map((i) => (
                <i
                  key={i}
                  className={cn(
                    'aspect-square rounded-full bg-on-dark/14 transition-[background-color] duration-200',
                    i < hits && 'bg-lime',
                  )}
                />
              ))}
            </div>
            <p className="mt-3 text-[16px] text-on-dark-muted">
              <b className="text-lime">40 acertos</b> em 80 questões é o que a 1ª fase pede.
            </p>
          </div>
        </div>
        <div {...sr(5)} className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Button href="#oferta" checkout className="max-[480px]:w-full">
            {LP_CTA}
          </Button>
          <Button
            variant="ghost"
            href="#diagnostico"
            className="border-on-dark/28 text-on-dark hover:bg-on-dark hover:text-ink max-[480px]:w-full"
          >
            Fazer o diagnóstico
          </Button>
        </div>
      </div>
    </section>
  )
}

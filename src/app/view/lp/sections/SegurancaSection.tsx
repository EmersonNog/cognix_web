import { useEffect, useState } from 'react'

import { useCountdown } from '@/app/controller/lp/useCountdown'
import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { eyebrow, hl } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

type Week = { week: string; title: string; text: string; tasks: { id: string; label: string }[] }

// Checklist das 4 semanas até a prova.
const WEEKS: Week[] = [
  {
    week: 'Semana 1',
    title: 'Diagnóstico',
    text: 'Descubra onde você está.',
    tasks: [
      { id: 't1', label: 'Resolver questões das 17 matérias' },
      { id: 't2', label: 'Ver os pontos fortes em Desempenho' },
      { id: 't3', label: 'Anotar as matérias em Atenção' },
    ],
  },
  {
    week: 'Semana 2',
    title: 'Reforço',
    text: 'Ataque o que está em Atenção.',
    tasks: [
      { id: 't4', label: 'Seguir a trilha nas matérias em Atenção' },
      { id: 't5', label: 'Pedir ao Cog ou à Nix para explicar um tema' },
    ],
  },
  {
    week: 'Semana 3',
    title: 'Ritmo de prova',
    text: 'Treine no formato da FGV.',
    tasks: [
      { id: 't6', label: 'Resolver uma prova completa da FGV' },
      { id: 't7', label: 'Conferir o tempo por questão' },
      { id: 't8', label: 'Ver o gabarito de cada erro' },
    ],
  },
  {
    week: 'Semana 4',
    title: 'Reta final',
    text: 'Revise e chegue inteiro.',
    tasks: [
      { id: 't9', label: 'Usar "Revisar meus erros"' },
      { id: 't10', label: 'Revisar flashcards e mapa mental' },
    ],
  },
]

const TOTAL = WEEKS.reduce((n, w) => n + w.tasks.length, 0)
const STORAGE_KEY = 'cognix-checklist-oab'

type Checked = Record<string, 1>

function loadChecked(): Checked {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as Checked
  } catch {
    return {}
  }
}

export function SegurancaSection() {
  const { days, hours, minutes } = useCountdown()
  const [checked, setChecked] = useState<Checked>(loadChecked)
  const done = Object.keys(checked).length

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      /* armazenamento indisponível */
    }
  }, [checked])

  const toggle = (id: string, on: boolean) =>
    setChecked((prev) => {
      const next = { ...prev }
      if (on) next[id] = 1
      else delete next[id]
      return next
    })

  return (
    <section
      id="contagem"
      className="border-y border-[#E3E4E0] bg-[#F6F7F4] py-28 max-[560px]:py-20"
    >
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="text-center" {...sr(0)}>
          <p className={eyebrow}>Contagem regressiva · 48º Exame</p>
          <h2 className="font-display text-[clamp(32px,4.2vw,56px)] leading-[1.04] font-normal tracking-[-.03em] text-ink">
            Faltam poucas semanas para a <span className={hl}>1ª fase</span>.
          </h2>
          <div
            className="mt-[34px] flex flex-wrap items-end justify-center gap-3.5"
            aria-live="polite"
          >
            <div className="inline-flex flex-col items-center">
              <span className="relative z-[1] -mb-2.5 rounded-full bg-ink px-3.5 py-[5px] text-[12px] font-extrabold tracking-[.16em] text-on-dark uppercase">
                Faltam
              </span>
              <span className="rounded-[20px] bg-lime px-6 pt-1.5 pb-3 font-display text-[clamp(96px,13vw,168px)] leading-none tracking-[-.05em] text-ink tabular-nums">
                {days}
              </span>
            </div>
            <span className="pb-[18px] font-display text-[clamp(28px,3vw,40px)] tracking-[-.02em] text-ink">
              dias
            </span>
          </div>
          <div className="mt-[22px] flex justify-center gap-2.5">
            {[
              [hours, 'horas'],
              [minutes, 'minutos'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="min-w-[84px] rounded-[14px] bg-ink px-3.5 py-2.5 text-center text-on-dark"
              >
                <strong className="block font-display text-[30px] leading-none font-normal text-lime tabular-nums">
                  {value}
                </strong>
                <span className="mt-1 block text-[12px] font-semibold text-on-dark-muted">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-[22px] text-[17px] text-muted">
            Prova em <b className="text-ink">10 de janeiro de 2027</b>, domingo, das 13h às 18h
            (Brasília).
          </p>
        </div>

        <h3
          className="mt-[72px] text-center font-display text-[clamp(24px,2.4vw,32px)] font-normal tracking-[-.02em] text-ink"
          {...sr(1)}
        >
          Seu checklist até a prova
        </h3>
        <div className="mx-auto mt-[22px] max-w-[520px] text-center" {...sr(2)}>
          <div
            className="h-3 overflow-hidden rounded-full border-[1.5px] border-ink bg-white"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={10}
            aria-valuenow={done}
            aria-label="Tarefas concluídas"
          >
            <span
              className="block h-full bg-lime transition-[width] duration-[350ms] ease-[ease]"
              style={{ width: `${(done / TOTAL) * 100}%` }}
            />
          </div>
          <p className="mt-2.5 text-[15px] text-muted">
            <b className="font-display font-normal text-ink">{done}</b> de 10 tarefas{' '}
            <button
              type="button"
              className="ml-2.5 text-[13px] font-bold text-ink underline underline-offset-[3px]"
              onClick={() => setChecked({})}
            >
              Limpar
            </button>
          </p>
        </div>
        <ol
          className="mt-7 grid list-none grid-cols-[repeat(4,1fr)] gap-4 max-[960px]:grid-cols-[repeat(2,1fr)] max-[560px]:grid-cols-[1fr]"
          {...sr(3)}
        >
          {WEEKS.map((w, wi) => {
            const dark = wi === WEEKS.length - 1
            const allDone = w.tasks.every((t) => checked[t.id])
            return (
              <li
                key={w.week}
                className={cn(
                  'rounded-[22px] border border-[#E3E4E0] bg-white px-6 py-[26px]',
                  dark && 'border-ink bg-ink',
                  allDone && 'border-ink shadow-[4px_4px_0_var(--color-lime)]',
                )}
              >
                <span
                  className={cn(
                    'inline-block rounded-[8px] bg-ink px-2.5 py-1 text-[12px] font-extrabold tracking-[.14em] text-lime uppercase',
                    dark && 'bg-lime text-ink',
                  )}
                >
                  {w.week}
                </span>
                <h3
                  className={cn(
                    'mt-[18px] font-display text-[22px] leading-[1.15] font-normal tracking-[-.02em] text-ink',
                    dark && 'text-on-dark',
                  )}
                >
                  {w.title}
                </h3>
                <p
                  className={cn(
                    'mt-2.5 text-[15.5px] leading-[1.5] text-muted',
                    dark && 'text-on-dark-muted',
                  )}
                >
                  {w.text}
                </p>
                <ul className="mt-4 grid list-none gap-1">
                  {w.tasks.map((t) => (
                    <li key={t.id}>
                      <label
                        className={cn(
                          '-mx-2 flex cursor-pointer items-start gap-2.5 rounded-[10px] p-2 text-[14.5px] leading-[1.35] font-semibold text-ink transition-[background-color] duration-150 hover:bg-[#F1F2EE]',
                          dark && 'text-on-dark hover:bg-[rgba(244,245,242,.08)]',
                        )}
                      >
                        <input
                          type="checkbox"
                          data-cd-task={t.id}
                          className="peer absolute h-px w-px opacity-0"
                          checked={!!checked[t.id]}
                          onChange={(e) => toggle(t.id, e.target.checked)}
                        />
                        <span
                          className={cn(
                            'grid size-[22px] flex-none place-items-center rounded-[6px] border-2 border-ink bg-white text-transparent transition-[background-color,color] duration-150 peer-checked:bg-lime peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink',
                            dark && 'border-on-dark bg-transparent peer-checked:border-lime',
                          )}
                          aria-hidden="true"
                        >
                          <svg
                            className="size-3"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </span>
                        <span
                          className={cn(
                            'peer-checked:text-muted peer-checked:line-through',
                            dark && 'peer-checked:text-on-dark-muted',
                          )}
                        >
                          {t.label}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
        <div className="mt-9 flex flex-wrap justify-center gap-2.5" {...sr(4)}>
          <Button href="#oferta" checkout className="max-[480px]:w-full">
            {LP_CTA}
          </Button>
          <Button href="#calculadora" variant="ghost" className="max-[480px]:w-full">
            Calcular meu ritmo
          </Button>
        </div>
        <p className="mt-8 text-center text-[13px] text-dim" {...sr(5)}>
          Data prevista no edital da FGV.
        </p>
      </div>
    </section>
  )
}

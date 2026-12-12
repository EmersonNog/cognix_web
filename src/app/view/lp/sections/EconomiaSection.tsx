import { useState, type CSSProperties, type ReactNode } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { cn } from '@/app/view/lp/ui/cn'
import { eyebrow, h2, lead } from '@/app/view/lp/ui/classes'

type Habito = { texto: string; tip: string; icone: ReactNode; total?: boolean }

const svgBase = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  className: 'size-[17px]',
} as const

const HABITOS: readonly Habito[] = [
  {
    texto: '8h de videoaula por dia',
    tip: 'Assistir não é treinar: na prova você precisa achar a resposta sozinho, sem o professor do lado.',
    icone: (
      <svg {...svgBase} strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M10 9.5l5 2.5-5 2.5z" />
      </svg>
    ),
  },
  {
    texto: 'PDF de 300 páginas',
    tip: 'Ler tudo não mostra o que você ainda erra. Só a questão revela isso.',
    icone: (
      <svg {...svgBase} strokeLinejoin="round">
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
        <path d="M14 3v6h6" />
      </svg>
    ),
  },
  {
    texto: 'Resumo colorido de cada matéria',
    tip: 'Fica bonito no caderno, mas a prova cobra aplicação, em formato de questão.',
    icone: (
      <svg {...svgBase} strokeLinecap="round">
        <path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" />
      </svg>
    ),
  },
  {
    texto: 'Maratona no fim de semana',
    tip: 'Tudo de uma vez cansa e se perde rápido. Constância no dia a dia rende mais.',
    icone: (
      <svg {...svgBase} strokeLinecap="round">
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2M9 2h6" />
      </svg>
    ),
  },
  {
    texto: 'Horas e mais horas',
    tip: 'Na 1ª fase o que conta é acerto: são 40 de 80 para passar.',
    total: true,
    icone: (
      <svg {...svgBase} strokeLinecap="round">
        <path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 10 0V2M7 22v-4a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
]

const TOTAL = 80
const CORTE = 40

export function EconomiaSection() {
  const [acertos, setAcertos] = useState(CORTE)
  const [aberto, setAberto] = useState<number | null>(null)
  const low = acertos < CORTE
  const p = `${(acertos / TOTAL) * 100}%`
  const cor = low ? '#E0483F' : 'var(--color-lime)'

  return (
    <section
      id="economia"
      aria-labelledby="economia-title"
      className="relative overflow-hidden bg-paper pt-[72px] pb-20 text-ink"
    >
      <div className="mx-auto max-w-[1094px] px-6 text-center">
        <p {...sr(0)} className={eyebrow}>
          Horas × acertos
        </p>
        <h2
          {...sr(1)}
          id="economia-title"
          className={cn(
            h2,
            'mx-auto max-w-[820px] text-[52px] leading-[1.04] tracking-[-.035em] max-[620px]:text-[34px]',
          )}
        >
          A OAB não quer saber quantas <span className="text-[#8A8E93]">horas</span> você estudou.
        </h2>
        <p
          {...sr(2)}
          className={cn(
            lead,
            'mx-auto mt-5 max-w-[580px] text-[20px] leading-[1.55] max-[620px]:text-[17px]',
          )}
        >
          Ninguém pergunta na prova quantas aulas você assistiu. Contam as alternativas que você marca
          certo.
        </p>

        <div
          {...sr(3)}
          className="mx-auto mt-14 grid max-w-[920px] grid-cols-[1fr_56px_1fr] items-center text-left max-[860px]:max-w-[460px] max-[860px]:grid-cols-1 max-[860px]:gap-4"
        >
          <ul className="list-none rounded-[20px] border border-line bg-white px-[22px] py-2.5">
            {/* No CSS antigo `.list li` vencia `.list-t` em fonte/peso/cor */}
            <li className="pt-3 pb-1.5 text-[16px] font-medium tracking-[.16em] text-muted uppercase">
              Contando horas
            </li>
            {HABITOS.map((h, i) => {
              const open = aberto === i
              return (
                <li
                  key={h.texto}
                  className={cn(
                    'border-b border-line text-[16px] font-medium text-muted last:border-b-0',
                    h.total && 'border-b-0 font-extrabold text-ink',
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`eco-tip-${i}`}
                    onClick={() => setAberto(open ? null : i)}
                    className="group/hab flex min-h-14 w-full cursor-pointer items-center gap-3 p-0 text-left [font:inherit] text-inherit focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <span className="grid size-[34px] flex-none place-items-center rounded-[10px] bg-[#F1F2EE] text-muted">
                      {h.icone}
                    </span>
                    <span className="relative after:absolute after:top-[54%] after:-right-[3px] after:-left-[3px] after:h-0.5 after:rounded-[2px] after:bg-danger after:content-['']">
                      {h.texto}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto rounded-full border border-[#D9DBD5] px-2.5 py-1 text-[11.5px] font-extrabold whitespace-nowrap text-muted transition-[background-color,color,border-color] duration-200 group-hover/hab:border-ink group-hover/hab:bg-ink group-hover/hab:text-lime group-aria-expanded/hab:border-ink group-aria-expanded/hab:bg-ink group-aria-expanded/hab:text-lime"
                    >
                      por quê?
                    </span>
                  </button>
                  <p
                    id={`eco-tip-${i}`}
                    role="note"
                    hidden={!open}
                    className="relative mt-0 mr-0 mb-3 ml-[46px] rounded-xl bg-ink px-3 py-2.5 text-[13.5px] leading-[1.45] text-on-dark before:absolute before:-top-[5px] before:left-[18px] before:size-2.5 before:rotate-45 before:bg-ink before:content-[''] max-[620px]:ml-0"
                  >
                    {h.tip}
                  </p>
                </li>
              )
            })}
          </ul>

          <span className="grid h-[26px] w-[38px] place-items-center justify-self-center rounded-full bg-ink text-[12px] font-extrabold text-on-dark">
            vs
          </span>

          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-1/2 size-[560px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,255,0,.55),rgba(198,255,0,0))]" />
            <div className="relative rounded-[22px] bg-ink px-[30px] pt-[30px] pb-7 text-on-dark shadow-[0_30px_70px_-30px_rgba(27,29,31,.6)] max-[620px]:px-5 max-[620px]:py-6">
              <p className="font-display text-[25px] leading-[1.12] tracking-[-.02em] max-[620px]:text-[21px]">
                Ela quer saber quantas questões você <span className="text-lime">acerta.</span>
              </p>
              <div aria-hidden="true" className="mt-6 grid grid-cols-[repeat(10,1fr)] gap-[7px]">
                {Array.from({ length: TOTAL }, (_, i) => (
                  <i
                    key={i}
                    className={cn(
                      'aspect-square rounded-md bg-on-dark/12 transition-[background-color,transform] duration-150',
                      i < acertos && (low ? 'bg-[#E0483F]' : 'bg-lime'),
                    )}
                  />
                ))}
              </div>
              <div aria-live="polite" className="mt-[22px] flex flex-col items-start gap-1.5">
                <b className="font-display text-[58px] leading-none font-normal tracking-[-.04em] whitespace-nowrap max-[620px]:text-[46px]">
                  <span className={low ? 'text-[#FF6A5F]' : 'text-lime'}>{acertos}</span> de 80
                </b>
                <small className="text-[14px] leading-[1.35] text-on-dark-muted">
                  40 acertos aprovam na 1ª fase
                </small>
              </div>
              <div className="mt-[22px] border-t border-on-dark/12 pt-[18px]">
                <label
                  htmlFor="eco-range"
                  className="flex items-center justify-between gap-2.5 text-[14px] font-bold"
                >
                  Quantas você acertaria hoje?{' '}
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[12px] font-extrabold tracking-[.06em] uppercase',
                      low ? 'bg-[#E0483F] text-white' : 'bg-lime text-ink',
                    )}
                  >
                    {low ? 'Reprovado' : 'Aprovado'}
                  </span>
                </label>
                <input
                  id="eco-range"
                  type="range"
                  min={0}
                  max={TOTAL}
                  step={1}
                  value={acertos}
                  onChange={(e) => setAcertos(Number(e.target.value))}
                  aria-describedby="eco-range-help"
                  aria-valuetext={`${acertos} de 80 acertos, ${low ? 'reprovado' : 'aprovado'}`}
                  style={
                    {
                      background: `linear-gradient(90deg, ${cor} ${p}, rgba(244,245,242,.16) ${p})`,
                    } as CSSProperties
                  }
                  className="mt-3.5 h-2 w-full cursor-pointer appearance-none rounded-md focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-lime [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-[8px] [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-on-dark [&::-moz-range-thumb]:bg-lime [&::-webkit-slider-thumb]:size-[26px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[8px] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-on-dark [&::-webkit-slider-thumb]:bg-lime [&::-webkit-slider-thumb]:shadow-[0_4px_12px_rgba(0,0,0,.4)]"
                />
                <div
                  id="eco-range-help"
                  className="mt-2 flex justify-between text-[11px] font-bold text-on-dark-muted"
                >
                  <span>0</span>
                  <span>40 para passar</span>
                  <span>80</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          {...sr(4)}
          className="mt-12 flex flex-wrap justify-center gap-3 max-[620px]:flex-col"
        >
          <Button
            href="#oferta"
            checkout
            className="h-[58px] px-7 py-0 text-[16px] font-extrabold tracking-[.02em] uppercase shadow-[inset_0_0_0_2px_var(--color-ink),0_14px_34px_-12px_rgba(166,214,0,.9)]"
          >
            {LP_CTA}
          </Button>
          <Button
            href="#modelos"
            variant="ghost"
            className="h-[58px] border-2 border-ink px-7 py-0 text-[16px] font-extrabold hover:bg-white"
          >
            Treinar com questões reais
          </Button>
        </div>
      </div>
    </section>
  )
}

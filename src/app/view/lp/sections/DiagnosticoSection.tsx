import { useState } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { cn } from '@/app/view/lp/ui/cn'
import { container, eyebrow, h2, hl, lead, section } from '@/app/view/lp/ui/classes'

import './DiagnosticoSection.css'

type Question = { q: string; opts: { label: string; score: number }[] }

const QUESTIONS: Question[] = [
  {
    q: 'Como você mede seu estudo hoje?',
    opts: [
      { label: 'Horas de aula assistidas', score: 0 },
      { label: 'Páginas lidas', score: 0 },
      { label: 'Questões feitas', score: 1 },
      { label: 'Acertos por matéria', score: 2 },
    ],
  },
  {
    q: 'Você sabe em quais matérias mais erra?',
    opts: [
      { label: 'Sim, com números', score: 2 },
      { label: 'Mais ou menos', score: 1 },
      { label: 'Não', score: 0 },
    ],
  },
  {
    q: 'Quantas provas antigas da FGV você já resolveu?',
    opts: [
      { label: 'Nenhuma', score: 0 },
      { label: 'De 1 a 5', score: 1 },
      { label: 'De 6 a 20', score: 2 },
      { label: 'Mais de 20', score: 2 },
    ],
  },
]

const RESULTS = [
  {
    t: 'Você conta horas',
    tips: [
      'Troque horas por questões: a trilha do Cognix só avança quando você acerta o checkpoint de 10 questões.',
      'Comece pelas provas da FGV de 2010 a 2026 para ver como a 1ª fase cobra cada matéria.',
    ],
  },
  {
    t: 'No meio do caminho',
    tips: [
      'Você já faz questões. Agora veja os números: o Desempenho mostra o que "Precisa de reforço" em cada matéria.',
      'Use "Revisar meus erros" com os professores Cog e Nix para não repetir o mesmo erro.',
    ],
  },
  {
    t: 'Você já conta acertos',
    tips: [
      'Mantenha o ritmo com o plano de estudos e a meta de questões na semana.',
      'Ataque as matérias marcadas como "Precisa de reforço" e refaça provas da FGV de 2010 a 2026.',
    ],
  },
] as const

const EMPTY: (number | null)[] = [null, null, null]

const sq =
  'grid size-[26px] flex-none place-items-center rounded-[7px] border-2 border-ink/[.22] text-transparent transition-[background-color,border-color] duration-150 [&>svg]:size-[15px]'

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function DiagnosticoSection() {
  const [answers, setAnswers] = useState(EMPTY)
  const [cur, setCur] = useState(0)
  const [back, setBack] = useState(false)

  const show = (i: number, dir: number) => {
    setCur(i)
    setBack(dir < 0)
  }

  const done = cur === 3
  const total = answers.reduce<number>((sum, k, i) => sum + (k === null ? 0 : QUESTIONS[i].opts[k].score), 0)
  const result = RESULTS[total <= 2 ? 0 : total <= 4 ? 1 : 2]
  const stepClass = back
    ? 'animate-[diagnostico-in-back_.25s_ease_both]'
    : 'animate-[diagnostico-in_.25s_ease_both]'

  return (
    <section className={section} id="diagnostico">
      <div className={container}>
        <div {...sr(0)} className="mx-auto max-w-[720px] text-center">
          <p className={eyebrow}>Autodiagnóstico · 3 perguntas</p>
          <h2 className={h2}>
            Você conta horas ou <span className={hl}>acertos</span>?
          </h2>
          <p className={lead}>Responda com sinceridade. Leva menos de um minuto.</p>
        </div>

        <div
          {...sr(1)}
          className="mx-auto mt-10 max-w-[820px] rounded-[26px] border border-ink/10 bg-white p-7 shadow-lp max-[620px]:rounded-[22px] max-[620px]:px-4 max-[620px]:py-5"
          data-diag
        >
          <div className="flex items-center gap-3.5" hidden={done}>
            <div
              className="h-2 flex-1 overflow-hidden rounded-full bg-line"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={3}
              aria-valuenow={Math.min(cur, 2) + 1}
              aria-label="Progresso"
            >
              <i
                className="block h-full rounded-[inherit] bg-ink transition-[width] duration-250 ease-[ease]"
                style={{ width: `${((Math.min(cur, 2) + 1) / 3) * 100}%` }}
              />
            </div>
            <span className="text-[13px] font-extrabold tracking-[.08em] tabular-nums">{Math.min(cur, 2) + 1}/3</span>
          </div>

          <div className="relative mt-6">
            {QUESTIONS.map((question, i) =>
              cur === i ? (
                <div key={i} className={stepClass} data-step={i}>
                  <p className="font-display text-[clamp(22px,2.4vw,28px)] leading-[1.15] font-normal tracking-[-.02em]">
                    {question.q}
                  </p>
                  <div className="mt-5 grid grid-cols-[1fr_1fr] gap-3 max-[620px]:grid-cols-[1fr] max-[620px]:gap-2.5" role="group">
                    {question.opts.map((opt, k) => (
                      <button
                        key={opt.label}
                        type="button"
                        className="group relative flex min-h-[72px] items-center gap-3.5 rounded-[18px] border-2 border-line bg-white px-[18px] py-4 text-left text-[16px] leading-[1.3] font-bold text-ink transition-[border-color,translate,scale,background-color] duration-150 hover:-translate-y-px hover:border-ink/[.22] active:translate-y-px active:scale-[.99] aria-pressed:border-ink aria-pressed:bg-paper-2 max-[620px]:min-h-[60px]"
                        data-score={opt.score}
                        aria-pressed={answers[i] === k}
                        onClick={() => setAnswers((list) => list.map((v, j) => (j === i ? k : v)))}
                      >
                        <span
                          className={cn(
                            sq,
                            'group-aria-pressed:border-ink group-aria-pressed:bg-lime group-aria-pressed:text-ink',
                          )}
                        >
                          <Check />
                        </span>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null,
            )}

            {done && (
              <div className={stepClass} data-step={3} aria-live="polite">
                <div className="pt-2 pb-1 text-center">
                  <small className="text-[13px] font-extrabold tracking-[.16em] text-muted uppercase">
                    Seu resultado
                  </small>
                  <h3 className="mt-2.5 font-display text-[clamp(30px,3.6vw,44px)] leading-[1.05] font-normal tracking-[-.03em]">
                    {result.t}
                  </h3>
                  <ul className="mx-auto mt-[22px] grid max-w-[560px] list-none gap-3 text-left">
                    {result.tips.map((tip) => (
                      <li key={tip} className="flex gap-3 text-[16px] leading-[1.45] font-semibold">
                        <span className={cn(sq, 'mt-px border-ink bg-lime text-ink')}>
                          <Check />
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap justify-center gap-2.5">
                    <Button href="#oferta" checkout className="max-[620px]:w-full">
                      {LP_CTA}
                    </Button>
                    <Button
                      variant="ghost"
                      className="max-[620px]:w-full"
                      data-dg-reset
                      onClick={() => {
                        setAnswers(EMPTY)
                        show(0, -1)
                      }}
                    >
                      Refazer
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3" hidden={done}>
            <Button
              variant="ghost"
              className="px-6 py-[13px] text-[15px] disabled:pointer-events-none disabled:opacity-40"
              disabled={cur === 0}
              onClick={() => cur > 0 && show(cur - 1, -1)}
            >
              Voltar
            </Button>
            <Button
              variant="dark"
              className="px-6 py-[13px] text-[15px] disabled:pointer-events-none disabled:opacity-40"
              disabled={answers[cur] == null}
              onClick={() => answers[cur] != null && show(cur + 1, 1)}
            >
              {cur === 2 ? 'Ver resultado' : 'Próxima'}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

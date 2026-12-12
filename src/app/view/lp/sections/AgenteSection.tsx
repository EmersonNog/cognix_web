import { useEffect, useReducer, type CSSProperties, type ReactNode } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import cogImg from '@/assets/lp/cognix/tutors/cog.png'
import nixImg from '@/assets/lp/cognix/tutors/nix.png'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { eyebrow, hl, lead } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

import './AgenteSection.css'

type Tutor = { n: string; p: string; i: string; t: string }

const TUTORS: readonly Tutor[] = [
  { n: 'Cog', p: 'Professor · animado e direto', i: cogImg, t: 'Explicar um tema' },
  { n: 'Nix', p: 'Professora · calma e acolhedora', i: nixImg, t: 'Revisar meus erros' },
]

// Barras da onda de voz: altura e atraso de cada uma
const WAVE: readonly [number, string][] = [
  [14, '0s'], [26, '.1s'], [36, '.2s'], [20, '.3s'], [32, '.15s'], [40, '.25s'],
  [24, '.05s'], [34, '.35s'], [18, '.2s'], [28, '.1s'], [12, '.3s'],
]

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const ICON_BOOK = <svg {...svgProps}><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z" /></svg>
const ICON_ASK = <svg {...svgProps}><path d="M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12z" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 16.5h.01" /></svg>
const ICON_REDO = <svg {...svgProps}><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
const ICON_BULB = <svg {...svgProps}><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z" /></svg>

type Cap = { mode: string; icon: ReactNode; p: string }

const CAPS: readonly Cap[] = [
  { mode: 'Explicar um tema', icon: ICON_BOOK, p: 'Escolha o assunto e ouça a explicação no seu ritmo, como uma aula particular por telefone.' },
  { mode: 'Fazer uma pergunta', icon: ICON_ASK, p: 'Não entendeu um ponto? Pergunte em voz alta e tire a dúvida na hora.' },
  { mode: 'Revisar meus erros', icon: ICON_REDO, p: 'Repasse com o professor as questões que você errou, para não cair na mesma pegadinha.' },
  { mode: 'Dica em cada questão', icon: ICON_BULB, p: 'Ficou entre duas alternativas? Peça uma dica antes de marcar a resposta.' },
]

// Notificações flutuantes ao redor do celular (posições por breakpoint)
const AVISOS: readonly { cls: string; icon: ReactNode; text: string }[] = [
  { cls: 'top-[70px] left-[-250px] max-[1000px]:left-[-190px]', icon: ICON_REDO, text: 'Revisar meus erros' },
  { cls: 'top-[210px] left-[260px] [animation-delay:-2s] max-[1000px]:left-[220px]', icon: ICON_BOOK, text: 'Explicar um tema' },
  { cls: 'top-[370px] left-[-220px] [animation-delay:-4s] max-[1000px]:left-[-190px]', icon: ICON_BULB, text: 'Dica na questão' },
]

type CallState = { k: number; sec: number; mode: string | null; auto: boolean }
type CallAction = { type: 'tick' } | { type: 'who'; k: number } | { type: 'mode'; mode: string }

// Mesma lógica do script original: alterna Cog/Nix a cada 7 s até o primeiro clique
function callReducer(s: CallState, a: CallAction): CallState {
  switch (a.type) {
    case 'tick':
      return s.auto && s.sec + 1 >= 7 ? { ...s, k: s.k + 1, sec: 0 } : { ...s, sec: s.sec + 1 }
    case 'who':
      return { ...s, k: a.k, sec: 0, auto: false }
    case 'mode':
      return { ...s, mode: a.mode, sec: 0, auto: false }
  }
}

const focusInk = 'focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3'

export function AgenteSection() {
  const [call, dispatch] = useReducer(callReducer, { k: 0, sec: 0, mode: null, auto: true })

  useEffect(() => {
    const id = window.setInterval(() => dispatch({ type: 'tick' }), 1000)
    return () => window.clearInterval(id)
  }, [])

  const who = call.k % 2
  const tutor = TUTORS[who]
  const mode = call.mode ?? tutor.t
  const tema = mode === 'Dica em cada questão' ? 'Dica na questão' : mode
  const tempo = `${String(Math.floor(call.sec / 60)).padStart(2, '0')}:${String(call.sec % 60).padStart(2, '0')}`

  return (
    <section id="agente" aria-labelledby="agente-title" className="relative overflow-hidden bg-paper pt-[72px] pb-20 text-ink">
      <div className="mx-auto max-w-[1094px] px-6">
        <div className="text-center" {...sr(0)}>
          <p className={eyebrow}>Professores por voz</p>
          <h2 id="agente-title" className="mx-auto max-w-[820px] font-display text-[52px] leading-[1.04] font-normal tracking-[-.035em] max-[760px]:text-[34px]">
            Professores Cog e Nix, <span className={hl} style={{ whiteSpace: 'nowrap' }}>por voz.</span>
          </h2>
          <p className={cn(lead, 'mx-auto mt-5 max-w-[600px] text-[20px] leading-[1.55] max-[760px]:text-[17px]')}>
            Você conversa como numa ligação. O Cog é animado e direto; a Nix, calma e acolhedora. Escolha quem vai te ajudar a destravar a matéria.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Escolher professor" {...sr(1)}>
          {TUTORS.map((t, n) => (
            <button
              key={t.n}
              type="button"
              data-who={n}
              aria-pressed={who === n}
              onClick={() => dispatch({ type: 'who', k: n })}
              className={cn(
                'inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-ink bg-white py-1.5 pr-[18px] pl-1.5 text-[15px] font-extrabold transition-[translate,scale,background-color] duration-[180ms] hover:-translate-y-0.5 active:translate-y-px active:scale-[.98] aria-pressed:bg-lime',
                focusInk,
              )}
            >
              <img src={t.i} alt="" className="size-9 rounded-full bg-[#F1F2EE]" />
              {n === 0 ? 'Falar com o Cog' : 'Falar com a Nix'}
            </button>
          ))}
        </div>

        <div className="relative mt-[52px] flex h-[560px] justify-center max-[760px]:h-auto max-[760px]:flex-col max-[760px]:items-center" {...sr(2)}>
          <div className="relative h-[560px] w-[300px] max-[760px]:h-auto">
            <span className="pointer-events-none absolute top-1/2 left-1/2 h-[620px] w-[680px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,255,0,.8),rgba(198,255,0,.3)_45%,rgba(198,255,0,0))]" />
            <div className="relative h-full rounded-[48px] bg-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(27,29,31,.55)] max-[760px]:h-[540px]">
              <div className="relative flex h-full flex-col items-center overflow-hidden rounded-[38px] bg-white text-center" data-call>
                <span className="absolute top-2.5 left-1/2 -ml-[45px] h-[26px] w-[90px] rounded-[20px] bg-ink" />
                <div className="flex h-11 self-stretch justify-between pt-[13px] pr-6 pl-7 text-[13px] font-bold">
                  <span>9:41</span>
                  <i className="h-[11px] w-[22px] rounded-[3px] border-[1.5px] border-ink" />
                </div>
                <p className="mt-[18px] text-[11px] font-extrabold tracking-[.16em] text-dim uppercase" data-tema aria-live="polite">{tema}</p>
                <div className="relative mt-[26px] size-[132px] before:absolute before:-inset-3.5 before:animate-[agente-ring_2.4s_ease-out_infinite] before:rounded-full before:border-2 before:border-lime after:absolute after:-inset-3.5 after:animate-[agente-ring_2.4s_ease-out_infinite] after:rounded-full after:border-2 after:border-lime after:[animation-delay:1.2s]">
                  <span className="absolute inset-0 grid place-items-center overflow-hidden rounded-full bg-[#F1F2EE]">
                    <img src={tutor.i} alt="" data-img className="mt-2 w-[120%] max-w-none transition-opacity duration-400" />
                  </span>
                </div>
                <p className="mt-[26px] font-display text-[30px] tracking-[-.03em]" data-nome>{tutor.n}</p>
                <p className="mt-0.5 text-[13.5px] text-muted" data-papel>{tutor.p}</p>
                <p className="mt-2.5 text-[13px] font-bold tabular-nums" data-tempo>{tempo}</p>
                <div className="mt-[18px] flex h-10 items-center justify-center gap-[3px]" aria-hidden="true">
                  {WAVE.map(([h, d], n) => (
                    <i
                      key={n}
                      className="w-1 animate-[agente-wave_1s_ease-in-out_infinite_alternate] rounded-[3px] bg-ink"
                      style={{ height: h, animationDelay: d } as CSSProperties}
                    />
                  ))}
                </div>
                <div className="mt-auto mb-[30px] flex gap-[22px] [&_svg]:size-[21px] [&>span]:grid [&>span]:size-[52px] [&>span]:place-items-center [&>span]:rounded-full" aria-hidden="true">
                  <span className="bg-[#F1F2EE] text-ink">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
                  </span>
                  <span className="bg-danger text-white">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 9c-3.2 0-6.2.9-8.6 2.5-.6.4-.8 1.2-.4 1.8l1.4 2.2c.4.6 1.1.8 1.7.5l2.6-1.2c.5-.2.8-.8.7-1.3l-.3-1.6c1.8-.5 3.9-.5 5.8 0l-.3 1.6c-.1.5.2 1.1.7 1.3l2.6 1.2c.6.3 1.3.1 1.7-.5l1.4-2.2c.4-.6.2-1.4-.4-1.8C18.2 9.9 15.2 9 12 9z" /></svg>
                  </span>
                  <span className="bg-[#F1F2EE] text-ink">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
                  </span>
                </div>
              </div>
            </div>
            <div className="max-[760px]:mt-[18px] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-center max-[760px]:gap-2.5">
              {AVISOS.map((a) => (
                <div
                  key={a.text}
                  className={cn(
                    'absolute z-[2] flex animate-[agente-float_6s_ease-in-out_infinite] items-center gap-3 rounded-[16px] bg-white py-2.5 pr-[18px] pl-2.5 text-[15px] font-bold whitespace-nowrap shadow-[0_0_0_1px_rgba(27,29,31,.08),0_18px_36px_-16px_rgba(27,29,31,.45)]',
                    a.cls,
                    'max-[760px]:relative max-[760px]:top-auto max-[760px]:left-auto max-[760px]:animate-none max-[760px]:text-[14px]',
                  )}
                >
                  <span className="grid size-8 flex-none place-items-center rounded-[9px] border-[1.5px] border-ink bg-lime [&_svg]:size-4">{a.icon}</span>
                  {a.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-16 grid list-none grid-cols-[repeat(4,1fr)] gap-4 max-[1000px]:grid-cols-[repeat(2,1fr)] max-[560px]:grid-cols-[1fr]" {...sr(3)}>
          {CAPS.map((c) => (
            <li key={c.mode} className="flex">
              <button
                type="button"
                data-mode={c.mode}
                aria-pressed={mode === c.mode}
                onClick={() => dispatch({ type: 'mode', mode: c.mode })}
                className={cn(
                  'group flex w-full cursor-pointer flex-col items-start rounded-[20px] border border-[#E3E4E0] bg-white p-6 text-left transition-[translate,border-color,box-shadow] duration-[180ms] hover:-translate-y-0.5 hover:border-ink active:translate-y-px aria-pressed:border-ink aria-pressed:shadow-[0_0_0_1px_var(--color-ink),0_0_0_5px_var(--color-lime)]',
                  focusInk,
                )}
              >
                <span className="grid size-10 place-items-center rounded-[11px] border-[1.5px] border-ink bg-lime [&_svg]:size-5">{c.icon}</span>
                <span className="mt-[18px] block font-display text-[19px] leading-[1.15] font-normal tracking-[-.02em]">{c.mode}</span>
                <span className="mt-2.5 block text-[15px] leading-normal text-muted">{c.p}</span>
                <span className="mt-auto pt-3.5 text-[13px] font-extrabold decoration-lime decoration-4 underline-offset-3 group-aria-pressed:underline" aria-hidden="true">Ouvir na ligação →</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-[26px] text-center text-[14px] text-muted" {...sr(4)}>
          No Premium: <b className="text-ink">professores por voz Nix e Cog, até 2 horas por mês.</b>
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3 max-[560px]:flex-col" {...sr(5)}>
          <Button href="#oferta" checkout className="h-[58px] px-7 py-0 text-[16px] font-extrabold tracking-[.02em] uppercase shadow-[inset_0_0_0_2px_var(--color-ink),0_14px_34px_-12px_rgba(166,214,0,.9)]">
            {LP_CTA}
          </Button>
          <Button href="#garantia" variant="ghost" className="h-[58px] border-2 border-ink px-7 py-0 text-[16px] font-extrabold">
            Testar grátis 3 dias
          </Button>
        </div>
      </div>
    </section>
  )
}

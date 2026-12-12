import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import civilImg from '@/assets/lp/cognix/covers/direito_civil.jpg'
import penalImg from '@/assets/lp/cognix/covers/direito_penal.jpg'
import eticaImg from '@/assets/lp/cognix/covers/etica_profissional.jpg'
import oabImg from '@/assets/lp/cognix/covers/oab.jpg'
import questoesImg from '@/assets/lp/cognix/covers/questoes.jpg'
import iconImg from '@/assets/lp/cognix/icon.png'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { eyebrow, hl, lead } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

import './WhatsappSection.css'

const ITEMS: readonly { t: string; d: string }[] = [
  { t: 'Escolha a OAB', d: 'Para qual prova você vai estudar? Marque OAB e veja as questões do Exame de Ordem.' },
  { t: 'Monte seu plano de estudos', d: 'Dias por semana, tempo por dia, melhor horário e meta de questões.' },
  { t: 'Avance pelas unidades', d: '75 unidades na trilha própria, divididas em blocos.' },
  { t: 'Faça o checkpoint de 10 questões', d: 'Todo bloco fecha com um teste, com gabarito na hora e dica em cada questão.' },
  { t: 'Acertou 7 ou mais? Bloco liberado', d: '“Passou! O próximo bloco da trilha foi liberado.”' },
  { t: 'Revise seus erros', d: 'Volte às questões que errou e veja o gabarito antes de seguir.' },
]

const ADVANCE_MS = 6000

type Mark = '' | 'a' | 'e'
const NEXT_MARK: Record<Mark, Mark> = { '': 'a', a: 'e', e: '' }
const MARK_NAME: Record<Mark, string> = { '': 'em branco', a: 'acerto', e: 'erro' }
const EMPTY_MARKS: Mark[] = Array.from({ length: 10 }, () => '')

const CHECK = <path d="M5 12.5l4.5 4.5L19 7.5" />
const checkSvg = (strokeWidth: number) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">{CHECK}</svg>
)

// Classes repetidas das telas do celular
const t1 = 'text-[19px] leading-[1.2] font-extrabold tracking-[-.01em]'
const t2 = 'mt-1.5 text-[12px] leading-[1.45] text-muted'
const lbl = 'mt-4 mb-2 text-[12.5px] font-extrabold'
const bigbtn = 'absolute right-[18px] bottom-[22px] left-[18px] grid h-[46px] place-items-center rounded-full bg-ink text-[13.5px] font-extrabold text-white'
const unit = 'flex items-center gap-3 rounded-[14px] border border-[#E3E4E0] px-3 py-2.5 [&_b]:block [&_b]:text-[12.5px] [&_b]:font-extrabold [&_small]:text-[10.5px] [&_small]:text-muted'
const unitN = 'grid size-[34px] flex-none place-items-center rounded-[10px] bg-[#F1F2EE] text-[13px] font-extrabold'
const unitSt = 'ml-auto size-4 text-ink'
const err = 'mt-2.5 flex items-center gap-2.5 rounded-[12px] border border-[#E3E4E0] p-2.5'

function Chips({ items, on }: { items: string[]; on: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((c) => (
        <span
          key={c}
          className={cn(
            'rounded-full border border-[#E3E4E0] px-3 py-[7px] text-[12px] font-bold',
            c === on && 'border-ink bg-ink text-lime',
          )}
        >
          {c}
        </span>
      ))}
    </div>
  )
}

function Opt({ img, title, text, sel }: { img: string; title: string; text: string; sel?: boolean }) {
  return (
    <div className={cn('mt-3 flex items-center gap-2.5 rounded-[14px] border border-[#E3E4E0] p-2.5', sel && 'border-2 border-ink')}>
      <img src={img} alt="" className="size-[42px] flex-none rounded-[8px] object-cover" />
      <div>
        <b className="block text-[13px] font-extrabold">{title}</b>
        <small className="block text-[10.5px] leading-[1.35] text-muted">{text}</small>
      </div>
      <span
        className={cn(
          'ml-auto grid size-5 flex-none place-items-center rounded-full border-[1.5px] border-[#C9CBC5] [&_svg]:size-3',
          sel && 'rounded-[6px] border-ink bg-lime',
        )}
      >
        {sel && checkSvg(3.4)}
      </span>
    </div>
  )
}

function Err({ img, title, mark }: { img: string; title: string; mark: string }) {
  return (
    <div className={err}>
      <img src={img} alt="" className="size-[38px] flex-none rounded-[8px] object-cover" />
      <div>
        <b className="block text-[12px] font-extrabold">{title}</b>
        <small className="text-[10.5px] font-bold text-danger">Você marcou {mark}</small>
      </div>
      <em className="ml-auto rounded-full bg-ink px-[9px] py-[5px] text-[10.5px] font-extrabold whitespace-nowrap text-lime not-italic">Ver gabarito</em>
    </div>
  )
}

export function WhatsappSection() {
  const [cur, setCur] = useState(0)
  // Cada show() reinicia o timer, mesmo clicando no item já ativo
  const [showId, setShowId] = useState(0)
  const [paused, setPaused] = useState(false)
  const [marks, setMarks] = useState<Mark[]>(EMPTY_MARKS)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])

  const show = (i: number) => {
    setCur(i)
    setShowId((n) => n + 1)
  }

  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(() => {
      setCur((c) => (c + 1) % ITEMS.length)
      setShowId((n) => n + 1)
    }, ADVANCE_MS)
    return () => window.clearTimeout(id)
  }, [cur, showId, paused])

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, n: number) => {
    const k = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!k) return
    e.preventDefault()
    setPaused(true)
    const nx = (n + k + ITEMS.length) % ITEMS.length
    show(nx)
    itemRefs.current[nx]?.focus()
  }

  const ok = marks.filter((m) => m === 'a').length
  const done = marks.filter((m) => m !== '').length
  const passed = ok >= 7

  // Telas 01–06 do celular
  const telas: ReactNode[] = [
    <>
      <div className="flex items-center justify-between text-[11px] text-muted">
        <img src={iconImg} alt="" className="size-7 rounded-[7px]" />
        <span>Etapa 1 de 7</span>
      </div>
      <div className="mt-3 mb-[18px] flex gap-1">
        {Array.from({ length: 7 }, (_, n) => (
          <i key={n} className={cn('h-[3px] flex-1 rounded-[2px] bg-[#E3E4E0]', n === 0 && 'bg-ink')} />
        ))}
      </div>
      <p className={t1}>Para qual prova você vai estudar?</p>
      <p className={t2}>Assim o Cognix mostra as questões certas para o seu objetivo.</p>
      <Opt img={questoesImg} title="ENEM" text="Vestibular. Questões das provas do ENEM, por área e matéria." />
      <Opt img={oabImg} title="OAB" text="Estudante de Direito. Questões do Exame de Ordem, por matéria." sel />
      <span className={bigbtn}>Continuar</span>
    </>,
    <>
      <p className={t1}>Plano de estudos</p>
      <p className={t2}>Ajuste ao seu ritmo. Dá para mudar depois.</p>
      <p className={lbl}>Quantos dias por semana?</p>
      <Chips items={['3', '4', '5', '6', '7']} on="5" />
      <p className={lbl}>Quanto tempo por dia?</p>
      <Chips items={['30 min', '1 h', '2 h', '3 h+']} on="1 h" />
      <p className={lbl}>Melhor horário</p>
      <Chips items={['Manhã', 'Tarde', 'Noite']} on="Noite" />
      <p className={lbl}>Meta de questões na semana</p>
      <Chips items={['50', '100', '150', '200']} on="100" />
      <span className={bigbtn}>Salvar plano</span>
    </>,
    <>
      <p className={t1}>Trilha OAB</p>
      <p className={t2}>Bloco 2 · Ética Profissional</p>
      <div className="relative mt-3.5 grid gap-2.5">
        {[1, 2].map((n) => (
          <div key={n} className={unit}>
            <span className={cn(unitN, 'border-[1.5px] border-ink bg-lime')}>{n}</span>
            <div><b>Unidade {n}</b><small>Concluída</small></div>
            <svg className={unitSt} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{CHECK}</svg>
          </div>
        ))}
        <div className={cn(unit, 'border-2 border-ink')}>
          <span className={cn(unitN, 'bg-ink text-lime')}>3</span>
          <div><b>Unidade 3</b><small>Em andamento</small></div>
        </div>
        <div className={cn(unit, 'opacity-45')}>
          <span className={unitN}>4</span>
          <div><b>Unidade 4</b><small>Bloqueada</small></div>
          <svg className={unitSt} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        </div>
        <div className={cn(unit, 'border-ink bg-ink text-white opacity-45 [&_small]:text-[#A9ADB2]')}>
          <span className={cn(unitN, 'bg-lime text-ink')}>10</span>
          <div><b>Checkpoint</b><small>10 questões · 7 para passar</small></div>
        </div>
      </div>
    </>,
    <>
      <div className="flex justify-between text-[11px] font-bold text-muted">
        <span>Checkpoint · Bloco 2</span>
        <span data-cp-n>{done} de 10</span>
      </div>
      <div className="mt-2 mb-4 h-[5px] overflow-hidden rounded-[3px] bg-[#E3E4E0]">
        <span data-cp-bar className="block h-full bg-ink" style={{ width: `${done * 10}%` }} />
      </div>
      <p className={t1} style={{ fontSize: 17 }}>Marque seu resultado</p>
      <p className={t2}>Toque em cada questão: acerto, erro ou em branco. Com 7 acertos, o próximo bloco abre.</p>
      <div className="mt-3.5 grid grid-cols-[repeat(5,1fr)] gap-2" role="group" aria-label="Questões do checkpoint">
        {marks.map((m, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Questão ${i + 1}: ${MARK_NAME[m]}`}
            onClick={() => {
              setPaused(true)
              setMarks((ms) => ms.map((x, j) => (j === i ? NEXT_MARK[x] : x)))
            }}
            className={cn(
              'grid aspect-square cursor-pointer place-items-center rounded-[12px] border-[1.5px] border-[#D9DBD5] bg-white text-[13px] font-extrabold text-muted transition-[translate,scale,background-color,border-color] duration-150 hover:-translate-y-px hover:border-ink active:scale-[.94] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2',
              m === 'a' && 'border-ink bg-lime text-ink',
              m === 'e' && 'border-danger bg-[#FDE3E1] text-danger hover:border-danger',
            )}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="mt-2.5 flex gap-3 text-[10.5px] text-muted [&>span]:inline-flex [&>span]:items-center [&>span]:gap-1 [&_i]:size-2.5 [&_i]:rounded-[3px] [&_i]:border [&_i]:border-[#C9CBC5]">
        <span><i className="border-ink! bg-lime" />Acerto</span>
        <span><i className="border-danger! bg-[#FDE3E1]" />Erro</span>
        <span><i />Em branco</span>
      </div>
      <p className="mt-3.5 text-[13px] text-muted [&_b]:text-ink" data-cp-res aria-live="polite" hidden={passed}>
        <b data-cp-ok>{ok}</b> acertos · faltam <b data-cp-falta>{Math.max(0, 7 - ok)}</b> para passar
      </p>
      {/* `flex` venceria o [hidden] nativo; a referência tinha .cppass[hidden] { display: none } */}
      <div className="mt-2.5 flex animate-[whatsapp-pop_.35s_ease] items-center gap-2.5 rounded-[14px] border-2 border-ink bg-lime p-3 text-[14px] font-extrabold [&_svg]:size-[22px] [&_svg]:flex-none [&[hidden]]:hidden" data-cp-pass hidden={!passed}>
        {checkSvg(2.8)}
        <span>Passou! Bloco liberado.</span>
      </div>
      <button
        type="button"
        className={cn(bigbtn, 'cursor-pointer border-0 text-[13.5px] font-extrabold')}
        data-cp-reset
        onClick={() => {
          setPaused(true)
          setMarks(EMPTY_MARKS)
        }}
      >
        Recomeçar
      </button>
    </>,
    <>
      <div className="pt-5 text-center">
        <span className="mx-auto grid size-[70px] place-items-center rounded-[20px] border-2 border-ink bg-lime [&_svg]:size-[34px]">{checkSvg(2.6)}</span>
        {/* Exemplo ilustrativo de resultado */}
        <p className="mt-4 font-display text-[46px] font-extrabold leading-none tracking-[-.04em]"><span className="rounded-[6px] bg-lime px-1.5">8</span>/10</p>
        <p className="mt-2.5 text-[14px] leading-[1.3] font-extrabold">Passou! O próximo bloco da trilha foi liberado.</p>
        <div className="mt-4 grid grid-cols-[1fr_1fr] gap-2 text-left [&>div]:rounded-[12px] [&>div]:bg-[#F1F2EE] [&>div]:px-3 [&>div]:py-2.5 [&_b]:text-[15px] [&_b]:font-extrabold [&_small]:block [&_small]:text-[10.5px] [&_small]:text-muted">
          <div><small>Tempo total</small><b>14:20</b></div>
          <div><small>Por questão</small><b>1:26</b></div>
        </div>
      </div>
      <span className={cn(bigbtn, 'bg-lime text-ink shadow-[inset_0_0_0_2px_var(--color-ink)]')}>Ver gabarito</span>
    </>,
    <>
      <p className={t1}>Revisar meus erros</p>
      <p className={t2}>Questões que você errou nos últimos checkpoints.</p>
      <Err img={eticaImg} title="Ética Profissional" mark="C" />
      <Err img={civilImg} title="Direito Civil" mark="A" />
      <Err img={penalImg} title="Direito Penal" mark="D" />
      <span className={bigbtn}>Refazer as erradas</span>
    </>,
  ]

  return (
    <section id="whatsapp" aria-labelledby="whatsapp-title" className="relative overflow-hidden bg-paper pt-[72px] pb-20 text-ink">
      <div className="mx-auto max-w-[1094px] px-6">
        <div className="text-center" {...sr(0)}>
          <p className={eyebrow}>Trilha própria</p>
          <h2 id="whatsapp-title" className="mx-auto max-w-[820px] font-display text-[52px] leading-[1.04] font-normal tracking-[-.035em] max-[620px]:text-[34px]">
            Uma trilha que só avança quando você <span className={hl}>acerta.</span>
          </h2>
          <p className={cn(lead, 'mx-auto mt-5 max-w-[600px] text-[20px] leading-[1.55] max-[620px]:text-[17px]')}>
            São 75 unidades organizadas em blocos. Cada bloco termina num checkpoint, e o próximo só abre quando você mostra que aprendeu.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-[460px_1fr] items-center gap-16 max-[960px]:grid-cols-1 max-[960px]:gap-6" {...sr(1)}>
          <div className="group/lista max-[960px]:mx-auto max-[960px]:w-full max-[960px]:max-w-[560px]" role="tablist" data-paused={paused || undefined}>
            {ITEMS.map((it, n) => {
              const on = n === cur
              return (
                <button
                  key={it.t}
                  ref={(el) => {
                    itemRefs.current[n] = el
                  }}
                  role="tab"
                  data-i={n}
                  data-on={on || undefined}
                  aria-selected={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => show(n)}
                  onKeyDown={(e) => onKeyDown(e, n)}
                  className="group relative flex w-full cursor-pointer gap-2 border-t border-[#D9DBD5] pt-4 pb-[17px] text-left last:border-b focus-visible:rounded-[6px] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-4"
                >
                  <span
                    className={cn(
                      'absolute -top-px left-0 h-[3px] w-0 bg-ink',
                      on && 'animate-[whatsapp-bar_6s_linear_forwards] group-data-paused/lista:w-full group-data-paused/lista:animate-none',
                    )}
                  />
                  <span className="w-[46px] flex-none font-display text-[15px] leading-7 text-dim group-data-on:text-ink max-[620px]:w-[34px] max-[620px]:leading-6">
                    {String(n + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <strong className="block font-display text-[22px] leading-7 font-normal tracking-[-.02em] text-[#9A9EA2] transition-colors duration-300 group-hover:text-muted group-data-on:text-ink max-[620px]:text-[18px] max-[620px]:leading-6">
                      {it.t}
                    </strong>
                    <span className="mt-1 block text-[15px] leading-[1.45] text-[#9A9EA2] transition-colors duration-300 group-data-on:text-muted">{it.d}</span>
                    <em className="mt-2 inline-flex items-center gap-1 text-[13px] font-extrabold text-muted not-italic underline decoration-[#C9CBC5] decoration-2 underline-offset-3 transition-[color,text-decoration-color] duration-200 group-hover:text-ink group-hover:decoration-lime group-data-on:text-ink group-data-on:decoration-lime group-data-on:decoration-4">
                      Ver na tela <b aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]">→</b>
                    </em>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="relative flex justify-center py-[30px]">
            <span className="pointer-events-none absolute top-1/2 left-1/2 size-[620px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,255,0,.8),rgba(198,255,0,.3)_45%,rgba(198,255,0,0))] max-[620px]:size-[440px]" />
            <div className="relative h-[640px] w-[310px] rounded-[50px] bg-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(27,29,31,.55)]">
              <div className="relative h-full overflow-hidden rounded-[40px] bg-white text-[13px]">
                <span className="absolute top-2.5 left-1/2 z-[3] -ml-[46px] h-[26px] w-[92px] rounded-[20px] bg-ink" />
                <div className="flex h-11 justify-between pt-[13px] pr-6 pl-7 text-[13px] font-bold">
                  <span>9:41</span>
                  <i className="h-[11px] w-[22px] rounded-[3px] border-[1.5px] border-ink" />
                </div>
                {telas.map((tela, n) => (
                  <div
                    key={n}
                    aria-hidden={n !== cur}
                    inert={n !== cur}
                    onPointerDown={n === 3 ? () => setPaused(true) : undefined}
                    data-cp={n === 3 ? '' : undefined}
                    className={cn(
                      'pointer-events-none absolute inset-x-0 top-11 bottom-0 translate-y-[10px] px-[18px] pt-2.5 pb-[18px] opacity-0 transition-[opacity,translate] duration-[350ms]',
                      n === cur && 'pointer-events-auto translate-y-0 opacity-100',
                    )}
                  >
                    {tela}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center" {...sr(2)}>
          <Button
            href="#oferta"
            checkout
            className="h-[62px] w-[440px] max-w-full py-0 text-[17px] tracking-[.02em] uppercase shadow-[inset_0_0_0_2px_var(--color-ink),0_14px_34px_-12px_rgba(166,214,0,.9)]"
          >
            {LP_CTA}
          </Button>
        </div>
      </div>
    </section>
  )
}

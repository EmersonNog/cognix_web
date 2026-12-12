import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

import { brl, LP_OFFER } from '@/app/model/lp/offer'
import { sr } from '@/app/controller/lp/useScrollReveal'
import { Button } from '@/app/view/lp/ui/Button'
import { eyebrow, hl } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

const ITEMS = [
  { id: 'of-d1', title: <>Todas as questões, trilhas, análise e plano de estudos</>, detail: 'Nada fica bloqueado: trilha com checkpoints, questões por área e assunto, desempenho e plano.' },
  { id: 'of-d2', title: <><b className="rounded-[.12em] bg-lime px-[.14em] font-display font-normal">+2.600</b> questões reais da OAB</>, detail: 'Provas da FGV de 2010 a 2026, com gabarito na hora e dica em cada questão.' },
  { id: 'of-d3', title: <><b className="rounded-[.12em] bg-lime px-[.14em] font-display font-normal">17</b> matérias do Exame de Ordem</>, detail: '102 temas, de Ética a Processo Penal, com mapa mental por matéria.' },
  { id: 'of-d4', title: <>Professores por voz Cog e Nix: até 2 horas por mês</>, detail: 'Como numa ligação: explicar um tema, fazer uma pergunta ou revisar seus erros.' },
  { id: 'of-d5', title: <>Plano de estudos inteligente</>, detail: 'Você define dias por semana, tempo por dia, melhor horário e meta de questões.' },
  { id: 'of-d6', title: <>Relatórios completos de desempenho</>, detail: 'Aproveitamento geral, acertos, pontos fortes e o que precisa de reforço.' },
]

function OfferItem({ item }: { item: (typeof ITEMS)[number] }) {
  const [open, setOpen] = useState(false)
  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={item.id}
        onClick={() => setOpen((v) => !v)}
        className="-mx-2.5 flex w-[calc(100%+20px)] items-start gap-3.5 rounded-xl p-2.5 text-left text-[16.5px] leading-[1.4] font-semibold text-ink transition-[background-color] duration-150 hover:bg-paper"
      >
        <span
          className="grid size-[26px] flex-none place-items-center rounded-[7px] border-2 border-ink bg-lime text-ink"
          aria-hidden="true"
        >
          <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <span className="flex-1">{item.title}</span>
        <span
          aria-hidden="true"
          className={cn(
            "relative mt-0.5 size-[22px] flex-none rounded-md border-[1.5px] border-ink/[.22] before:absolute before:top-1/2 before:left-1/2 before:-mt-px before:-ml-[5px] before:h-0.5 before:w-2.5 before:rounded-[2px] before:bg-ink before:transition-[rotate] before:duration-200 before:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-mt-px after:-ml-[5px] after:h-0.5 after:w-2.5 after:rounded-[2px] after:bg-ink after:transition-[rotate] after:duration-200 after:content-['']",
            open ? 'border-ink bg-lime after:rotate-0' : 'after:rotate-90',
          )}
        />
      </button>
      <p className="mb-1.5 ml-10 pt-0.5 pb-1.5 text-[14.5px] leading-[1.5] text-muted" id={item.id} hidden={!open}>
        {item.detail}
      </p>
    </li>
  )
}

export function PlanosSection() {
  // Seletor: com o cupom de primeiro mês (padrão) ou sem cupom (mensalidade cheia).
  const [semCupom, setSemCupom] = useState(false)
  const [num, setNum] = useState(brl(LP_OFFER.firstMonth))
  const current = useRef<number>(LP_OFFER.firstMonth)
  const raf = useRef(0)
  const optRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  // Conta o preço até o valor alvo (ease-out cúbico, 450 ms).
  const animate = (to: number) => {
    cancelAnimationFrame(raf.current)
    const from = current.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = to
      setNum(brl(to))
      return
    }
    let t0 = -1
    const step = (t: number) => {
      if (t0 < 0) t0 = t
      const k = Math.min(1, (t - t0) / 450)
      const e = 1 - Math.pow(1 - k, 3)
      current.current = k < 1 ? from + (to - from) * e : to
      setNum(k < 1 ? current.current.toFixed(2).replace('.', ',') : brl(to))
      if (k < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  const choose = (sem: boolean) => {
    setSemCupom(sem)
    animate(sem ? LP_OFFER.monthly : LP_OFFER.firstMonth)
  }

  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const n = 1 - i
    optRefs.current[n]?.focus()
    choose(n === 1)
  }

  const opts = [
    { mode: 'cupom', label: `Com o cupom ${LP_OFFER.coupon}` },
    { mode: 'sem', label: 'Sem cupom' },
  ] as const

  return (
    <section id="oferta" className="relative pt-28 pb-14 max-[860px]:pt-20 max-[860px]:pb-10">
      <span id="planos" className="absolute top-0" aria-hidden="true" />
      <div className="mx-auto max-w-[1040px] px-6">
        <div {...sr(0)} className="mx-auto max-w-[720px] text-center">
          <p className={eyebrow}>Plano mensal · 48º Exame de Ordem</p>
          <h2 className="font-display text-[clamp(34px,4.2vw,56px)] leading-[1.04] font-normal tracking-[-.03em] text-ink">
            Comece a contar <span className={hl}>acertos</span> antes de 10 de janeiro.
          </h2>
          <p className="mt-[18px] text-[clamp(17px,1.5vw,20px)] leading-[1.5] text-muted">
            O primeiro mês do Cognix Premium sai por R$ {brl(LP_OFFER.firstMonth)} com o cupom {LP_OFFER.coupon} e já
            cobre a 1ª fase. Depois, R$ {brl(LP_OFFER.monthly)} por mês, sem fidelidade.
          </p>
        </div>

        {/* Valores vêm de LP_OFFER (os mesmos que o checkout em /assinatura cobra). */}
        <div
          {...sr(1)}
          data-offer-card=""
          data-offer-price={LP_OFFER.firstMonth}
          data-monthly={LP_OFFER.monthly}
          className="mt-12 grid grid-cols-[1fr_1.05fr] overflow-hidden rounded-[28px] border-2 border-ink bg-white shadow-[10px_10px_0_var(--color-ink)] max-[860px]:grid-cols-1 max-[860px]:shadow-[6px_6px_0_var(--color-ink)]"
        >
          <div className="relative isolate overflow-hidden bg-ink p-10 text-on-dark before:absolute before:-right-[140px] before:-bottom-[160px] before:-z-1 before:size-[360px] before:rounded-full before:bg-[radial-gradient(closest-side,rgba(198,255,0,.32),transparent)] before:content-[''] max-[860px]:px-5 max-[860px]:py-7">
            <span className="inline-block rounded-full bg-lime px-3 py-1.5 text-[12px] font-extrabold tracking-[.14em] text-ink uppercase">
              1º mês com cupom
            </span>
            <h3 className="mt-[18px] font-display text-[26px] leading-[1.1] font-normal tracking-[-.02em]">Cognix Premium</h3>

            <div
              className="mt-[22px] grid grid-cols-[1fr_1fr] gap-1 rounded-[14px] border border-[rgba(244,245,242,.14)] bg-[rgba(244,245,242,.08)] p-1"
              role="radiogroup"
              aria-label="Comparar preço do primeiro mês"
            >
              {opts.map((o, i) => {
                const on = (o.mode === 'sem') === semCupom
                return (
                  <button
                    key={o.mode}
                    ref={(el) => {
                      optRefs.current[i] = el
                    }}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    data-mode={o.mode}
                    className={cn(
                      'rounded-[10px] px-2 py-2.5 text-[13.5px] leading-[1.2] font-bold transition-[background-color,color] duration-200',
                      on ? 'bg-on-dark text-ink' : 'text-on-dark-muted hover:text-on-dark',
                    )}
                    onClick={() => choose(o.mode === 'sem')}
                    onKeyDown={(e) => onKey(e, i)}
                  >
                    {o.label}
                  </button>
                )
              })}
            </div>

            <div
              className={cn(
                'mt-[22px] inline-flex items-start gap-1.5 rounded-[14px] px-4 pt-1 pb-2 font-display leading-none transition-[background-color,color] duration-300',
                semCupom ? 'bg-[rgba(244,245,242,.12)] text-on-dark' : 'bg-lime text-ink',
              )}
              aria-live="polite"
            >
              <small className="mt-3 text-[26px]">R$</small>
              <strong className="text-[clamp(68px,8.4vw,104px)] font-normal tracking-[-.05em] tabular-nums" data-of-num="">
                {num}
              </strong>
            </div>
            <p className="mt-3.5 text-[19px] font-semibold text-on-dark" data-of-label="">
              <b className="font-display font-normal text-lime">{semCupom ? 'por mês' : 'no 1º mês'}</b>{' '}
              {semCupom ? 'no plano mensal' : `com o cupom ${LP_OFFER.coupon}`}
            </p>
            <p className="mt-1.5 text-[14px] font-medium text-on-dark-muted" data-of-sub="">
              {semCupom
                ? 'renovação mensal · sem fidelidade'
                : `depois, R$ ${brl(LP_OFFER.monthly)}/mês · cancele quando quiser`}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-dashed border-lime px-3 py-[7px] text-[14px] font-bold text-lime">
              Com o cupom você economiza{' '}
              <b className="font-display font-normal" data-of-save="">
                R$ {brl(Math.round((LP_OFFER.monthly - LP_OFFER.firstMonth) * 100) / 100)}
              </b>
            </p>

            <div className="mt-[26px] grid gap-2.5">
              <Button href={LP_OFFER.checkoutHref} checkout className="w-full px-6 py-[18px] text-[17px]">
                Assinar por R$ {brl(LP_OFFER.firstMonth)}
              </Button>
              <Button
                variant="ghost"
                href="#faq"
                className="w-full border-[rgba(244,245,242,.28)] text-on-dark hover:bg-on-dark hover:text-ink"
              >
                Ainda tenho dúvidas
              </Button>
            </div>
            <p className="mt-3.5 text-center text-[14px] text-on-dark-muted">
              No app, você também pode <b className="text-on-dark">testar grátis por 3 dias</b>.
            </p>
          </div>

          <div className="p-10 max-[860px]:px-5 max-[860px]:py-7">
            <p className="flex justify-between gap-3 text-[12px] font-extrabold tracking-[.16em] text-ink uppercase">
              O que o Premium inclui{' '}
              <span className="font-semibold tracking-[.02em] text-muted normal-case">toque para ver</span>
            </p>
            <ul className="mt-4 grid list-none gap-1.5">
              {ITEMS.map((item) => (
                <OfferItem key={item.id} item={item} />
              ))}
            </ul>
            <div className="mt-[22px] mb-[18px] h-px bg-line" />
            <p className="flex flex-wrap items-baseline gap-x-[18px] gap-y-1.5 text-[14px] text-muted">
              Planos no app: <strong className="font-bold text-ink">Mensal R$ {brl(LP_OFFER.monthly)}/mês</strong>
              <strong className="font-bold text-ink">Anual R$ {brl(LP_OFFER.annual)}/ano</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

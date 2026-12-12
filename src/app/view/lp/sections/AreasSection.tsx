import { useState, type ReactNode } from 'react'

import icon from '@/assets/lp/cognix/icon.png'
import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { container, eyebrow, h2, hl, lead, section } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'
import './AreasSection.css'

type Feature = { icon: ReactNode; title: string; text: string }
type Panel = {
  key: string
  label: string
  features: Feature[]
  days: boolean[]
  time: number
  period: number
}

const DAY_LABELS = [
  ['S', 'Segunda'],
  ['T', 'Terça'],
  ['Q', 'Quarta'],
  ['Q', 'Quinta'],
  ['S', 'Sexta'],
  ['S', 'Sábado'],
  ['D', 'Domingo'],
] as const
// Questões por dia = tempo por dia ÷ 3 min por questão.
const TIMES = [
  { label: '30 min', q: 10 },
  { label: '1 h', q: 20 },
  { label: '1 h 30', q: 30 },
  { label: '2 h', q: 40 },
] as const
const PERIODS = ['Manhã', 'Tarde', 'Noite'] as const

const svgProps = {
  className: 'row-span-2 mt-px size-[22px] text-ink',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

// Valores do plano são um exemplo ilustrativo de configuração, não uma recomendação oficial.
const PANELS: Panel[] = [
  {
    key: 'primeira',
    label: 'Primeira vez',
    days: [true, true, true, true, true, false, false],
    time: 1,
    period: 2,
    features: [
      { icon: <svg {...svgProps}><circle cx="6" cy="19" r="3" /><circle cx="18" cy="5" r="3" /><path d="M12 19h4.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H12" /></svg>, title: 'Comece pela trilha', text: 'Unidades em ordem, com um checkpoint de 10 questões ao fim de cada bloco.' },
      { icon: <svg {...svgProps}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></svg>, title: 'Conheça o formato', text: '80 questões na 1ª fase e 40 acertos para passar. Treine com provas da FGV.' },
      { icon: <svg {...svgProps}><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" /></svg>, title: 'Ajuste quando quiser', text: 'Dias, tempo e meta mudam no plano a qualquer momento.' },
    ],
  },
  {
    key: 'reprovei',
    label: 'Já reprovei',
    days: [true, true, true, true, true, true, false],
    time: 2,
    period: 0,
    features: [
      { icon: <svg {...svgProps}><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>, title: 'Comece pelos seus erros', text: 'Revise os erros com o Cog ou a Nix, por voz.' },
      { icon: <svg {...svgProps}><path d="M3 3v18h18" /><path d="M8 17v-4M13 17V8M18 17v-7" /></svg>, title: 'Veja onde está o furo', text: 'Desempenho por matéria, com as faixas Bom e Atenção.' },
      { icon: <svg {...svgProps}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>, title: 'Provas anteriores', text: 'Provas da FGV de 2010 a 2026, ano a ano.' },
    ],
  },
  {
    key: 'trabalho',
    label: 'Estudo e trabalho',
    days: [true, true, true, true, false, false, false],
    time: 0,
    period: 2,
    features: [
      { icon: <svg {...svgProps}><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M10 2h4" /></svg>, title: 'Sessões curtas', text: 'Pomodoro com foco e pausa, para encaixar no seu dia.' },
      { icon: <svg {...svgProps}><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></svg>, title: 'No celular', text: 'App para iPhone e Android, para estudar onde estiver.' },
      { icon: <svg {...svgProps}><path d="m3 17 6-6 4 4 8-8" /><path d="M14 7h7v7" /></svg>, title: 'Constância conta', text: 'O plano acompanha sua constância e seu desempenho na semana.' },
    ],
  },
  {
    key: 'reta',
    label: 'Reta final',
    days: [true, true, true, true, true, true, true],
    time: 3,
    period: 1,
    features: [
      { icon: <svg {...svgProps}><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></svg>, title: 'Questões, muitas questões', text: 'Por área e por assunto, com gabarito na hora.' },
      { icon: <svg {...svgProps}><circle cx="12" cy="12" r="3" /><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.3 4.3M14.1 14.1l4.3 4.3M18.4 5.6l-4.3 4.3M9.9 14.1l-4.3 4.3" /></svg>, title: 'Mapa mental de revisão', text: 'Pontos de revisão e padrões de questão por matéria.' },
      { icon: <svg {...svgProps}><rect x="2" y="6" width="14" height="14" rx="2" /><path d="M6 2h12a2 2 0 0 1 2 2v12" /></svg>, title: 'Flashcards', text: 'Revise no seu ritmo nos dias antes da prova.' },
    ],
  },
]

const pressable =
  'cursor-pointer transition-[translate,scale,background-color,border-color] duration-150 hover:-translate-y-px hover:border-ink active:translate-y-px active:scale-[.96]'
const segBtn = (on: boolean) =>
  cn(
    pressable,
    'inline-flex h-[34px] items-center rounded-full border border-ink/10 px-3.5 text-[13px] font-bold text-muted',
    on && 'border-2 border-ink bg-lime text-ink',
  )

/** Mock do plano de estudos do app (dias × questões por dia). */
function PlanApp({ panel }: { panel: Panel }) {
  const [days, setDays] = useState(panel.days)
  const [time, setTime] = useState(panel.time)
  const [period, setPeriod] = useState(panel.period)
  // Muda a cada interação para reiniciar o "pulo" do número (0 = sem animação inicial).
  const [bump, setBump] = useState(0)

  const n = days.filter(Boolean).length
  const q = TIMES[time].q

  return (
    <div
      className="relative rounded-[24px] border border-ink/10 bg-white p-[22px] font-sans shadow-lp max-[480px]:p-4"
      aria-label={`Exemplo de plano de estudos: ${panel.label}`}
    >
      <div className="flex items-center gap-2.5 border-b border-line pb-3.5">
        <img src={icon} alt="" width="28" height="28" className="size-7 rounded-lg" />
        <b className="text-[17px] font-extrabold">Plano de estudos</b>
        <em className="ml-auto rounded-full bg-lime px-2.5 py-1 text-[12px] font-bold not-italic">{panel.label}</em>
      </div>
      <div className="mt-4">
        <small className="block text-[13px] font-bold text-muted">Quantos dias por semana?</small>
        <div className="mt-2 grid grid-cols-[repeat(7,1fr)] gap-1.5" role="group" aria-label="Dias da semana">
          {DAY_LABELS.map(([short, name], i) => (
            <button
              key={name}
              type="button"
              aria-pressed={days[i]}
              aria-label={name}
              className={cn(
                pressable,
                'grid h-[38px] place-items-center rounded-[10px] border border-ink/10 text-dim max-[480px]:h-8',
                days[i] && 'border-ink bg-ink text-lime',
              )}
              onClick={() => {
                setDays((d) => d.map((v, j) => (j === i ? !v : v)))
                setBump((b) => b + 1)
              }}
            >
              {short}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4">
        <small className="block text-[13px] font-bold text-muted">Quanto tempo por dia?</small>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group">
          {TIMES.map((t, i) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={time === i}
              data-q={t.q}
              className={segBtn(time === i)}
              onClick={() => {
                setTime(i)
                setBump((b) => b + 1)
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4">
        <small className="block text-[13px] font-bold text-muted">Melhor horário</small>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group">
          {PERIODS.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-pressed={period === i}
              className={segBtn(period === i)}
              onClick={() => {
                setPeriod(i)
                setBump((b) => b + 1)
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between rounded-[14px] bg-paper px-3.5 py-3">
        <div>
          <small className="block text-[13px] font-bold text-muted">Meta de questões na semana</small>
          <span className="mt-0.5 block text-[12.5px] font-semibold text-muted" data-pl-per="">
            {n} {n === 1 ? 'dia' : 'dias'} × {q} questões
          </span>
        </div>
        <strong
          key={bump}
          data-pl-meta=""
          className={cn(
            'font-display text-[30px] leading-none font-normal tracking-[-.03em]',
            bump > 0 && 'animate-[areas-bump_.3s_ease]',
          )}
        >
          {n * q}
        </strong>
      </div>
      <div className="mt-3.5 grid grid-cols-[1fr_1fr] gap-2">
        {['Constância', 'Desempenho'].map((t) => (
          <span
            key={t}
            className="rounded-xl border border-dashed border-ink/[.22] px-3 py-[9px] text-center text-[12.5px] font-bold text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export function AreasSection() {
  const [active, setActive] = useState(PANELS[0].key)

  return (
    <section className={section} id="areas">
      <div className={container}>
        <p {...sr(0)} className={eyebrow}>
          Plano de estudos
        </p>
        <h2 {...sr(1)} className={cn(h2, 'max-w-[560px]')}>
          Um plano para o seu <span className={hl}>momento</span>.
        </h2>
        <div
          {...sr(2)}
          data-tabs=""
          className="mt-[18px] grid grid-cols-[minmax(0,500px)_minmax(0,520px)] justify-between gap-x-12 gap-y-5 max-[960px]:grid-cols-1"
        >
          <p className={cn(lead, 'mt-0 max-w-[480px]')}>
            Você diz quantos dias tem, quanto tempo por dia e qual a meta de questões. O Cognix monta o plano e acompanha
            sua constância e seu desempenho.
          </p>
          <div
            className="m-0 flex flex-wrap justify-start gap-2 self-end max-[960px]:flex-nowrap max-[960px]:overflow-x-auto max-[960px]:pb-1"
            role="tablist"
          >
            {PANELS.map((p) => {
              const on = p.key === active
              return (
                <button
                  key={p.key}
                  type="button"
                  role="tab"
                  data-tab={p.key}
                  className={cn(
                    'h-11 rounded-full border px-[18px] text-[15px] font-bold transition-[background-color,color,translate,scale] duration-150 hover:-translate-y-px active:translate-y-px active:scale-[.98] max-[960px]:flex-none',
                    on
                      ? 'border-ink bg-ink text-on-dark shadow-[inset_0_-3px_0_var(--color-lime)]'
                      : 'border-ink/[.22] bg-white text-ink hover:border-ink',
                  )}
                  onClick={() => setActive(p.key)}
                >
                  {p.label}
                </button>
              )
            })}
          </div>
          {PANELS.map((p) => (
            <div
              key={p.key}
              data-panel={p.key}
              role="tabpanel"
              className={cn(
                'col-span-full grid-cols-[minmax(0,500px)_minmax(0,520px)] items-start justify-between gap-x-12 max-[960px]:grid-cols-1 max-[960px]:gap-y-9',
                p.key === active ? 'grid' : 'hidden',
              )}
            >
              <ul className="list-none pt-[18px]">
                {p.features.map((f) => (
                  <li
                    key={f.title}
                    className="grid grid-cols-[22px_1fr] gap-x-3.5 border-t border-line py-5 first:border-t-0 first:pt-0"
                  >
                    {f.icon}
                    <h3 className="text-[18px] leading-[1.3] font-extrabold tracking-[-.01em]">{f.title}</h3>
                    <p className="mt-1 text-[15.5px] leading-[1.5] text-muted">{f.text}</p>
                  </li>
                ))}
              </ul>
              <div className="relative">
                <span
                  className="pointer-events-none absolute top-1/2 left-1/2 h-[120%] w-[130%] -translate-1/2 bg-[radial-gradient(closest-side,rgba(198,255,0,.5),rgba(198,255,0,.16)_55%,transparent)]"
                  aria-hidden="true"
                />
                <PlanApp panel={p} />
              </div>
            </div>
          ))}
        </div>
        <div {...sr(3)} className="mt-10 flex flex-wrap gap-2.5">
          <Button href="#oferta" checkout>
            {LP_CTA}
          </Button>
          <Button variant="ghost" href="#diagnostico">
            Fazer o diagnóstico
          </Button>
        </div>
      </div>
    </section>
  )
}

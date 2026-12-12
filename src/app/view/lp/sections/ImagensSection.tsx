import { useState, type CSSProperties } from 'react'

import civil from '@/assets/lp/cognix/covers/direito_civil.jpg'
import constitucional from '@/assets/lp/cognix/covers/direito_constitucional.jpg'
import penal from '@/assets/lp/cognix/covers/direito_penal.jpg'
import etica from '@/assets/lp/cognix/covers/etica_profissional.jpg'
import icon from '@/assets/lp/cognix/icon.png'
import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { container, eyebrow, h2, hl, lead, section } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

import './ImagensSection.css'

type View = 'tempo' | 'questao' | 'gabarito'
type Band = 'bom' | 'at'
type Row = { subj: string; band: Band; pct: number; img: string }

const LIST = [
  'Aproveitamento geral, questões resolvidas e acertos',
  'Pontos fortes e matérias que precisam de reforço',
  'Faixas claras: Bom a partir de 70%, Atenção de 50% a 69%',
]
const SPARK = [29, 66, 45, 100, 57, 41, 83, 61, 33, 76]
const GAB = [true, true, false, true, true, true, false, true, false, true]
const BOM: Row[] = [
  { subj: 'Ética profissional', band: 'bom', pct: 82, img: etica },
  { subj: 'Direito Constitucional', band: 'bom', pct: 74, img: constitucional },
]
const AT: Row[] = [
  { subj: 'Direito Penal', band: 'at', pct: 61, img: penal },
  { subj: 'Direito Civil', band: 'at', pct: 53, img: civil },
]

const check = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)
const cross = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

const CHIPS: { view: View; label: string; icon: React.ReactNode }[] = [
  {
    view: 'tempo',
    label: 'Tempo total',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2M10 2h4" />
      </svg>
    ),
  },
  {
    view: 'questao',
    label: 'Por questão',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M8 17v-4M13 17V8M18 17v-7" />
      </svg>
    ),
  },
  {
    view: 'gabarito',
    label: 'Ver gabarito',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3 8-8" />
        <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
      </svg>
    ),
  },
]

const viewSmall = 'text-[12px] font-extrabold tracking-[.1em] text-muted uppercase'
const viewP = 'mt-1.5 text-[14px] leading-[1.45] text-muted'
const secEm = 'rounded-full px-[9px] py-[3px] text-[11px] font-bold tracking-[.04em] not-italic uppercase'
const stat = 'rounded-[16px] border border-ink/10 bg-paper-2 p-3.5'
const statSmall = 'block text-[12px] leading-[1.3] font-semibold text-muted'
const statStrong = 'mt-1.5 block font-display text-[28px] leading-none font-normal tracking-[-.03em]'

export function ImagensSection() {
  const [view, setView] = useState<View>('tempo')
  const [picked, setPicked] = useState<Row>(AT[0])
  const bom = picked.band === 'bom'

  const rows = (list: Row[]) => (
    <div className="mt-2.5 grid gap-3">
      {list.map((r) => (
        <button
          key={r.subj}
          type="button"
          aria-pressed={picked === r}
          data-subj={r.subj}
          data-band={r.band}
          onClick={() => setPicked(r)}
          className="group -m-1.5 grid w-[calc(100%+12px)] cursor-pointer grid-cols-[40px_1fr_44px] items-center gap-3 rounded-[14px] border-2 border-transparent bg-transparent p-1.5 text-left transition-[background-color,border-color] duration-150 hover:bg-paper-2 aria-pressed:border-ink aria-pressed:bg-paper-2"
        >
          <span className="size-10 overflow-hidden rounded-[10px] text-right text-[14px] font-extrabold tabular-nums">
            <img
              src={r.img}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-[350ms] ease-[ease] group-hover:scale-[1.03]"
            />
          </span>
          <div>
            <b className="block text-[13.5px] leading-[1.3] font-bold">{r.subj}</b>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line">
              <i
                className={cn(
                  'block h-full rounded-[inherit]',
                  r.band === 'bom' ? 'bg-lime shadow-[inset_0_0_0_1px_rgba(27,29,31,.25)]' : 'bg-ink',
                )}
                style={{ width: `${r.pct}%` }}
              />
            </div>
          </div>
          <span className="text-right text-[14px] font-extrabold tabular-nums">{r.pct}%</span>
        </button>
      ))}
    </div>
  )

  return (
    <section className={section} id="imagens">
      <div
        className={cn(
          container,
          'grid grid-cols-[minmax(0,470px)_minmax(0,580px)] items-center justify-between gap-14 max-[960px]:grid-cols-1',
        )}
      >
        <div {...sr(0)}>
          <p className={eyebrow}>Desempenho por matéria</p>
          <h2 className={cn(h2, 'max-w-[470px]')}>
            E se você estiver{' '}
            <span className="relative text-danger after:absolute after:right-0 after:bottom-[.08em] after:left-0 after:h-[.07em] after:rounded-[2px] after:bg-danger after:content-['']">
              errando
            </span>{' '}
            sem perceber?
          </h2>
          <p className={cn(lead, 'max-w-[450px]')}>
            O Cognix mostra seu aproveitamento em cada matéria e separa o que já está bom do que{' '}
            <span className={hl}>precisa de reforço</span>. Você descobre antes da prova.
          </p>
          <ul className="mt-7 grid list-none gap-3.5">
            {LIST.map((t) => (
              <li key={t} className="flex items-start gap-3 text-[17px] leading-[1.4] font-semibold">
                <span
                  className="grid size-[26px] flex-none place-items-center rounded-[7px] border-2 border-ink bg-lime text-ink [&_svg]:size-[15px]"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Resultado do último simulado">
            {CHIPS.map((c) => (
              <button
                key={c.view}
                type="button"
                data-view={c.view}
                aria-pressed={view === c.view}
                onClick={() => setView(c.view)}
                className="inline-flex h-[38px] cursor-pointer items-center gap-[7px] rounded-full border border-ink/10 bg-white px-[15px] text-[14px] font-semibold text-ink transition-[translate,scale,border-color] duration-150 hover:-translate-y-px hover:border-ink/[.22] active:translate-y-px active:scale-[.98] aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-lime [&_svg]:size-4"
              >
                {c.icon}
                {c.label}
              </button>
            ))}
          </div>
          {/* Painel ilustrativo: exemplo de um bloco de 10 questões. */}
          <div className="mt-3 min-h-[118px] max-w-[450px] rounded-[18px] border border-ink/10 bg-white px-[18px] py-4" aria-live="polite">
            <div key={view} data-panel-view={view} className="block animate-[imagens-in_.25s_ease_both]">
              {view === 'tempo' && (
                <>
                  <small className={viewSmall}>Tempo total · 10 questões</small>
                  <strong className="mt-1 block font-display text-[34px] leading-[1.05] font-normal tracking-[-.03em]">
                    20 min 50 s
                  </strong>
                  <p className={viewP}>Do início ao fim do bloco, com pausa descontada.</p>
                </>
              )}
              {view === 'questao' && (
                <>
                  <small className={viewSmall}>Por questão</small>
                  <div className="mt-2 flex h-[46px] items-end gap-[5px]">
                    {SPARK.map((h, n) => (
                      <i
                        key={n}
                        className={cn(
                          'flex-1 rounded-[4px_4px_2px_2px] bg-ink',
                          (n === 3 || n === 6) && 'bg-lime shadow-[inset_0_0_0_1.5px_var(--color-ink)]',
                        )}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <p className={viewP}>Média de ≈ 2 min por questão. As barras altas mostram onde você travou.</p>
                </>
              )}
              {view === 'gabarito' && (
                <>
                  <small className={viewSmall}>Gabarito · 7 de 10</small>
                  <div className="mt-2.5 grid grid-cols-[repeat(10,1fr)] gap-[5px]">
                    {GAB.map((ok, n) => (
                      <span
                        key={n}
                        className={cn(
                          'relative grid aspect-square place-items-center rounded-[8px] [&_svg]:size-3.5',
                          ok ? 'border-[1.5px] border-ink bg-lime text-ink' : 'bg-ink text-on-dark',
                        )}
                      >
                        <small className="absolute top-0.5 left-1 text-[8px] font-extrabold tracking-normal text-inherit uppercase opacity-70">
                          {n + 1}
                        </small>
                        {ok ? check : cross}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button href="#oferta" checkout>
              {LP_CTA}
            </Button>
            <Button href="#diagnostico" variant="ghost">
              Fazer o diagnóstico
            </Button>
          </div>
        </div>

        {/* Dados do cartão abaixo são ilustrativos (exemplo de tela), não estatísticas reais de usuários. */}
        <div className="relative" aria-label="Exemplo da tela de desempenho do Cognix" data-dp {...sr(1)}>
          <span
            className="pointer-events-none absolute top-1/2 left-1/2 h-[110%] w-[120%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(198,255,0,.55),rgba(198,255,0,.18)_55%,transparent)]"
            aria-hidden="true"
          />
          <div className="relative rounded-[24px] border border-ink/10 bg-white p-6 font-sans shadow-lp max-[520px]:p-[18px]">
            <div className="flex items-center gap-2.5">
              <img src={icon} alt="" width="28" height="28" className="size-7 rounded-[8px]" />
              <b className="text-[18px] font-extrabold tracking-[-.01em]">Desempenho</b>
              <span className="ml-auto text-[12px] font-semibold text-muted">Toque em uma matéria</span>
            </div>

            <div className="mt-[18px] grid grid-cols-[1.15fr_1fr_1fr] gap-2.5 max-[520px]:grid-cols-[repeat(2,1fr)]">
              <div className={cn(stat, 'flex items-center gap-3 max-[520px]:col-span-full')}>
                <span
                  className="grid size-[58px] flex-none place-items-center rounded-full before:col-start-1 before:row-start-1 before:size-11 before:rounded-full before:bg-lime before:content-['']"
                  style={{ '--p': 64, background: 'conic-gradient(var(--color-ink) calc(var(--p) * 1%), var(--color-line) 0)' } as CSSProperties}
                >
                  <b className="relative col-start-1 row-start-1 text-[13px] font-extrabold">64%</b>
                </span>
                <small className={statSmall}>Aproveitamento geral</small>
              </div>
              <div className={stat}>
                <small className={statSmall}>Questões resolvidas</small>
                <strong className={statStrong}>412</strong>
              </div>
              <div className={stat}>
                <small className={statSmall}>Acertos</small>
                <strong className={statStrong}>264</strong>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-[14px] font-extrabold">
              Pontos fortes <em className={cn(secEm, 'bg-lime text-ink')}>Bom · 70%+</em>
            </div>
            {rows(BOM)}

            <div className="mt-5 flex items-center justify-between text-[14px] font-extrabold">
              Precisa de reforço <em className={cn(secEm, 'bg-ink text-on-dark')}>Atenção · 50–69%</em>
            </div>
            {rows(AT)}

            <div
              key={picked.subj}
              className="mt-[18px] flex animate-[imagens-in_.25s_ease_both] items-center gap-3 rounded-[16px] bg-ink py-3 pr-3 pl-4 text-on-dark"
              data-dp-detail
              aria-live="polite"
            >
              <p className="flex-1 text-[13.5px] leading-[1.4]">
                <b data-dp-name className="block text-[14px] text-lime">
                  {picked.subj}
                </b>
                <span data-dp-msg>
                  {bom ? 'Ponto forte: mantenha o ritmo com questões da trilha.' : 'Precisa de reforço: revise com o Cog.'}
                </span>
              </p>
              <a
                className="flex-none rounded-full bg-lime px-3.5 py-2.5 text-[13px] font-extrabold text-ink transition-transform duration-150 hover:-translate-y-px active:translate-y-px active:scale-[.97]"
                href={bom ? '#funcionalidades' : '#agente'}
                data-dp-link
              >
                {bom ? 'Ver questões' : 'Revisar meus erros'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

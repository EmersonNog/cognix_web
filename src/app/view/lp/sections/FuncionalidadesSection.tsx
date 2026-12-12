import { useRef, useState, type MouseEvent, type ReactNode } from 'react'

import civil from '@/assets/lp/cognix/covers/direito_civil.jpg'
import constitucional from '@/assets/lp/cognix/covers/direito_constitucional.jpg'
import penal from '@/assets/lp/cognix/covers/direito_penal.jpg'
import etica from '@/assets/lp/cognix/covers/etica_profissional.jpg'
import administrativo from '@/assets/lp/cognix/covers/direito_administrativo.jpg'
import tributario from '@/assets/lp/cognix/covers/direito_tributario.jpg'
import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { container, eyebrow, h2, hl, section } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

const COVERS = [
  { src: civil, label: 'Direito Civil' },
  { src: constitucional, label: 'Direito Constitucional' },
  { src: penal, label: 'Direito Penal' },
  { src: etica, label: 'Ética' },
  { src: administrativo, label: 'Direito Administrativo' },
  { src: tributario, label: 'Direito Tributário' },
] as const

// O 1º item da lista é um botão expansível (como na página original).
const LIST: ReactNode[] = [
  <>
    <span className={cn(hl, 'font-display font-normal')}>17</span> matérias do Exame de Ordem
  </>,
  <>
    <span className={cn(hl, 'font-display font-normal')}>102</span> temas, de Ética a Processo Penal
  </>,
  <>
    <span className={cn(hl, 'font-display font-normal')}>75</span> unidades na trilha própria
  </>,
  <>Gabarito na hora e dica em cada questão</>,
  <>Plano de estudos do seu jeito</>,
]

type MoreItem = { title: string; text: string; extra: string }

const MORE_FIRST: MoreItem = {
  title: 'Flashcards',
  text: 'Revise no seu ritmo. Crie os seus e toque para virar.',
  extra: 'Crie seus próprios cards por matéria e revise quando quiser.',
}

const MORE: MoreItem[] = [
  { title: 'Multiplayer', text: 'Ao vivo com amigos, com PIN da sala e ranking.', extra: 'Crie uma sala, passe o PIN e dispute questões em tempo real.' },
  { title: 'Pomodoro', text: 'Foco e pausa, com sons de fundo.', extra: 'Ciclos de foco e pausa, com sons de fundo para ajudar na concentração.' },
  { title: 'Mapa mental', text: 'Conceitos centrais, aplicações, padrões de questão e pontos de revisão.', extra: 'Um mapa por matéria para revisar antes de partir para as questões.' },
  { title: 'Chat com IA', text: 'Pergunte ao Cognix: explicar matéria, resolver questão, tirar dúvida.', extra: 'Também revisa a matéria com você antes da prova.' },
  { title: 'Ofensiva diária', text: 'Sua sequência de dias de estudo, logo na tela inicial.', extra: 'Cada dia de estudo soma na sua sequência.' },
  { title: 'Tema claro e escuro', text: 'Estude de dia ou à noite no visual que preferir.', extra: 'Troque quando quiser, nas configurações do app.' },
  { title: 'iOS e Android', text: 'No iPhone ou no Android, onde você estiver.', extra: 'Feito para o celular, nas duas plataformas.' },
]

function Check({ className, svgClassName }: { className: string; svgClassName: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg className={svgClassName} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  )
}

const listCk = 'grid size-7 flex-none -mt-0.5 place-items-center rounded-[7px] border-2 border-ink bg-lime text-ink'
// Na grade "E ainda", a regra `.tc-more span` deixava o check em bloco e cinza.
const moreCk = 'block size-6 flex-none place-items-center rounded-[6px] border-2 border-ink bg-lime text-[13.5px] leading-[1.45] text-muted'

/** Antigo .tc-mi: item que abre um texto extra. */
const miBase =
  'flex size-full gap-3 rounded-2xl border border-ink/10 bg-white p-[18px] text-left text-inherit transition-[translate,scale,border-color,box-shadow] duration-[180ms] hover:-translate-y-0.5 hover:border-ink/[.22] hover:shadow-[0_12px_26px_-18px_rgba(27,29,31,.4)] active:translate-y-0 active:scale-[.99] aria-expanded:border-ink aria-expanded:hover:border-ink'

function useToggle() {
  const [open, setOpen] = useState(false)
  return { 'aria-expanded': open, onClick: () => setOpen((v) => !v) } as const
}

function ListMi() {
  const t = useToggle()
  return (
    <li className="flex items-start gap-3.5 text-[17px] leading-[1.35] font-bold">
      <button type="button" className={miBase} {...t}>
        <Check className={listCk} svgClassName="size-4" />
        <span>
          <span className={cn(hl, 'font-display font-normal')}>+2.600</span> questões reais da OAB
        </span>
      </button>
    </li>
  )
}

const plusSvg = (open: boolean) => (
  <svg
    className={cn(
      'mt-0.5 size-[18px] flex-none text-muted transition-[rotate] duration-250',
      open && 'rotate-45 text-ink',
    )}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
)

const moreB = 'block text-[15px] leading-[1.35] font-extrabold'
const moreSpan = 'mt-[3px] block text-[13.5px] leading-[1.45] text-muted'

function MoreMi({ item }: { item: MoreItem }) {
  const t = useToggle()
  const open = t['aria-expanded']
  return (
    <li className="block">
      <button type="button" className={miBase} {...t}>
        <Check className={moreCk} svgClassName="size-[13px]" />
        <div className="flex-1">
          <b className={moreB}>{item.title}</b>
          <span className={moreSpan}>{item.text}</span>
          <span
            className={cn(
              'mt-[3px] block max-h-0 overflow-hidden text-[13.5px] leading-[1.45] font-semibold text-ink transition-[max-height,margin-top] duration-250 ease-[ease]',
              open && 'mt-2 max-h-20',
            )}
          >
            {item.extra}
          </span>
        </div>
        {plusSvg(open)}
      </button>
    </li>
  )
}

const turnBase =
  'mt-3.5 inline-flex items-center gap-1.5 self-start rounded-full border border-current px-3 py-[7px] text-[12.5px] font-extrabold opacity-75 transition-[opacity,translate,scale] duration-150 hover:-translate-y-px hover:opacity-100 active:translate-y-px active:scale-[.97]'

const face =
  'flex min-h-[300px] flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-white p-[22px] backface-hidden [grid-area:1/1]'
const cardH3 = 'font-display text-[20px] leading-[1.15] font-normal tracking-[-.02em]'
const cardP = 'mt-1.5 text-[14px] leading-[1.45] text-muted'

type FlipProps = {
  dark?: boolean
  front: ReactNode
  backTitle: string
  backText: string
}

/** Cartão do bento que vira (antigo [data-flip]). */
function FlipCard({ dark, front, backTitle, backText }: FlipProps) {
  const [flipped, setFlipped] = useState(false)
  const cardRef = useRef<HTMLElement>(null)
  const frontBtn = useRef<HTMLButtonElement>(null)
  const backBtn = useRef<HTMLButtonElement>(null)

  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest('a')) return
    const on = !flipped
    setFlipped(on)
    if (cardRef.current?.contains(document.activeElement)) {
      // Foco segue para o botão da face visível depois da troca de tabIndex.
      requestAnimationFrame(() => (on ? backBtn : frontBtn).current?.focus({ preventScroll: true }))
    }
  }

  return (
    <article
      ref={cardRef}
      data-flip=""
      className="group/flip relative flex min-h-[300px] cursor-pointer flex-col rounded-[22px] perspective-[1400px] max-[620px]:min-h-0"
      onClick={onClick}
    >
      <div
        className={cn(
          'relative grid flex-1 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] transform-3d group-hover/flip:rounded-[22px] group-hover/flip:shadow-[0_14px_30px_-18px_rgba(27,29,31,.35)]',
          flipped && 'rotate-y-180',
        )}
      >
        <div
          className={cn(face, dark && 'border-ink bg-ink text-on-dark')}
          aria-hidden={flipped ? 'true' : 'false'}
        >
          {front}
          <button ref={frontBtn} type="button" className={turnBase} data-flip-btn="" aria-label="Virar cartão" tabIndex={flipped ? -1 : 0}>
            Saiba mais{' '}
            <svg className="size-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
              <path d="M21 3v5h-5" />
            </svg>
          </button>
        </div>
        <div
          className={cn(face, 'rotate-y-180 justify-center border-2 border-ink bg-lime')}
          aria-hidden={flipped ? 'false' : 'true'}
        >
          <span className="text-[12px] font-extrabold tracking-[.16em] uppercase">Cognix</span>
          <h3 className={cn(cardH3, 'mt-1.5 text-[26px] leading-[1.15]')}>{backTitle}</h3>
          <p className="mt-2.5 text-[16px] leading-[1.45] font-semibold text-ink">{backText}</p>
          <div className="mt-[22px] flex flex-wrap items-center gap-2.5">
            <Button
              href="#oferta"
              checkout
              tabIndex={flipped ? 0 : -1}
              className="bg-ink px-[22px] py-[13px] text-[15px] text-lime shadow-none"
            >
              Quero isso
            </Button>
            <button ref={backBtn} type="button" className={cn(turnBase, 'mt-0 opacity-100')} data-flip-btn="" tabIndex={flipped ? 0 : -1}>
              Voltar
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

const trailCheck = (
  <svg className="size-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)
const dot = 'grid size-6 flex-none place-items-center rounded-full border-2 border-[#3a3d40] text-ink'
const trailLi = 'flex items-center gap-2.5 text-[13px] font-semibold text-on-dark-muted'
const opt = 'flex h-8 items-center gap-[9px] rounded-[10px] border border-ink/10 px-2.5'
const optB = 'grid size-5 flex-none place-items-center rounded-md bg-paper text-[11px] font-extrabold'
const optI = 'h-1.5 flex-1 rounded-[3px] bg-line'

export function FuncionalidadesSection() {
  return (
    <section className={section} id="funcionalidades">
      <div className={container}>
        <div
          {...sr(0)}
          className="grid grid-cols-[minmax(0,420px)_minmax(0,660px)] items-center justify-between gap-14 max-[960px]:grid-cols-1"
        >
          <div>
            <p className={eyebrow}>Exame de Ordem · 1ª fase</p>
            <h2 className={h2}>
              Tudo o que cai na <span className={hl}>OAB</span>.
            </h2>
            <ul className="mt-8 grid list-none gap-[18px]">
              <ListMi />
              {LIST.map((content, i) => (
                <li key={i} className="flex items-start gap-3.5 text-[17px] leading-[1.35] font-bold">
                  <Check className={listCk} svgClassName="size-4" />
                  <span>{content}</span>
                </li>
              ))}
            </ul>
            <Button href="#oferta" checkout className="mt-9">
              {LP_CTA}
            </Button>
          </div>

          <div className="grid grid-cols-[1fr_1fr] gap-4 max-[620px]:grid-cols-[1fr]">
            <FlipCard
              backTitle="Questões reais"
              backText="Questões das provas da FGV, separadas por área e por assunto, com gabarito na hora."
              front={
                <>
                  <h3 className={cardH3}>Questões reais</h3>
                  <p className={cardP}>Por área e por assunto.</p>
                  <div className="my-auto py-2.5 text-center">
                    <span className="inline-block rounded-full bg-ink px-3.5 pt-[5px] pb-1 font-display text-[13px] tracking-[.14em] text-white">
                      MAIS DE
                    </span>
                    <br />
                    <span className="mt-2 inline-block rounded-[14px] bg-lime px-3.5 py-0.5 font-display text-[clamp(54px,6vw,72px)] leading-[1.02] tracking-[-.04em] shadow-[0_10px_40px_-10px_rgba(166,214,0,.9)]">
                      2.600
                    </span>
                    <p className="mt-2.5 text-[16px] leading-[1.45] font-semibold text-muted">questões reais da OAB</p>
                  </div>
                </>
              }
            />

            <FlipCard
              backTitle="17 matérias"
              backText="Ética, Constitucional, Civil, Penal, os processos e as demais: as 17 matérias que a 1ª fase cobra."
              front={
                <>
                  <h3 className={cardH3}>17 matérias</h3>
                  <p className={cardP}>Cada uma com sua capa, como no app.</p>
                  <div className="mt-auto grid grid-cols-[repeat(3,1fr)] gap-1.5 pt-4">
                    {COVERS.map((c) => (
                      <span
                        key={c.label}
                        className="group/cover relative aspect-square overflow-hidden rounded-[10px] bg-ink after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_40%,rgba(0,0,0,.72))] after:content-['']"
                      >
                        <img
                          src={c.src}
                          alt=""
                          loading="lazy"
                          className="size-full object-cover transition-[scale] duration-[350ms] ease-[ease] group-hover/cover:scale-[1.03]"
                        />
                        <span className="absolute right-1 bottom-[5px] left-1.5 z-1 font-serif text-[8.5px] leading-[1.1] font-bold tracking-[.04em] text-white uppercase">
                          {c.label}
                        </span>
                      </span>
                    ))}
                  </div>
                </>
              }
            />

            <FlipCard
              dark
              backTitle="Trilha com checkpoint"
              backText="Acertou 7 ou mais das 10 questões do checkpoint? O próximo bloco é liberado. Senão, revise e tente de novo."
              front={
                <>
                  <h3 className={cardH3}>75 unidades na trilha</h3>
                  <p className={cn(cardP, 'text-on-dark-muted')}>Cada bloco termina em um checkpoint de 10 questões.</p>
                  <ul className="relative mt-auto grid list-none gap-[9px] pt-4" aria-hidden="true">
                    <li className={trailLi}>
                      <span className={cn(dot, 'border-lime bg-lime')}>{trailCheck}</span>Unidade concluída
                    </li>
                    <li className={trailLi}>
                      <span className={cn(dot, 'border-lime bg-lime')}>{trailCheck}</span>Unidade concluída
                    </li>
                    <li className={cn(trailLi, 'text-on-dark')}>
                      <span className={cn(dot, 'border-lime text-lime')}>
                        <svg className="size-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 22V4l8 3 8-3v11l-8 3-8-3" />
                        </svg>
                      </span>
                      Checkpoint · 10 questões
                    </li>
                    <li className={trailLi}>
                      <span className={cn(dot, 'text-[#6b6f73]')}>
                        <svg className="size-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="11" width="14" height="10" rx="2" />
                          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                      </span>
                      Próximo bloco
                    </li>
                  </ul>
                  <div className="mt-3.5 flex items-center gap-2.5 rounded-[14px] bg-lime px-3 py-2.5 text-[13px] leading-[1.3] font-bold text-ink">
                    <svg className="size-[18px] flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="m8 12 3 3 5-6" />
                    </svg>
                    Passou! O próximo bloco da trilha foi liberado.
                  </div>
                </>
              }
            />

            <FlipCard
              backTitle="Dica em cada questão"
              backText="Travou? Peça a dica. Errou? Revise com os professores Cog e Nix, por voz."
              front={
                <>
                  <h3 className={cardH3}>Gabarito na hora</h3>
                  <p className={cardP}>E uma dica em cada questão.</p>
                  <div className="mt-auto grid gap-[7px] pt-3.5" aria-hidden="true">
                    <div className="flex justify-between text-[12px] font-bold text-muted">
                      <span>Ética profissional</span>
                      <span>Questão 3 de 10</span>
                    </div>
                    <span className="h-[7px] rounded-[4px] bg-line" />
                    <span className="h-[7px] w-[72%] rounded-[4px] bg-line" />
                    <div className={opt}>
                      <b className={optB}>A</b>
                      <i className={optI} />
                    </div>
                    <div className={cn(opt, 'border-2 border-ink bg-[rgba(198,255,0,.35)]')}>
                      <b className={cn(optB, 'bg-lime')}>B</b>
                      <i className={cn(optI, 'bg-ink/25')} />
                      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                    <div className={opt}>
                      <b className={optB}>C</b>
                      <i className={optI} />
                    </div>
                    <span className="mt-[3px] inline-flex items-center gap-1.5 justify-self-start rounded-full bg-ink px-[11px] py-[5px] text-[12px] font-bold text-lime">
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                      </svg>
                      Ver dica
                    </span>
                  </div>
                </>
              }
            />
          </div>
        </div>

        <h3 {...sr(1)} className="mt-20 font-display text-[26px] font-normal tracking-[-.02em] max-[620px]:mt-14">
          E ainda:
        </h3>
        <ul
          {...sr(2)}
          className="mt-[18px] grid list-none grid-cols-[repeat(4,1fr)] gap-3 max-[1100px]:grid-cols-[repeat(2,1fr)] max-[620px]:grid-cols-[1fr]"
        >
          {/* Como no original, o 1º item não é expansível. */}
          <li className="block">
            <Check className={moreCk} svgClassName="size-[13px]" />
            <div>
              <b className={moreB}>{MORE_FIRST.title}</b>
              <span className={moreSpan}>{MORE_FIRST.text}</span>
              <span className={moreSpan}>{MORE_FIRST.extra}</span>
            </div>
            {plusSvg(false)}
          </li>
          {MORE.map((item) => (
            <MoreMi key={item.title} item={item} />
          ))}
        </ul>
      </div>
    </section>
  )
}

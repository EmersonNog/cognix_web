import { useRef, useState, type ReactNode } from 'react'

import { brl, LP_CTA, LP_LINKS, LP_OFFER } from '@/app/model/lp/offer'
import { sr } from '@/app/controller/lp/useScrollReveal'
import icon from '@/assets/lp/cognix/icon.png'
import appStore from '@/assets/lp/icons/app-store.svg'
import googlePlay from '@/assets/lp/icons/google-play.svg'
import { Button } from '@/app/view/lp/ui/Button'
import { eyebrow, hl } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: 'Quando é a 1ª fase do 48º Exame de Ordem?',
    a: (
      <>
        Pelo edital da FGV, a data prevista é <b>domingo, 10 de janeiro de 2027</b>, das 13h às 18h
        (horário de Brasília).
      </>
    ),
  },
  {
    q: 'Quantas questões tem a prova e quantas preciso acertar?',
    a: (
      <>
        São <b>80 questões</b> de múltipla escolha. Para passar para a 2ª fase, você precisa de{' '}
        <b>40 acertos</b>.
      </>
    ),
  },
  {
    q: 'Quanto custa o Cognix?',
    a: (
      <>
        No plano mensal, o <b>primeiro mês sai por R$ {brl(LP_OFFER.firstMonth)}</b> com o cupom{' '}
        <b>{LP_OFFER.coupon}</b>, o que já cobre a prova de 10/01. Depois, R$ {brl(LP_OFFER.monthly)} por mês,
        sem fidelidade. O acesso libera todas as questões, trilhas, análise de desempenho, plano de estudos e
        os professores por voz Cog e Nix (até 2 horas por mês).
      </>
    ),
  },
  {
    q: 'As questões são reais da OAB?',
    a: 'Sim. São mais de 2.600 questões reais do Exame de Ordem, das provas aplicadas pela FGV de 2010 a 2026, organizadas por matéria e por assunto.',
  },
  {
    q: 'Quais matérias estão no app?',
    a: 'As 17 matérias do Exame de Ordem, divididas em 102 temas, de Ética Profissional a Processo Penal, passando por Direito Civil, Constitucional, Administrativo, Penal, Tributário, do Trabalho e as demais.',
  },
  {
    q: 'Como funcionam os professores por voz?',
    a: 'Você conversa com o Cog ou com a Nix como numa ligação: pode pedir para explicar um tema, fazer uma pergunta ou revisar seus erros. Eles também dão dicas durante as questões. No Premium, são até 2 horas de conversa por mês.',
  },
  {
    q: 'Funciona no iPhone e no Android?',
    a: 'Sim, o Cognix é feito para iOS e Android, com tema claro e escuro.',
  },
  {
    q: 'Posso testar antes de pagar?',
    a: 'Pode. Baixe o app e use o teste grátis de 3 dias para conhecer as questões, a trilha e o desempenho antes de assinar.',
  },
  {
    q: 'Quais são os planos?',
    a: `O Premium tem plano Mensal de R$ ${brl(LP_OFFER.monthly)}/mês (primeiro mês por R$ ${brl(LP_OFFER.firstMonth)} com o cupom ${LP_OFFER.coupon}) e Anual de R$ ${brl(LP_OFFER.annual)}/ano. Você pode cancelar o mensal quando quiser.`,
  },
]

const storeCls =
  'inline-flex h-[54px] items-center gap-2.5 rounded-[12px] border border-[rgba(244,245,242,.45)] bg-black pr-[18px] pl-3.5 text-left text-white transition-[translate,scale,border-color] duration-[180ms] ease-[ease] hover:-translate-y-0.5 hover:border-white active:translate-y-px active:scale-[.98]'

function StoreLabel({ small, name }: { small: string; name: string }) {
  return (
    <span>
      <small className="block text-[10px] leading-[1.1] tracking-[.02em] text-white/80">
        {small}
      </small>
      <strong className="block text-[18px] leading-[1.15] font-semibold tracking-[-.01em]">
        {name}
      </strong>
    </span>
  )
}

export function CtaFaqSection() {
  // Altura máxima de cada resposta: null = fechada (como o main.js, guarda o scrollHeight ao abrir).
  const [heights, setHeights] = useState<(number | null)[]>(() => FAQ.map(() => null))
  const answers = useRef<(HTMLDivElement | null)[]>([])
  const allOpen = heights.every((h) => h !== null)

  const toggle = (i: number) =>
    setHeights((prev) =>
      prev.map((h, j) => (j === i ? (h === null ? (answers.current[j]?.scrollHeight ?? 0) : null) : h)),
    )

  const toggleAll = () => {
    const open = !allOpen
    setHeights(FAQ.map((_, j) => (open ? (answers.current[j]?.scrollHeight ?? 0) : null)))
  }

  return (
    <>
      <section
        id="cta-final"
        className="relative isolate overflow-hidden bg-ink py-32 text-center text-on-dark before:absolute before:top-[30%] before:left-1/2 before:-z-1 before:h-[420px] before:w-[520px] before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[radial-gradient(closest-side,rgba(198,255,0,.18),transparent)] before:content-['']"
      >
        <div className="mx-auto max-w-[760px] px-6">
          <img
            className="mx-auto size-[104px] rounded-[26px] shadow-[0_0_40px_rgba(198,255,0,.45)]"
            src={icon}
            alt="Cognix"
            {...sr(0)}
          />
          <h2
            className="mt-[30px] font-display text-[clamp(44px,6.4vw,84px)] leading-[1.02] font-normal tracking-[-.04em] text-on-dark"
            {...sr(1)}
          >
            Baixe grátis
            <br />
            <span className={cn(hl, 'mt-1 inline-block px-[.16em] pt-0 pb-[.04em]')}>agora</span>
          </h2>
          <div className="mt-[34px] flex flex-wrap justify-center gap-3" {...sr(2)}>
            {/* TODO: link da App Store (app ainda sem id publicado) */}
            <a href="#" className={storeCls}>
              <img className="size-[26px] object-contain" src={appStore} alt="" />
              <StoreLabel small="Baixar na" name="App Store" />
            </a>
            <a href={LP_LINKS.playStore} target="_blank" rel="noopener" className={storeCls}>
              <img className="size-[26px] object-contain" src={googlePlay} alt="" />
              <StoreLabel small="DISPONÍVEL NO" name="Google Play" />
            </a>
          </div>
          <p className="mt-[30px] text-[15px] text-on-dark-muted" {...sr(3)}>
            Quer tudo liberado até a prova? O primeiro mês do plano mensal sai por R$ {brl(LP_OFFER.firstMonth)}.
          </p>
          <Button href="#oferta" checkout className="mt-3.5" {...sr(4)}>
            {LP_CTA}
          </Button>
        </div>
      </section>

      <section id="contato" className="pt-16">
        <div className="mx-auto max-w-[908px] px-6">
          <div
            className="flex flex-wrap items-center justify-between gap-6 rounded-[22px] border border-[#E3E4E0] bg-white px-8 py-7 max-[620px]:flex-col max-[620px]:items-start max-[620px]:p-6"
            {...sr(0)}
          >
            <div>
              <h2 className="font-display text-[clamp(22px,2.2vw,28px)] leading-[1.15] font-normal tracking-[-.02em] text-ink">
                Ainda ficou com alguma dúvida?
              </h2>
              <p className="mt-1.5 text-[16px] text-muted">Fale com o time do Cognix.</p>
            </div>
            {/* TODO: canal de suporte (e-mail ou WhatsApp) não informado */}
            <Button href="#" variant="dark" className="max-[620px]:w-full">
              Falar com o suporte
            </Button>
          </div>
        </div>
      </section>

      <section id="faq" className="pt-24 pb-28 max-[620px]:pt-[72px] max-[620px]:pb-20">
        <div className="mx-auto max-w-[908px] px-6">
          <p className={cn(eyebrow, 'block text-center')} {...sr(0)}>
            Dúvidas
          </p>
          <h2
            className="text-center font-display text-[clamp(30px,3.6vw,48px)] leading-[1.05] font-normal tracking-[-.03em] text-ink"
            {...sr(1)}
          >
            Perguntas <span className={hl}>frequentes</span>
          </h2>
          <div
            className="mx-auto mt-8 flex max-w-[860px] justify-end max-[560px]:justify-center"
            {...sr(2)}
          >
            <Button variant="ghost" size="sm" aria-pressed={allOpen} onClick={toggleAll}>
              {allOpen ? 'Fechar todas' : 'Abrir todas'}
            </Button>
          </div>
          <div className="mx-auto mt-3.5 max-w-[860px] border-t border-[#E3E4E0]" {...sr(3)}>
            {FAQ.map((item, i) => {
              const h = heights[i]
              const open = h !== null
              return (
                <div key={item.q} className={cn('border-b border-[#E3E4E0]', open && 'is-open')}>
                  <button
                    type="button"
                    className="group -mx-3 flex w-[calc(100%+24px)] items-center justify-between gap-4 rounded-[14px] px-3 py-[22px] text-left text-[18px] leading-[1.35] font-bold text-ink transition-[background-color] duration-150 hover:bg-white max-[620px]:text-[16px]"
                    onClick={() => toggle(i)}
                  >
                    <span>{item.q}</span>
                    <span
                      className={cn(
                        'grid size-9 flex-none place-items-center rounded-[10px] border-[1.5px] border-ink bg-white text-ink [transition:background-color_.15s,rotate_.25s] group-hover:bg-lime',
                        open && 'rotate-45 bg-lime',
                      )}
                      aria-hidden="true"
                    >
                      <svg
                        className="size-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    ref={(el) => {
                      answers.current[i] = el
                    }}
                    className="max-h-0 overflow-hidden text-muted transition-[max-height] duration-300 ease-[ease]"
                    style={{ maxHeight: open ? h : 0 }}
                  >
                    <div className="pr-14 pb-6 text-[16.5px] leading-[1.6] text-muted max-[620px]:pr-0 [&_b]:text-ink">
                      {item.a}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div
            className="mx-auto mt-10 flex max-w-[860px] flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-[20px] bg-ink px-[26px] py-[22px] text-on-dark max-[560px]:px-[18px]"
            {...sr(4)}
          >
            <p className="font-display text-[clamp(19px,1.8vw,23px)] leading-[1.2] tracking-[-.02em]">
              Pronto para treinar com questões reais?
            </p>
            <div className="flex flex-wrap gap-2.5 max-[560px]:w-full">
              <Button href="#oferta" checkout className="max-[560px]:w-full">
                {LP_CTA}
              </Button>
              {/* TODO: canal de suporte (e-mail ou WhatsApp) não informado */}
              <Button
                href="#contato"
                variant="ghost"
                className="border-[rgba(244,245,242,.28)] text-on-dark hover:bg-on-dark hover:text-ink max-[560px]:w-full"
              >
                Falar com o suporte
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

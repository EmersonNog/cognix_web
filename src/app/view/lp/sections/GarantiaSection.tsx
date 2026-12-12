import { useState } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_LINKS } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { cn } from '@/app/view/lp/ui/cn'
import { hl } from '@/app/view/lp/ui/classes'

import './GarantiaSection.css'

const STEPS = [
  { title: 'Baixe o app', text: 'No Google Play ou na App Store.' },
  { title: 'Escolha a OAB', text: 'Na pergunta "Para qual prova você vai estudar?".' },
  { title: '3 dias de acesso completo', text: 'Use questões, trilha e professores antes de decidir.' },
] as const

/** Ramo de louro ao lado do "3" (o da direita é espelhado). */
function Laurel({ mirrored }: { mirrored?: boolean }) {
  return (
    <svg
      viewBox="0 0 46 96"
      fill="currentColor"
      className={cn('h-[88px] w-10 max-w-full text-ink', mirrored && '-scale-x-100')}
    >
      <path d="M34 6C14 22 8 52 24 90" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <ellipse cx="25" cy="18" rx="3" ry="8" transform="rotate(35 25 18)" />
      <ellipse cx="18" cy="30" rx="3" ry="8" transform="rotate(20 18 30)" />
      <ellipse cx="14" cy="44" rx="3" ry="8" transform="rotate(5 14 44)" />
      <ellipse cx="14" cy="58" rx="3" ry="8" transform="rotate(-10 14 58)" />
      <ellipse cx="17" cy="72" rx="3" ry="8" transform="rotate(-25 17 72)" />
      <ellipse cx="24" cy="25" rx="2.6" ry="7" transform="rotate(70 24 25)" />
      <ellipse cx="20" cy="39" rx="2.6" ry="7" transform="rotate(60 20 39)" />
      <ellipse cx="20" cy="53" rx="2.6" ry="7" transform="rotate(50 20 53)" />
      <ellipse cx="22" cy="67" rx="2.6" ry="7" transform="rotate(40 22 67)" />
      <ellipse cx="27" cy="80" rx="2.6" ry="7" transform="rotate(30 27 80)" />
    </svg>
  )
}

export function GarantiaSection() {
  const [open, setOpen] = useState(false)

  return (
    <section id="garantia" className="pt-14 pb-28 max-[760px]:pt-10 max-[760px]:pb-20">
      <div className="mx-auto max-w-[1040px] px-6">
        <div
          {...sr(0)}
          className="grid grid-cols-[auto_1fr] items-center gap-12 rounded-[28px] border border-[#E3E4E0] bg-white px-12 py-11 max-[760px]:grid-cols-[1fr] max-[760px]:justify-items-center max-[760px]:gap-7 max-[760px]:px-6 max-[760px]:py-9 max-[760px]:text-center"
        >
          <div className="flex flex-col items-center" aria-hidden="true">
            <div className="flex items-center gap-0.5">
              <Laurel />
              <strong className="grid min-w-[100px] place-items-center rounded-[16px] bg-lime px-3.5 pb-1.5 font-display text-[104px] leading-none font-normal tracking-[-.05em] text-ink">
                3
              </strong>
              <Laurel mirrored />
            </div>
            <span className="mt-3 rounded-full bg-ink px-3 py-[5px] text-[12px] font-extrabold tracking-[.16em] text-on-dark uppercase">
              3 dias grátis
            </span>
          </div>
          <div>
            <h2 className="font-display text-[clamp(30px,3.4vw,44px)] leading-[1.05] font-normal tracking-[-.03em] text-ink">
              Teste grátis por <span className={hl}>3 dias</span>.
            </h2>
            <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-muted">
              Baixe o Cognix, escolha a OAB e use o teste grátis de 3 dias direto no app. Resolva questões, siga a
              trilha e veja seu desempenho antes de decidir.
            </p>
            <div className="mt-[26px] flex flex-wrap gap-2.5 max-[760px]:justify-center">
              <Button
                variant="dark"
                href={LP_LINKS.playStore}
                target="_blank"
                rel="noopener"
                className="max-[480px]:w-full"
              >
                Baixar no Google Play
              </Button>
              <Button variant="ghost" href="#oferta" className="max-[480px]:w-full">
                Ver a oferta
              </Button>
              <Button
                variant="ghost"
                className="group max-[480px]:w-full"
                aria-expanded={open}
                aria-controls="gt-steps"
                onClick={() => setOpen((v) => !v)}
              >
                Como funciona o teste{' '}
                <span
                  className="inline-block transition-transform duration-200 group-aria-expanded:rotate-180"
                  aria-hidden="true"
                >
                  ↓
                </span>
              </Button>
            </div>
            {/* Na referência o `display: grid` da seção vencia o `hidden`: a lista fica sempre visível */}
            <ol className="mt-[18px] grid list-none grid-cols-[repeat(3,1fr)] gap-2.5 max-[760px]:grid-cols-[1fr]" id="gt-steps">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="flex animate-[garantia-in_.3s_ease_both] items-start gap-3 rounded-[14px] bg-[#F1F2EE] p-3.5 text-left text-[14px] leading-[1.45] text-muted nth-2:[animation-delay:.06s] nth-3:[animation-delay:.12s]"
                >
                  <span className="grid size-7 flex-none place-items-center rounded-[8px] border-2 border-ink bg-lime font-display text-[14px] text-ink">
                    {i + 1}
                  </span>
                  <div>
                    <b className="block text-[15px] text-ink">{step.title}</b>
                    {step.text}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

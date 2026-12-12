import type { ReactNode } from 'react'

import { useCountdown } from '@/app/controller/lp/useCountdown'
import { sr } from '@/app/controller/lp/useScrollReveal'
import type { FoldCtaContent } from '@/app/view/lp/sections/foldCtas'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { container } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

/** "Faltam N dias" com o número ao vivo (verde nas faixas escuras). */
export function DaysLeft() {
  const { days } = useCountdown()
  return <b className="text-ink group-data-[dark]/fc:text-lime">{days} dias</b>
}

/** Destaque no subtítulo da faixa (verde nas faixas escuras). */
export function B({ children }: { children: ReactNode }) {
  return <b className="text-ink group-data-[dark]/fc:text-lime">{children}</b>
}

const ctaBtn = 'px-[22px] py-3.5 text-[15px] max-[620px]:w-full'

/** Faixa de CTA entre dobras (antigo .fold-cta / .fold-cta--dark). */
export function FoldCta({ title, sub, link, dark }: FoldCtaContent) {
  return (
    <div
      aria-label="Chamada para ação"
      data-dark={dark ? '' : undefined}
      className={cn('group/fc pt-2 pb-[72px]', dark && 'bg-ink pt-0')}
    >
      <div className={container}>
        <div
          {...sr(0, 'pop')}
          className={cn(
            'flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-ink/10 bg-white px-[26px] py-[22px] max-[620px]:flex-col max-[620px]:items-stretch max-[620px]:text-center',
            dark && 'border-white/[.08] bg-ink-2 text-on-dark',
          )}
        >
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-display text-[clamp(19px,1.8vw,24px)] leading-[1.15] tracking-[-.02em]">
              {title}
            </span>
            <span className={cn('text-[14px] text-muted', dark && 'text-on-dark-muted')}>{sub}</span>
          </div>
          <div className="flex flex-wrap gap-2.5 max-[620px]:flex-col">
            <Button
              variant="ghost"
              href={link.href}
              className={cn(
                ctaBtn,
                'group/arw bg-transparent text-ink hover:bg-ink hover:text-on-dark',
                dark && 'border-white/[.22] text-on-dark hover:bg-on-dark hover:text-ink',
              )}
            >
              {link.label}{' '}
              <span className="inline-block transition-transform duration-200 ease-[ease] group-hover/arw:translate-x-[3px]">
                →
              </span>
            </Button>
            <Button href="#oferta" checkout className={ctaBtn}>
              {LP_CTA}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'

import { useCountdown } from '@/app/controller/lp/useCountdown'
import { brl, LP_CTA, LP_OFFER } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import icon from '@/assets/lp/cognix/icon.png'

const countBox =
  'inline-flex items-baseline gap-0.5 rounded-[6px] bg-ink px-[7px] py-0.5 font-display text-[12.5px] text-lime tabular-nums'
const countUnit = 'font-sans text-[10px] font-bold text-on-dark'

/** Faixa da oferta (com contagem até a 1ª fase) e o cabeçalho com logo + compra. */
export function TopbarSection() {
  const { days, hours, minutes } = useCountdown()
  const [open, setOpen] = useState(true)

  return (
    <>
      {open && (
        <div
          id="topbar"
          role="region"
          aria-label="Oferta do primeiro mês"
          className="relative z-60 border-b border-ink/12 bg-lime text-[13px] leading-[1.3] text-ink"
        >
          <div className="flex min-h-[38px] flex-wrap items-center justify-center gap-3.5 py-1.5 pr-12 pl-4 text-center max-[620px]:gap-2">
            <span className="text-[11.5px] font-extrabold tracking-[.14em] uppercase">
              1º mês por{' '}
              <b className="font-display text-[13px] font-normal tracking-normal">R$ {brl(LP_OFFER.firstMonth)}</b> com o
              cupom {LP_OFFER.coupon}
            </span>
            <span className="size-1 rounded-full bg-ink opacity-50 max-[620px]:hidden" />
            <span className="inline-flex items-center gap-1.5 font-semibold" aria-label="Contagem regressiva para a 1ª fase">
              Faltam
              <span className={countBox}>
                <b>{days}</b>
                <small className={countUnit}>d</small>
              </span>
              <span className={countBox}>
                <b>{hours}</b>
                <small className={countUnit}>h</small>
              </span>
              <span className={countBox}>
                <b>{minutes}</b>
                <small className={countUnit}>min</small>
              </span>
            </span>
          </div>
          <button
            type="button"
            className="absolute inset-y-0 right-3 my-auto grid size-[26px] place-items-center rounded-full text-ink hover:bg-ink/10"
            data-dismiss="#topbar"
            aria-label="Fechar aviso"
            onClick={() => setOpen(false)}
          >
            <svg
              className="size-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}

      <header id="nav" className="relative z-50 h-[72px] border-b border-line bg-paper max-[620px]:h-[62px]">
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center justify-center px-8 max-[620px]:justify-start max-[620px]:px-4">
          <a href="#" className="inline-flex items-center gap-2.5 text-ink" aria-label="Cognix, início">
            <img
              src={icon}
              alt=""
              width="36"
              height="36"
              className="size-9 rounded-[10px] max-[620px]:size-[30px] max-[620px]:rounded-[8px]"
            />
            <span className="font-display text-[28px] leading-none tracking-[-.04em] max-[620px]:text-[24px]">
              cognix
            </span>
          </a>
          {/* Centralizado por inset + margem automática: o translate fica livre para o hover/press do Button */}
          <Button
            href="#oferta"
            checkout
            size="sm"
            className="absolute inset-y-0 right-8 my-auto h-fit shadow-[inset_0_0_0_2px_var(--color-ink)] max-[620px]:right-4 max-[620px]:px-3.5 max-[620px]:py-2 max-[620px]:text-[12.5px]"
          >
            {LP_CTA}
          </Button>
        </div>
      </header>
    </>
  )
}

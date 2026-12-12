import {
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react'

import { LP_OFFER } from '@/app/model/lp/offer'
import { cn } from '@/app/view/lp/ui/cn'

export type ButtonVariant = 'primary' | 'dark' | 'ghost' | 'accent'

const base =
  'relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-[16px] font-bold whitespace-nowrap transition-[translate,scale,box-shadow,filter] duration-[180ms] ease-[ease] hover:-translate-y-0.5 hover:brightness-[1.06] active:translate-y-px active:scale-[.98] active:brightness-[.96]'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-lime font-sans font-extrabold text-ink shadow-btn-primary',
  dark: 'bg-ink text-on-dark',
  ghost: 'border border-ink/[.22] text-ink hover:bg-white',
  accent: 'bg-lime text-[#0b0b10]',
}

type Ripple = { id: number; x: number; y: number; size: number }

type CommonProps = {
  variant?: ButtonVariant
  size?: 'md' | 'sm'
  block?: boolean
  /** Botão de compra: marca `data-checkout` (ver useLpGlobalClicks). */
  checkout?: boolean
  children: ReactNode
  className?: string
}

type AsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
type AsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

/** Antigo .btn (.btn-primary/.btn-dark/.btn-ghost, .btn-sm, .btn-block) com a ondulação de clique. */
export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', size = 'md', block, checkout, children, className, ...rest } = props
  const [ripples, setRipples] = useState<Ripple[]>([])

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    const r = event.currentTarget.getBoundingClientRect()
    const size = Math.max(r.width, r.height)
    const ripple = {
      id: event.timeStamp,
      x: event.clientX - r.left - size / 2,
      y: event.clientY - r.top - size / 2,
      size,
    }
    setRipples((list) => [...list, ripple])
    window.setTimeout(() => setRipples((list) => list.filter((it) => it.id !== ripple.id)), 600)
  }

  const classes = cn(
    base,
    variants[variant],
    size === 'sm' && 'px-[18px] py-2.5 text-[14px]',
    block && 'w-full',
    className,
  )
  const content = (
    <>
      {children}
      {ripples.map((it) => (
        <span
          key={it.id}
          aria-hidden="true"
          className="pointer-events-none absolute scale-0 animate-cx-ripple rounded-full bg-current opacity-[.22]"
          style={{ left: it.x, top: it.y, width: it.size, height: it.size }}
        />
      ))}
    </>
  )
  const checkoutAttr = checkout ? { 'data-checkout': LP_OFFER.checkoutPlan } : {}

  if (rest.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a
        {...anchorProps}
        {...checkoutAttr}
        className={classes}
        onPointerDown={(e) => {
          onPointerDown(e)
          anchorProps.onPointerDown?.(e)
        }}
      >
        {content}
      </a>
    )
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button
      type="button"
      {...buttonProps}
      {...checkoutAttr}
      className={classes}
      onPointerDown={(e) => {
        onPointerDown(e)
        buttonProps.onPointerDown?.(e)
      }}
    >
      {content}
    </button>
  )
}

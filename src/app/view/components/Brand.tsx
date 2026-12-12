import clsx from 'clsx'

import cognixIcon from '@/assets/lp/cognix/icon.png'

type BrandProps = {
  href?: string
  className?: string
  logoClassName?: string
  logoWrapperClassName?: string
  orientation?: 'horizontal' | 'vertical'
  textClassName?: string
}

export function Brand({
  href = '#',
  className,
  logoClassName,
  logoWrapperClassName,
  orientation = 'horizontal',
  textClassName,
}: BrandProps) {
  return (
    <a
      href={href}
      className={clsx(
        'flex font-[family-name:var(--font-display)] text-[24px] font-normal tracking-[-0.02em] text-[var(--ink)]',
        orientation === 'vertical'
          ? 'flex-col items-start gap-3'
          : 'items-center gap-[10px]',
        className,
      )}
    >
      <span
        className={clsx(
          'grid h-[40px] w-[40px] place-items-center overflow-hidden rounded-[11px]',
          logoWrapperClassName,
        )}
      >
        <img
          src={cognixIcon}
          alt=""
          className={clsx(
            'h-full w-full object-cover',
            logoClassName,
          )}
        />
      </span>
      <span className={clsx('leading-none tracking-[-0.04em]', textClassName)}>cognix</span>
    </a>
  )
}

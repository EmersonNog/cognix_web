import clsx from 'clsx'
import { Smartphone } from 'lucide-react'

import { GOOGLE_PLAY_URL } from '@/app/model/app-links'
import { navItems } from '@/app/model/landing-navigation'
import { Brand } from '@/app/view/components/Brand'
import { containerClass } from '@/app/view/viewTokens'

type HeaderSectionProps = {
  isScrolled: boolean
}

export function HeaderSection({ isScrolled }: HeaderSectionProps) {
  return (
    <header
      id="nav"
      className={clsx(
        'sticky top-0 z-40 border-b border-transparent bg-[#f1f2ee]/[0.85] backdrop-blur-[14px] transition-[border-color,background] duration-200',
        isScrolled && 'border-b-[var(--border)] bg-[#f1f2ee]/[0.96]',
      )}
    >
      <div className={`${containerClass} flex h-[72px] items-center justify-between gap-6`}>
        <Brand href="/" className="text-[26px]" logoWrapperClassName="h-[36px] w-[36px] rounded-[10px]" />

        <nav
          aria-label="Seções"
          className="flex items-center gap-[6px] max-[860px]:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-[10px] px-[14px] py-[10px] text-[15px] font-medium text-[var(--slate)] transition-colors duration-150 hover:bg-[var(--bg-muted)] hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[10px]">
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Baixar o app Cognix na Google Play"
            className="group inline-flex h-[46px] items-center gap-3 rounded-[999px] border border-[var(--border)] bg-white px-4 text-left text-[var(--ink)] shadow-[var(--shadow-sm)] backdrop-blur-[8px] transition-[transform,border-color,background] duration-150 hover:-translate-y-px hover:border-[rgba(27,29,31,0.38)] hover:bg-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--primary-50)] text-[var(--ink)] transition-colors duration-150 group-hover:bg-[var(--primary)] group-hover:text-[var(--ink)]">
              <Smartphone className="h-4 w-4" strokeWidth={2.3} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--slate-2)]">
                Baixar app
              </span>
              <span className="mt-1 text-[14px] font-bold text-[var(--ink)]">
                Google Play
              </span>
            </span>
          </a>
        </div>
      </div>
    </header>
  )
}

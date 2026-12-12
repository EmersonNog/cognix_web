import { useEffect, useState } from 'react'

import { useCountdown } from '@/app/controller/lp/useCountdown'
import { brl, LP_CTA, LP_LINKS, LP_OFFER } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import icon from '@/assets/lp/cognix/icon.png'
import appStore from '@/assets/lp/icons/app-store.svg'
import googlePlay from '@/assets/lp/icons/google-play.svg'

type FooterLink = { label: string; href: string; external?: boolean }

const COGNIX_LINKS: FooterLink[] = [
  { label: 'Planos', href: '#oferta' },
  { label: 'Questões x aula', href: '#comparativo' },
  { label: 'Contagem regressiva', href: '#contagem' },
  { label: 'Perguntas frequentes', href: '#faq' },
]

const LEGAL_LINKS: FooterLink[] = [
  { label: 'Termos de uso', href: 'https://mkt.cognix-hub.com/termos-de-uso', external: true },
  { label: 'Política de privacidade', href: 'https://mkt.cognix-hub.com/politica-de-privacidade', external: true },
]

const colTitle = 'text-[12px] font-extrabold tracking-[.16em] text-ink uppercase'
const store =
  'inline-flex h-[50px] min-w-[168px] items-center gap-2.5 rounded-[12px] bg-black pr-4 pl-3 text-white transition-[translate,scale] duration-[180ms] ease-[ease] hover:-translate-y-0.5 active:translate-y-px active:scale-[.98]'
const storeSmall = 'block text-[10px] leading-[1.1] text-white/80'
const storeName = 'block text-[16px] leading-[1.15] font-semibold'
const countNum = 'font-display text-[18px] font-normal text-on-dark tabular-nums'

function LinkList({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h4 className={colTitle}>{title}</h4>
      <ul className="mt-5 grid list-none gap-3.5">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-[15px] font-medium text-muted transition-colors duration-150 ease-[ease] hover:text-ink"
              {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Barra fixa de compra; some enquanto #oferta está na tela. */
function StickyCta() {
  const { days, hours, minutes, seconds } = useCountdown()
  // null = observador ainda não respondeu (sem aria-hidden/tabindex, como no original)
  const [hidden, setHidden] = useState<boolean | null>(null)

  useEffect(() => {
    const oferta = document.getElementById('oferta')
    if (!oferta || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setHidden(e.isIntersecting)),
      { threshold: 0.15 },
    )
    io.observe(oferta)
    return () => io.disconnect()
  }, [])

  return (
    <div
      id="sticky-cta"
      aria-hidden={hidden === null ? undefined : hidden}
      className={`fixed inset-x-0 bottom-0 z-45 flex h-[72px] items-center border-t border-on-dark/12 bg-ink text-on-dark transition-[translate] duration-300 ease-[ease] ${hidden ? 'translate-y-full' : ''}`}
    >
      <div className="mx-auto flex w-full max-w-[908px] items-center justify-between gap-4 px-6 max-[420px]:px-3.5">
        <div className="flex min-w-0 items-center gap-[22px]">
          <div data-offer-price={LP_OFFER.firstMonth}>
            <small className="block text-[11px] font-bold tracking-[.14em] text-on-dark-muted uppercase">
              1º mês
            </small>
            <strong className="block font-display text-[24px] leading-[1.1] font-normal tracking-[-.02em] whitespace-nowrap text-lime max-[420px]:text-[20px]">
              R$ {brl(LP_OFFER.firstMonth)}{' '}
              <span className="font-sans text-[13px] font-semibold tracking-normal text-on-dark">
                · cupom {LP_OFFER.coupon}
              </span>
            </strong>
          </div>
          <div
            className="flex items-baseline gap-1 border-l border-on-dark/16 pl-[22px] text-[13px] whitespace-nowrap text-on-dark-muted max-[760px]:hidden"
            aria-label="Tempo até a 1ª fase"
          >
            <em className="mr-1.5 not-italic">Prova em</em>
            <b className={countNum}>{days}</b>d <b className={countNum}>{hours}</b>h{' '}
            <b className={countNum}>{minutes}</b>m{' '}
            <b className="inline-block min-w-[1.3em] text-right font-display text-[18px] font-normal text-lime tabular-nums">
              {seconds}
            </b>
            s
          </div>
        </div>
        <Button
          href="#oferta"
          checkout
          tabIndex={hidden === null ? undefined : hidden ? -1 : 0}
          className="px-6 py-3.5 text-[15px] max-[420px]:px-4 max-[420px]:py-3 max-[420px]:text-[14px]"
        >
          {LP_CTA}
        </Button>
      </div>
    </div>
  )
}

export function FooterSection() {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    // Foco volta ao primeiro controle da página, como no original
    document.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true })
  }

  return (
    <>
      <footer id="footer" className="border-t border-line bg-paper pt-[72px] pb-8 text-muted">
        <div className="mx-auto max-w-[1140px] px-6">
          <div className="grid grid-cols-[1.6fr_1fr_1fr_1.1fr] gap-8 max-[960px]:grid-cols-[repeat(2,1fr)] max-[560px]:grid-cols-[1fr]">
            <div>
              <a href="#" className="inline-flex items-center gap-2.5" aria-label="Cognix">
                <img src={icon} alt="" className="size-10 rounded-[11px]" />
                <span className="font-display text-[28px] leading-none tracking-[-.04em] text-ink">cognix</span>
              </a>
              <p className="mt-[18px] max-w-[340px] text-[15px] leading-[1.55]">
                Questões reais da OAB, trilha com checkpoint, professores por voz e plano de estudos em um só app.
              </p>
              <a
                className="mt-3.5 inline-block text-[15px] font-semibold text-ink underline-offset-3 hover:underline"
                href="https://app.cognix-hub.com"
                target="_blank"
                rel="noopener"
              >
                app.cognix-hub.com
              </a>
              {/* TODO: e-mail de suporte e perfis sociais (Instagram, TikTok, LinkedIn) do Cognix não informados */}
            </div>
            <LinkList title="Cognix" links={COGNIX_LINKS} />
            <LinkList title="Legal" links={LEGAL_LINKS} />
            <div>
              <h4 className={colTitle}>Baixe o app</h4>
              <div className="mt-5 flex flex-col items-start gap-2.5">
                <a href={LP_LINKS.playStore} target="_blank" rel="noopener" className={store}>
                  <img src={googlePlay} alt="" className="size-6 object-contain" />
                  <span>
                    <small className={storeSmall}>DISPONÍVEL NO</small>
                    <strong className={storeName}>Google Play</strong>
                  </span>
                </a>
                {/* TODO: link da App Store (app ainda sem id publicado) */}
                <a href="#" className={store}>
                  <img src={appStore} alt="" className="size-6 object-contain" />
                  <span>
                    <small className={storeSmall}>Baixar na</small>
                    <strong className={storeName}>App Store</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-t border-line pt-[22px] text-[13.5px]">
            <p className="font-semibold text-ink">© 2026 Cognix</p>
            <p className="max-w-[560px] flex-1">OAB e FGV são marcas de seus titulares; o Cognix não é afiliado.</p>
            <Button
              variant="ghost"
              size="sm"
              className="flex-none text-ink hover:bg-ink hover:text-on-dark max-[560px]:w-full"
              data-ft-top
              onClick={toTop}
            >
              Voltar ao topo <span aria-hidden="true">↑</span>
            </Button>
          </div>
        </div>
      </footer>

      <StickyCta />
    </>
  )
}

import { useEffect } from 'react'

const FLASH: Keyframe[] = [
  { boxShadow: '0 0 0 0 rgba(198,255,0,0)', offset: 0 },
  { boxShadow: '0 0 0 10px rgba(198,255,0,.75)', offset: 0.25 },
  { boxShadow: '0 0 0 0 rgba(198,255,0,0)', offset: 1 },
]

/**
 * - Links para #oferta: rolagem suave e destaque do card marcado com `data-offer-card`.
 * - Qualquer `[data-checkout]`: dispara `cognix:checkout` (ponto único para ligar o checkout da API).
 */
export function useLpGlobalClicks() {
  useEffect(() => {
    let flashTimer = 0

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null
      if (!target) return

      const checkout = target.closest<HTMLElement>('[data-checkout]')
      if (checkout) {
        const origin = checkout.closest('section, div[id], header, footer')
        window.dispatchEvent(
          new CustomEvent('cognix:checkout', {
            detail: { plano: checkout.dataset.checkout, origem: origin?.id ?? '' },
          }),
        )
        // TODO: quando a API estiver pronta, redirecionar para a URL de pagamento aqui.
      }

      const link = target.closest('a[href="#oferta"]')
      const oferta = document.getElementById('oferta')
      if (link && oferta) {
        event.preventDefault()
        oferta.scrollIntoView({ behavior: 'smooth', block: 'start' })
        window.history.replaceState(null, '', '#oferta')
        window.clearTimeout(flashTimer)
        flashTimer = window.setTimeout(() => {
          const card = oferta.querySelector('[data-offer-card]') ?? oferta
          card.animate(FLASH, { duration: 1400, easing: 'ease-out' })
        }, 650)
      }
    }

    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      window.clearTimeout(flashTimer)
    }
  }, [])
}

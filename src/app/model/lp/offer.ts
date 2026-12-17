// Menor compra de hoje no site: plano mensal com o cupom de primeiro mês (mesmos valores de
// model/subscription-plans.ts e view/subscription/checkoutPricing.ts, que o checkout cobra).
export const LP_OFFER = {
  firstMonth: 19.9,
  monthly: 29.9,
  annual: 299,
  coupon: 'COGNIX10',
  checkoutPlan: 'mensal',
  checkoutHref: '/assinatura?plano=mensal',
} as const

/** Valor em reais no formato do site: 19.9 → "19,90", 299 → "299". */
export function brl(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2).replace('.', ',')
}

/** Texto padrão dos botões de compra. */
export const LP_CTA = `Começar por R$ ${brl(LP_OFFER.firstMonth)}`

// 1ª fase do 48º Exame de Ordem (edital FGV, data "provável"), 13h de Brasília.
export const LP_EXAM_START = new Date('2027-01-10T13:00:00-03:00')

export const LP_LINKS = {
  playStore: 'https://play.google.com/store/apps/details?id=com.cognixhub.app',
  appStore: 'https://apps.apple.com/br/app/cognix/id6813559888',
} as const

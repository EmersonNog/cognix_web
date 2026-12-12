import type { ReactNode } from 'react'

import { brl, LP_OFFER } from '@/app/model/lp/offer'
import { B, DaysLeft } from '@/app/view/lp/sections/FoldCta'

const FIRST_MONTH = `R$ ${brl(LP_OFFER.firstMonth)}`

export type FoldCtaContent = {
  title: string
  sub: ReactNode
  link: { href: string; label: string }
  dark?: boolean
}

// Faixas de CTA entre as dobras, na ordem da página (antigos sections/NNx-cta.html).
export const FOLD_CTAS = {
  hero: {
    title: `Primeiro mês de Cognix por ${FIRST_MONTH}.`,
    sub: <>Faltam <DaysLeft /> para a 1ª fase · prova em 10/01/2027</>,
    link: { href: '#calculadora', label: 'Calcular meu ritmo' },
  },
  economia: {
    title: 'Comece a contar acertos hoje.',
    sub: <>Faltam <DaysLeft /> para a 1ª fase · 1º mês por {FIRST_MONTH} com o cupom {LP_OFFER.coupon}</>,
    link: { href: '#modelos', label: 'Ver as 17 matérias' },
  },
  modelos: {
    title: '17 matérias, mais de 2.600 questões reais.',
    sub: <>Provas da FGV de 2010 a 2026 · Faltam <DaysLeft /> para a 1ª fase</>,
    link: { href: '#whatsapp', label: 'Como funciona a trilha' },
  },
  agente: {
    title: 'Cog e Nix explicam por voz, na hora.',
    sub: 'No Premium: professores por voz até 2 horas por mês',
    link: { href: '#garantia', label: 'Testar grátis 3 dias' },
  },
  trilha: {
    title: 'A trilha só libera o próximo bloco com 7 acertos em 10.',
    sub: 'Checkpoint de 10 questões, gabarito na hora e dica em cada questão',
    link: { href: '#diagnostico', label: 'Fazer o diagnóstico' },
  },
  integracoes: {
    title: 'Quantas questões você precisa fazer por dia?',
    sub: <>Faltam <DaysLeft /> para a 1ª fase · calcule o seu ritmo</>,
    link: { href: '#calculadora', label: 'Calcular meu ritmo' },
  },
  mapaMental: {
    title: 'Veja o seu mapa do que revisar.',
    sub: 'Mapa mental por matéria, montado a partir das suas respostas',
    link: { href: '#videos', label: 'Ver provas 2010–2026' },
  },
  videos: {
    title: '48 provas da FGV, de 2010 a 2026.',
    sub: <>Treine com o Exame como ele cai de verdade · Faltam <DaysLeft /> para a 1ª fase</>,
    link: { href: '#funcionalidades', label: 'Ver tudo o que cai' },
  },
  funcionalidades: {
    title: '102 temas, de Ética a Processo Penal.',
    sub: '75 unidades na trilha própria · plano de estudos do seu jeito',
    link: { href: '#areas', label: 'Montar meu plano' },
  },
  areas: {
    title: 'Seu plano de estudos até 10 de janeiro.',
    sub: <>Faltam <DaysLeft /> para a 1ª fase · o 1º mês já cobre a prova</>,
    link: { href: '#diagnostico', label: 'Fazer o diagnóstico' },
  },
  planos: {
    title: 'Quer testar antes?',
    sub: <>No app você também pode <B>testar grátis por 3 dias</B></>,
    link: { href: '#garantia', label: 'Como funciona o teste' },
  },
  garantia: {
    title: '80 questões. 40 acertos para passar.',
    sub: <>Faltam <DaysLeft /> para a 1ª fase · prova das 13h às 18h (Brasília)</>,
    link: { href: '#comparativo', label: 'Questões × videoaula' },
  },
  provaSocial: {
    title: 'Troque horas por acertos.',
    sub: <>Faltam <DaysLeft /> para a 1ª fase · 1º mês por <B>{FIRST_MONTH}</B></>,
    link: { href: '#diagnostico', label: 'Fazer o diagnóstico' },
    dark: true,
  },
  comparativo: {
    title: 'Cada dia conta até 10 de janeiro.',
    sub: <>Faltam <DaysLeft /> para a 1ª fase · 1º mês por {FIRST_MONTH}, depois R$ {brl(LP_OFFER.monthly)}/mês</>,
    link: { href: '#contagem', label: 'Ver o plano por semana' },
  },
  seguranca: {
    title: 'Ainda dá tempo de mudar o jeito de estudar.',
    sub: 'Comece pela trilha hoje e revise seus erros com Cog e Nix',
    link: { href: '#faq', label: 'Tirar dúvidas' },
  },
} satisfies Record<string, FoldCtaContent>

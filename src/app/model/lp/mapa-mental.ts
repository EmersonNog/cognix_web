// Exemplo ilustrativo do mapa mental: tópicos usuais do edital da 1ª fase; números de exemplo.
import civil from '@/assets/lp/cognix/covers/direito_civil.jpg'
import constitucional from '@/assets/lp/cognix/covers/direito_constitucional.jpg'
import penal from '@/assets/lp/cognix/covers/direito_penal.jpg'
import processoCivil from '@/assets/lp/cognix/covers/direito_processual_civil.jpg'
import etica from '@/assets/lp/cognix/covers/etica_profissional.jpg'

/** Ramos de 1º nível, iguais para todas as matérias. */
export const MM_BRANCHES = ['Conceitos centrais', 'Aplicações', 'Padrões de questão', 'Pontos de revisão'] as const

export type MmSubject = {
  name: string
  cover: string
  /** Tentativas, acertos, aproveitamento (%), última atividade. */
  stats: readonly [number, number, number, string]
  /** Folhas de cada ramo de MM_BRANCHES (mesma ordem). */
  leaves: readonly [readonly string[], readonly string[], readonly string[], readonly string[]]
}

export const MM_SUBJECTS: readonly MmSubject[] = [
  { name: 'Ética Profissional', cover: etica, stats: [24, 19, 79, 'hoje'], leaves: [
    ['Estatuto da OAB', 'Código de Ética e Disciplina', 'Inscrição na OAB'],
    ['Honorários advocatícios', 'Sociedade de advogados', 'Publicidade na advocacia'],
    ['Infrações e sanções', 'Incompatibilidade x impedimento', 'Sigilo profissional'],
    ['Processo disciplinar', 'Direitos e prerrogativas', 'Mandato judicial'] ] },
  { name: 'Direito Constitucional', cover: constitucional, stats: [30, 21, 70, 'ontem'], leaves: [
    ['Direitos fundamentais', 'Organização do Estado', 'Poder constituinte'],
    ['Remédios constitucionais', 'Processo legislativo', 'Organização dos Poderes'],
    ['Controle de constitucionalidade', 'Competências dos entes', 'Nacionalidade'],
    ['Emendas e cláusulas pétreas', 'Direitos políticos', 'Ordem social'] ] },
  { name: 'Direito Civil', cover: civil, stats: [20, 11, 55, 'há 2 dias'], leaves: [
    ['Pessoas e capacidade', 'Bens', 'Negócio jurídico'],
    ['Contratos', 'Responsabilidade civil', 'Direitos reais'],
    ['Prescrição e decadência', 'Família e sucessões', 'Obrigações'],
    ['Posse e propriedade', 'Defeitos do negócio jurídico', 'Contratos em espécie'] ] },
  { name: 'Direito Penal', cover: penal, stats: [18, 11, 61, 'hoje'], leaves: [
    ['Princípios penais', 'Teoria do crime', 'Aplicação da lei penal'],
    ['Concurso de pessoas', 'Penas e dosimetria', 'Crimes contra a pessoa'],
    ['Excludentes de ilicitude', 'Crimes contra o patrimônio', 'Extinção da punibilidade'],
    ['Tentativa e consumação', 'Erro de tipo x erro de proibição', 'Prescrição penal'] ] },
  { name: 'Processo Civil', cover: processoCivil, stats: [16, 10, 63, 'há 3 dias'], leaves: [
    ['Normas fundamentais do CPC', 'Jurisdição e competência', 'Partes e procuradores'],
    ['Tutela provisória', 'Procedimento comum', 'Cumprimento de sentença'],
    ['Recursos', 'Prazos processuais', 'Intervenção de terceiros'],
    ['Precedentes', 'Execução', 'Provas'] ] },
]

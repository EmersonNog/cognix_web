import { useState } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import { LP_CTA } from '@/app/model/lp/offer'
import icon from '@/assets/lp/cognix/icon.png'
import { Button } from '@/app/view/lp/ui/Button'
import { cn } from '@/app/view/lp/ui/cn'
import { eyebrow, hl } from '@/app/view/lp/ui/classes'

const ROWS = [
  {
    title: 'Questões reais da FGV',
    sub: '+2.600 questões de provas de 2010 a 2026',
    more: 'No Cognix, você filtra por área e por assunto e treina com as provas de 2010 a 2026.',
  },
  {
    title: 'Gabarito na hora',
    sub: 'você sabe na mesma hora se acertou',
    more: 'No Cognix, ao terminar você vê o gabarito, o tempo total e o tempo por questão.',
  },
  {
    title: 'Dica em cada questão',
    sub: 'uma pista para destravar a questão',
    more: 'No Cognix, a dica aparece na própria questão, e o Cog ou a Nix também ajudam por voz.',
  },
  {
    title: 'Trilha com checkpoint',
    sub: '10 questões por bloco; 7 acertos liberam o próximo',
    more: 'No Cognix, cada bloco termina em 10 questões; com 7 acertos o próximo bloco é liberado.',
  },
  {
    title: 'Desempenho por matéria',
    sub: 'pontos fortes e o que precisa de reforço',
    more: 'No Cognix, cada matéria aparece como Bom (70% ou mais) ou Atenção (50 a 69%).',
  },
  {
    title: 'Professor por voz',
    sub: 'Cog e Nix explicam temas e revisam seus erros',
    more: 'No Cognix, você conversa como numa ligação: explicar um tema, fazer uma pergunta, revisar erros.',
  },
] as const

// Células: 1ª coluna alinhada à esquerda com respiro; última com respiro à direita
const cell =
  'border-b border-[#E3E4E0] px-0 py-[18px] text-center align-middle first:pr-3 first:pl-7 first:text-left last:pr-7 max-[620px]:first:pl-4 max-[620px]:last:pr-2'
const th = cn(
  cell,
  'text-[12px] font-extrabold tracking-[.14em] text-muted uppercase transition-[background-color,color] duration-200 max-[620px]:text-[10px] max-[620px]:leading-[1.25] max-[620px]:tracking-[.06em]',
)
const hlCell = 'bg-[rgba(198,255,0,.16)]'

export function ComparativoSection() {
  const [open, setOpen] = useState<boolean[]>(() => ROWS.map(() => false))

  return (
    <section id="comparativo" className="py-28 max-[620px]:py-20">
      <div className="mx-auto max-w-[908px] px-6">
        <div {...sr(0)} className="text-center">
          <p className={eyebrow}>Questões x aula</p>
          <h2 className="font-display text-[clamp(30px,3.8vw,50px)] leading-[1.05] font-normal tracking-[-.03em] text-ink">
            Por que treinar com questões em vez de <span className={hl}>só assistir aula</span>?
          </h2>
          <p className="mt-[18px] text-[clamp(17px,1.5vw,20px)] leading-[1.5] text-muted">
            Aula ajuda a entender. Na prova, o que conta é marcar a alternativa certa. Toque em uma linha para ver
            como funciona.
          </p>
        </div>

        <div {...sr(1)} className="mt-12 overflow-x-auto rounded-[24px] border border-[#E3E4E0] bg-white">
          <table className="group/cmp w-full min-w-[560px] table-fixed border-collapse overflow-hidden bg-transparent max-[620px]:min-w-0">
            <colgroup>
              <col />
              <col className="w-[150px] max-[620px]:w-[68px]" />
              <col className="w-[178px] max-[620px]:w-[68px]" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className={th}>
                  Recurso
                </th>
                <th
                  scope="col"
                  className={cn(th, hlCell, 'text-ink group-has-[tbody_tr:hover]/cmp:bg-lime')}
                >
                  <span className="inline-flex items-center gap-2 font-display text-[17px] tracking-[-.02em] lowercase max-[620px]:flex-col max-[620px]:gap-1 max-[620px]:text-[13px]">
                    <img src={icon} alt="" className="size-[26px] rounded-[7px]" />
                    cognix
                  </span>
                </th>
                <th scope="col" className={th}>
                  Só videoaula/PDF
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => {
                const id = `cp-d${i + 1}`
                return (
                  <tr
                    key={id}
                    className="group/row cursor-pointer transition-[background-color] duration-150 hover:bg-[#F6F7F4] [&:last-child>td]:border-b-0"
                    // Clique em qualquer ponto da linha (inclusive no botão) abre/fecha o detalhe
                    onClick={() => setOpen((list) => list.map((v, k) => (k === i ? !v : v)))}
                  >
                    <td className={cell}>
                      <button
                        type="button"
                        className="group flex w-full items-center gap-3 text-left"
                        aria-expanded={open[i]}
                        aria-controls={id}
                      >
                        <span className="min-w-0 flex-1">
                          <b className="block text-[17px] leading-[1.3] font-bold text-ink max-[620px]:text-[15.5px]">
                            {row.title}
                          </b>
                          <small className="mt-[3px] block text-[14px] leading-[1.35] text-muted">{row.sub}</small>
                        </span>
                        <span
                          className="relative size-[22px] flex-none rounded-[6px] border-[1.5px] border-ink/[.22] transition-[background-color,border-color] duration-150 before:absolute before:top-1/2 before:left-1/2 before:-mt-px before:-ml-[5px] before:h-0.5 before:w-2.5 before:rounded-[2px] before:bg-ink before:transition-transform before:duration-200 before:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-mt-px after:-ml-[5px] after:h-0.5 after:w-2.5 after:rotate-90 after:rounded-[2px] after:bg-ink after:transition-transform after:duration-200 after:content-[''] group-aria-expanded:border-ink group-aria-expanded:bg-lime group-aria-expanded:after:rotate-0"
                          aria-hidden="true"
                        />
                      </button>
                      <span
                        className="mt-2.5 block rounded-r-[10px] border-l-[3px] border-lime bg-[#F6F7F4] px-3 py-2.5 text-[14.5px] leading-[1.45] text-ink"
                        id={id}
                        hidden={!open[i]}
                      >
                        {row.more}
                      </span>
                    </td>
                    <td className={cn(cell, hlCell, 'group-hover/row:bg-[rgba(198,255,0,.32)]')}>
                      <span
                        className="mx-auto grid size-7 place-items-center rounded-[8px] border-2 border-ink bg-lime text-ink"
                        role="img"
                        aria-label="Sim"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-[15px]"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                    </td>
                    <td className={cell}>
                      <span
                        className="mx-auto grid size-7 place-items-center rounded-[8px] text-dim"
                        role="img"
                        aria-label="Não"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          className="size-5"
                        >
                          <path d="M17 7 7 17M7 7l10 10" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div {...sr(2)} className="mt-9 flex flex-wrap justify-center gap-2.5 text-center">
          <Button href="#oferta" checkout className="max-[480px]:w-full">
            {LP_CTA}
          </Button>
          <Button variant="ghost" href="#modelos" className="max-[480px]:w-full">
            Ver as matérias
          </Button>
        </div>
      </div>
    </section>
  )
}

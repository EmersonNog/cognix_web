import { useEffect, useState, type CSSProperties } from 'react'

import administrativo from '@/assets/lp/cognix/covers/direito_administrativo.jpg'
import ambiental from '@/assets/lp/cognix/covers/direito_ambiental.jpg'
import civil from '@/assets/lp/cognix/covers/direito_civil.jpg'
import constitucional from '@/assets/lp/cognix/covers/direito_constitucional.jpg'
import consumidor from '@/assets/lp/cognix/covers/direito_do_consumidor.jpg'
import trabalho from '@/assets/lp/cognix/covers/direito_do_trabalho.jpg'
import empresarial from '@/assets/lp/cognix/covers/direito_empresarial.jpg'
import penal from '@/assets/lp/cognix/covers/direito_penal.jpg'
import processualCivil from '@/assets/lp/cognix/covers/direito_processual_civil.jpg'
import tributario from '@/assets/lp/cognix/covers/direito_tributario.jpg'
import humanos from '@/assets/lp/cognix/covers/direitos_humanos.jpg'
import eca from '@/assets/lp/cognix/covers/eca.jpg'
import etica from '@/assets/lp/cognix/covers/etica_profissional.jpg'
import filosofia from '@/assets/lp/cognix/covers/filosofia_do_direito.jpg'
import oab from '@/assets/lp/cognix/covers/oab.jpg'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { eyebrow, hl } from '@/app/view/lp/ui/classes'
import { cn } from '@/app/view/lp/ui/cn'

import './HeroSection.css'

type Tile = { slug: string; name: string; img: string }

// Arco: da esquerda para a direita; posição i = índice - 6, distância do centro a = |i|.
const TILES: Tile[] = [
  { slug: 'filosofia_do_direito', name: 'Filosofia do Direito', img: filosofia },
  { slug: 'direito_tributario', name: 'Direito Tributário', img: tributario },
  { slug: 'direito_empresarial', name: 'Direito Empresarial', img: empresarial },
  { slug: 'direito_administrativo', name: 'Direito Administrativo', img: administrativo },
  { slug: 'direito_civil', name: 'Direito Civil', img: civil },
  { slug: 'direito_constitucional', name: 'Direito Constitucional', img: constitucional },
  { slug: 'etica_profissional', name: 'Ética Profissional', img: etica },
  { slug: 'direito_penal', name: 'Direito Penal', img: penal },
  { slug: 'direito_ambiental', name: 'Direito Ambiental', img: ambiental },
  { slug: 'direito_do_trabalho', name: 'Direito do Trabalho', img: trabalho },
  { slug: 'direito_processual_civil', name: 'Direito Processual Civil', img: processualCivil },
  { slug: 'direitos_humanos', name: 'Direitos Humanos', img: humanos },
  { slug: 'eca', name: 'ECA', img: eca },
]

type Stat = { to: number; from?: number; prefix?: string; plain?: boolean; label: string }

const STATS: Stat[] = [
  { to: 2600, prefix: '+', label: 'questões reais' },
  { to: 17, label: 'matérias' },
  { to: 2026, from: 2010, prefix: '2010–', plain: true, label: 'provas da FGV' },
]

const MATS: { img: string; name: string; count?: string }[] = [
  { img: administrativo, name: 'Direito Administrativo', count: '196 questões' },
  { img: ambiental, name: 'Direito Ambiental', count: '92 questões' },
  { img: civil, name: 'Direito Civil', count: '313 questões' },
  { img: constitucional, name: 'Direito Constitucional', count: '334 questões' },
  { img: consumidor, name: 'Direito do Consumidor' },
  { img: trabalho, name: 'Direito do Trabalho' },
  { img: empresarial, name: 'Direito Empresarial' },
  { img: penal, name: 'Direito Penal', count: '228 questões' },
]

const FLOS: { slug: string; label: string; img: string; name: string; count: string; cls: string }[] = [
  {
    slug: 'direito_civil',
    label: 'Ver Direito Civil no carrossel de matérias',
    img: civil,
    name: 'Direito Civil',
    count: '313 questões',
    cls: 'top-[70px] left-[calc(50%_-_360px)] [transform:rotate(-8deg)] max-[860px]:left-[calc(50%_-_280px)] max-[620px]:top-10 max-[620px]:left-1',
  },
  {
    slug: 'etica_profissional',
    label: 'Ver Ética no carrossel de matérias',
    img: etica,
    name: 'Ética',
    count: '150 questões',
    cls: 'top-[150px] left-[calc(50%_+_196px)] [transform:rotate(7deg)] [animation-delay:-2.5s] max-[860px]:left-[calc(50%_+_150px)] max-[620px]:top-[200px] max-[620px]:right-1 max-[620px]:left-auto',
  },
  {
    slug: 'direito_penal',
    label: 'Ver Direito Penal no carrossel de matérias',
    img: penal,
    name: 'Direito Penal',
    count: '228 questões',
    cls: 'top-[330px] left-[calc(50%_-_330px)] [transform:rotate(-4deg)] [animation-delay:-5s] max-[860px]:left-[calc(50%_-_270px)] max-[620px]:left-1.5',
  },
]

// Leva ao carrossel de matérias (#modelos) e avisa qual matéria mostrar.
function goSubject(slug: string) {
  document.getElementById('modelos')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.dispatchEvent(new CustomEvent('cognix:subject', { detail: { slug } }))
}

/** Número que sobe uma vez no carregamento (1,4s, ease-out cúbico). */
function CountUp({ to, from = 0, prefix = '', plain }: Stat) {
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [value, setValue] = useState(reduce ? to : from)

  useEffect(() => {
    if (reduce) return
    let raf = 0
    let t0: number | null = null
    const step = (t: number) => {
      t0 ??= t
      const k = Math.min(1, (t - t0) / 1400)
      setValue(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [from, to, reduce])

  return (
    <b className="font-display text-[24px] leading-[1.1] font-normal tracking-[-.02em] whitespace-nowrap tabular-nums max-[620px]:text-[17px]">
      {prefix + (plain ? String(value) : value.toLocaleString('pt-BR'))}
    </b>
  )
}

function Laurel({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 37 44"
      aria-hidden="true"
      className={cn(
        'h-11 w-[34px] flex-none text-ink max-[620px]:h-[30px] max-[620px]:w-5',
        flip && '[transform:scaleX(-1)]',
      )}
    >
      <path
        d="M29 42C15 37 8 25 13 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <g fill="currentColor">
        <ellipse cx="23" cy="39" rx="2" ry="4.6" transform="rotate(-62 23 39)" />
        <ellipse cx="21.5" cy="34.6" rx="1.8" ry="4.2" transform="rotate(-20 21.5 34.6)" />
        <ellipse cx="16" cy="33" rx="2" ry="4.6" transform="rotate(-48 16 33)" />
        <ellipse cx="15.6" cy="27.4" rx="1.8" ry="4.2" transform="rotate(-4 15.6 27.4)" />
        <ellipse cx="10.6" cy="25.6" rx="2" ry="4.6" transform="rotate(-30 10.6 25.6)" />
        <ellipse cx="12.6" cy="19.8" rx="1.8" ry="4.2" transform="rotate(12 12.6 19.8)" />
        <ellipse cx="8.8" cy="17.4" rx="2" ry="4.4" transform="rotate(-12 8.8 17.4)" />
        <ellipse cx="12.4" cy="11.8" rx="1.7" ry="4" transform="rotate(26 12.4 11.8)" />
        <ellipse cx="9.6" cy="9" rx="1.8" ry="4" transform="rotate(4 9.6 9)" />
      </g>
    </svg>
  )
}

// Degradê escuro sobre as capas (antigo ::after de .area/.mat).
const coverShade =
  "after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(0,0,0,0)_30%,rgba(0,0,0,.72))] after:content-['']"

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-paper bg-[radial-gradient(rgba(27,29,31,.07)_1px,transparent_1.2px)] bg-size-[22px_22px] pt-7 pb-0 text-ink"
    >
      <div className="relative mx-auto flex max-w-[1094px] flex-col items-center px-6 text-center">
        <div
          role="group"
          aria-label="Matérias: toque para ver no carrossel"
          className="relative h-[196px] w-screen max-w-[1440px] max-[620px]:-mb-2.5 max-[620px]:h-[116px] max-[620px]:origin-top max-[620px]:[transform:scale(.58)]"
        >
          {TILES.map((t, idx) => {
            const i = idx - 6
            const a = Math.abs(i)
            const s = 84 + a * 4.4
            const far = Math.max(0, a - 3)
            const style: CSSProperties = {
              width: s,
              height: s,
              marginLeft: -s / 2,
              transform: `translate(${i * 124}px, ${i * i * 7}px) rotate(${i * 4}deg)`,
              opacity: 1 - far * 0.36,
              filter: `blur(${far * 1.2}px)`,
            }
            return (
              <button
                key={t.slug}
                type="button"
                data-parallax="tile"
                data-slug={t.slug}
                aria-label={`Ver ${t.name}`}
                onClick={() => goSubject(t.slug)}
                className="group absolute top-3.5 left-1/2 cursor-pointer p-0 focus-visible:outline-none"
                style={style}
              >
                <span
                  className="block size-full animate-[hero-float_6s_ease-in-out_infinite] overflow-hidden rounded-2xl border-[3px] border-white bg-white shadow-[0_14px_30px_-14px_rgba(27,29,31,.45),0_2px_6px_rgba(27,29,31,.08)] transition-[scale,box-shadow] duration-200 ease-[ease] group-hover:scale-110 group-hover:shadow-[0_0_0_3px_var(--color-lime),0_18px_34px_-14px_rgba(27,29,31,.55)] group-focus-visible:scale-110 group-focus-visible:shadow-[0_0_0_3px_var(--color-lime),0_18px_34px_-14px_rgba(27,29,31,.55)] group-active:scale-[1.02]"
                  style={{ animationDelay: `${i * 0.35}s` }}
                >
                  <img src={t.img} alt="" className="size-full rounded-[13px] object-cover" />
                </span>
              </button>
            )
          })}
        </div>

        <ul className="mt-1.5 flex list-none justify-center gap-10 max-[620px]:gap-1">
          {STATS.map((st) => (
            <li key={st.label} className="flex items-center gap-1.5 max-[620px]:gap-0">
              <Laurel />
              <span className="flex min-w-[104px] flex-col items-center max-[620px]:min-w-[84px]">
                <CountUp {...st} />
                <span className="mt-1 text-[13.5px] font-semibold whitespace-nowrap text-muted max-[620px]:text-[11px]">
                  {st.label}
                </span>
              </span>
              <Laurel flip />
            </li>
          ))}
        </ul>

        <p
          className={cn(
            eyebrow,
            'mx-0 mt-10 mb-0 text-[12px] tracking-[.2em] max-[620px]:mt-[30px] max-[620px]:text-[10.5px] max-[620px]:tracking-[.14em]',
          )}
        >
          Exame de Ordem · 1ª fase · 48º Exame
        </p>
        <h1
          id="hero-title"
          className="mt-3.5 max-w-[900px] font-display text-[76px] leading-[1.02] font-normal tracking-[-.04em] max-[860px]:text-[52px] max-[620px]:text-[40px]"
        >
          Vai encarar a <span className={cn(hl, 'rounded-[.1em] px-[.1em]')}>OAB</span> em janeiro?
        </h1>
        <p className="mt-6 max-w-[600px] text-[21px] leading-[1.55] text-muted max-[620px]:text-[17px]">
          A prova não quer saber quantas horas você estudou. Quer saber quantas questões você acerta.
          Treine com <b className="font-bold text-ink">mais de 2.600 questões reais da FGV</b>, nas 17
          matérias do Exame.
        </p>
        <div className="mt-[34px] flex flex-wrap justify-center gap-3 max-[620px]:w-full max-[620px]:flex-col max-[620px]:items-stretch">
          <Button
            href="#oferta"
            checkout
            className="h-[62px] w-[440px] max-w-full text-[17px] tracking-[.02em] uppercase shadow-[inset_0_0_0_2px_var(--color-ink),0_14px_34px_-12px_rgba(166,214,0,.9)]"
          >
            {LP_CTA}
          </Button>
          <Button
            href="#economia"
            variant="ghost"
            className="h-[62px] border-2 border-ink bg-transparent px-7 text-[16px] font-extrabold hover:bg-white max-[620px]:h-[54px]"
          >
            Ver como funciona <span aria-hidden="true">↓</span>
          </Button>
        </div>
        <p className="mt-[22px] text-[15px] font-semibold text-ink max-[620px]:text-[13px]">
          <span>Prova em 10/01/2027</span>
          <span className="mx-1.5 text-dim">·</span>
          <span>80 questões</span>
          <span className="mx-1.5 text-dim">·</span>
          <span>40 acertos para passar</span>
        </p>
        <p className="mt-1.5 text-[12px] text-dim">Data prevista no edital da FGV.</p>

        <div
          aria-label="App Cognix: área da OAB com as matérias"
          className="relative mt-11 h-[600px] w-full max-w-[1000px] [mask-image:linear-gradient(#000_78%,transparent)] max-[620px]:h-[520px]"
        >
          <span className="pointer-events-none absolute top-10 left-1/2 -ml-[360px] size-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(198,255,0,.85),rgba(198,255,0,.35)_45%,rgba(198,255,0,0))] blur-[10px] max-[620px]:-ml-[240px] max-[620px]:size-[480px]" />
          <div
            data-parallax="phone"
            className="absolute top-0 left-1/2 -ml-[170px] h-[700px] w-[340px] rounded-[52px] bg-ink p-[11px] shadow-[0_40px_80px_-30px_rgba(27,29,31,.55)] max-[620px]:origin-top max-[620px]:[transform:scale(.86)]"
          >
            <div className="relative h-full overflow-hidden rounded-[42px] bg-white text-left font-sans text-ink">
              <span className="absolute top-[11px] left-1/2 z-3 -ml-[50px] h-7 w-[100px] rounded-[20px] bg-ink" />
              <div className="flex h-12 items-center justify-between pt-3.5 pr-[26px] pl-[30px] text-[14px] font-bold">
                <span>9:41</span>
                <i className="relative h-3 w-6 rounded-[3px] border-[1.5px] border-ink after:absolute after:inset-[1.5px_4px_1.5px_1.5px] after:rounded-[1px] after:bg-ink after:content-['']" />
              </div>
              <div className="animate-[hero-scroll_14s_ease-in-out_infinite] px-4 pt-1.5 pb-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 mb-2.5 size-[18px]"
                >
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
                <div className={cn('relative h-[150px] overflow-hidden rounded-2xl', coverShade)}>
                  <img src={oab} alt="" className="size-full object-cover" />
                  <div className="absolute right-3 bottom-[11px] left-3 z-1 text-white">
                    <b className="block font-serif text-[19px] leading-[1.12] font-bold tracking-[.02em] uppercase">
                      Ordem dos Advogados do Brasil
                    </b>
                    <small className="mt-1 block text-[11px] font-semibold opacity-90">
                      17 matérias · 2655 questões
                    </small>
                  </div>
                </div>
                <div className="mt-[18px] mb-3.5 h-px bg-line" />
                <p className="mb-3 text-[16px] font-bold">Matérias</p>
                <div className="grid grid-cols-[1fr_1fr] gap-2.5">
                  {MATS.map((m) => (
                    <div
                      key={m.name}
                      className={cn('relative h-[140px] overflow-hidden rounded-[14px]', coverShade)}
                    >
                      <img src={m.img} alt="" className="size-full object-cover" />
                      <div className="absolute right-2 bottom-[9px] left-2.5 z-1 text-white">
                        <b className="block font-serif text-[11.5px] leading-[1.15] font-bold uppercase">
                          {m.name}
                        </b>
                        {m.count && (
                          <small className="mt-[3px] block text-[9.5px] font-semibold opacity-90">
                            {m.count}
                          </small>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {FLOS.map((f) => (
            <button
              key={f.slug}
              type="button"
              data-parallax="flo"
              data-slug={f.slug}
              aria-label={f.label}
              onClick={() => goSubject(f.slug)}
              className={cn(
                'group absolute z-2 w-[172px] cursor-pointer animate-[hero-float-r_7s_ease-in-out_infinite] rounded-[14px] bg-white px-1.5 pt-1.5 pb-2.5 text-left shadow-[0_20px_40px_-18px_rgba(27,29,31,.5),0_0_0_1px_rgba(27,29,31,.06)] transition-[scale,box-shadow] duration-200 ease-[ease]',
                'hover:z-4 hover:scale-[1.06] hover:shadow-[0_0_0_3px_var(--color-lime),0_26px_44px_-18px_rgba(27,29,31,.55)] hover:[animation-play-state:paused] focus-visible:z-4 focus-visible:scale-[1.06] focus-visible:shadow-[0_0_0_3px_var(--color-lime),0_26px_44px_-18px_rgba(27,29,31,.55)] focus-visible:outline-none focus-visible:[animation-play-state:paused] active:scale-[1.01]',
                'max-[860px]:w-[140px] max-[620px]:w-[116px] max-[620px]:px-[5px] max-[620px]:pt-[5px] max-[620px]:pb-2',
                f.cls,
              )}
            >
              <img
                src={f.img}
                alt=""
                className="h-24 w-full rounded-[10px] object-cover max-[860px]:h-[78px] max-[620px]:h-[62px]"
              />
              <b className="mx-1 mt-2 block text-[14px] leading-[1.1] font-extrabold max-[620px]:text-[12px]">
                {f.name}
              </b>
              <small className="mx-1 mt-0.5 block text-[12px] text-muted max-[620px]:text-[10.5px]">
                {f.count}
              </small>
              <span
                aria-hidden="true"
                className="mx-1 mt-1.5 block text-[11.5px] font-extrabold text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 max-[620px]:hidden"
              >
                Ver matéria →
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

import './MapaMentalSection.css'

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from 'react'

import { sr } from '@/app/controller/lp/useScrollReveal'
import { MM_BRANCHES, MM_SUBJECTS } from '@/app/model/lp/mapa-mental'
import { LP_CTA } from '@/app/model/lp/offer'
import { Button } from '@/app/view/lp/ui/Button'
import { cn } from '@/app/view/lp/ui/cn'
import { container, eyebrow, h2, hl, lead, section } from '@/app/view/lp/ui/classes'

const LEVEL_GAP = 56
const MARGIN = 26
const LEAF_GAP = 12

type MmNode = {
  id: string
  t: string
  depth: 0 | 1 | 2
  /** Índice do ramo (−1 na raiz). */
  branch: number
  kids: MmNode[]
  el: HTMLButtonElement | null
  path: SVGPathElement | null
  x: number
  y: number
  w: number
  h: number
  hidden: boolean
}

/** Estado mutável do mapa (posições e câmera vivem fora do React, como no original). */
type Engine = {
  tree: MmNode
  laid: MmNode | null
  open: boolean[]
  view: HTMLDivElement | null
  canvas: HTMLDivElement | null
  svg: SVGSVGElement | null
  cam: { x: number; y: number; s: number }
  raf: number
  popTimer: number
  pts: Map<number, { x: number; y: number }>
  moved: boolean
  last: { x: number; y: number; sx: number; sy: number } | null
  pinch: number | null
}

function buildTree(i: number): MmNode {
  const d = MM_SUBJECTS[i]
  const node = (id: string, t: string, depth: 0 | 1 | 2, branch: number, kids: MmNode[]): MmNode => ({
    id, t, depth, branch, kids, el: null, path: null, x: 0, y: 0, w: 0, h: 0, hidden: false,
  })
  return node(
    'r',
    d.name,
    0,
    -1,
    MM_BRANCHES.map((t, k) => node(`b${k}`, t, 1, k, d.leaves[k].map((x, j) => node(`l${k}-${j}`, x, 2, k, [])))),
  )
}

function flatten(n: MmNode, out: MmNode[] = []): MmNode[] {
  out.push(n)
  n.kids.forEach((k) => flatten(k, out))
  return out
}

const isOpen = (e: Engine, n: MmNode) => (n.depth === 0 ? true : n.depth === 1 ? e.open[n.branch] : false)

function apply(e: Engine, ease = false) {
  const c = e.canvas
  if (!c) return
  c.toggleAttribute('data-ease', ease)
  c.style.transform = `translate(${e.cam.x}px,${e.cam.y}px) scale(${e.cam.s})`
}

function draw(e: Engine) {
  let maxX = 0
  let maxY = 0
  const d = (n: MmNode) => {
    const r = n.el!
    const x = r.offsetLeft, yy = r.offsetTop, w = r.offsetWidth, h = r.offsetHeight
    maxX = Math.max(maxX, x + w)
    maxY = Math.max(maxY, yy + h)
    n.kids.forEach((k) => {
      const kx = k.el!.offsetLeft, ky = k.el!.offsetTop + k.el!.offsetHeight / 2
      const sx = x + w, sy = yy + h / 2, mx = (sx + kx) / 2
      k.path?.setAttribute('d', `M${sx},${sy} C${mx},${sy} ${mx},${ky} ${kx},${ky}`)
      d(k)
    })
  }
  d(e.tree)
  e.svg?.setAttribute('width', String(Math.max(2400, maxX + 20)))
  e.svg?.setAttribute('height', String(Math.max(1600, maxY + 20)))
}

function animateLinks(e: Engine) {
  cancelAnimationFrame(e.raf)
  const t0 = performance.now()
  const f = (t: number) => {
    draw(e)
    if (t - t0 < 380) e.raf = requestAnimationFrame(f)
  }
  f(t0)
}

function layout(e: Engine, instant: boolean) {
  const tree = e.tree
  if (flatten(tree).some((n) => !n.el)) return
  // larguras por nível (só nós visíveis), layout para a direita
  const maxW = [0, 0, 0]
  const w = (n: MmNode) => {
    n.w = n.el!.offsetWidth
    n.h = n.el!.offsetHeight
    maxW[n.depth] = Math.max(maxW[n.depth], n.w)
    n.kids.forEach(w)
  }
  w(tree)
  const colX = [0, maxW[0] + LEVEL_GAP * 1.6, 0]
  colX[2] = colX[1] + maxW[1] + LEVEL_GAP
  let y = 0
  const place = (n: MmNode) => {
    const vk = isOpen(e, n) ? n.kids : []
    if (!vk.length) {
      n.y = y + n.h / 2
      y += n.h + (n.depth === 2 ? LEAF_GAP : MARGIN)
      return
    }
    const start = y
    vk.forEach(place)
    n.y = (vk[0].y + vk[vk.length - 1].y) / 2
    if (n.depth === 1) y = Math.max(y, start + n.h) + MARGIN - LEAF_GAP
  }
  place(tree)
  const pos = (n: MmNode, hidden: boolean, px: number, py: number) => {
    n.x = colX[n.depth]
    if (hidden) {
      n.x = px
      n.y = py
    }
    n.hidden = hidden
    const el = n.el!
    if (instant) el.style.transition = 'none'
    el.style.left = `${n.x}px`
    el.style.top = `${n.y - n.h / 2}px`
    if (instant) {
      void el.offsetWidth
      el.style.transition = ''
    }
    n.kids.forEach((k) => pos(k, hidden || !isOpen(e, n), n.x, n.y))
  }
  pos(tree, false, 0, 0)
  if (instant) draw(e)
  else animateLinks(e)
}

function fit(e: Engine, ease: boolean) {
  const view = e.view
  if (!view) return
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9
  const b = (n: MmNode) => {
    if (n.hidden) return
    x0 = Math.min(x0, n.x)
    y0 = Math.min(y0, n.y - n.h / 2)
    x1 = Math.max(x1, n.x + n.w)
    y1 = Math.max(y1, n.y + n.h / 2)
    n.kids.forEach(b)
  }
  b(e.tree)
  const pad = 28, vw = view.clientWidth, vh = view.clientHeight - 40
  if (!vw || !vh) return
  const minS = vw >= 560 ? 0.85 : 0.72
  const s = Math.max(minS, Math.min(1, (vw - pad * 2) / (x1 - x0), (vh - pad * 2) / (y1 - y0)))
  e.cam.s = s
  const cw = (x1 - x0) * s, ch = (y1 - y0) * s
  e.cam.x = cw <= vw - pad * 2 ? (vw - cw) / 2 - x0 * s : pad - e.tree.x * s
  e.cam.y = ch <= vh - pad * 2 ? (vh - ch) / 2 - y0 * s + 6 : vh / 2 - e.tree.y * s
  apply(e, ease)
}

function zoomAt(e: Engine, f: number, px: number, py: number, ease = false) {
  const ns = Math.min(2, Math.max(0.4, e.cam.s * f))
  e.cam.x = px - (px - e.cam.x) * (ns / e.cam.s)
  e.cam.y = py - (py - e.cam.y) * (ns / e.cam.s)
  e.cam.s = ns
  apply(e, ease)
}

/** Nós visíveis entram em cascata (25ms cada). */
function pop(e: Engine) {
  const all = flatten(e.tree).filter((n) => !n.hidden && n.el).map((n) => n.el!)
  all.forEach((el, i) => {
    el.removeAttribute('data-pop')
    void el.offsetWidth
    el.style.animationDelay = `${i * 25}ms`
    el.setAttribute('data-pop', '')
  })
  window.clearTimeout(e.popTimer)
  e.popTimer = window.setTimeout(() => {
    all.forEach((el) => {
      el.removeAttribute('data-pop')
      el.style.animationDelay = ''
    })
  }, 900)
}

function nodeCls(n: MmNode, sel: boolean, hidden: boolean) {
  return cn(
    'absolute w-max max-w-[220px] rounded-xl border border-[#E3E4E0] bg-white px-[13px] py-[9px] text-left font-sans text-[13.5px] leading-[1.3] font-semibold whitespace-normal text-ink shadow-[0_2px_6px_-3px_rgba(27,29,31,.15)] [transition:left_.3s_ease,top_.3s_ease,opacity_.25s_ease,scale_.25s_ease,border-color_.15s,box-shadow_.15s] data-[pop]:animate-[mapa-mental-pop_.35s_ease_both]',
    !sel && 'hover:border-ink/[.22]',
    sel && 'border-2 border-ink px-3 py-2',
    n.depth === 0 &&
      'border border-ink bg-ink px-4 py-3 text-[14.5px] leading-[1.3] font-extrabold text-white hover:border-ink',
    n.depth === 0 && sel && 'shadow-[0_0_0_3px_var(--color-lime)]',
    n.depth === 1 && 'pr-[30px] font-extrabold',
    n.depth === 1 && sel && 'pr-[29px]',
    hidden && 'pointer-events-none scale-[.6] opacity-0',
  )
}

const CheckIcon = () => (
  <span
    className="grid size-[26px] flex-none place-items-center rounded-[7px] border-2 border-ink bg-lime text-ink"
    aria-hidden="true"
  >
    <svg className="size-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </span>
)

const LIST = ['Conceitos centrais e aplicações', 'Os padrões de questão da FGV que mais te pegam', 'Pontos de revisão antes da prova']

const zoomBtn =
  'grid h-[34px] min-w-[34px] place-items-center rounded-[10px] border border-ink/[.22] bg-white px-2.5 text-[13px] font-extrabold text-ink transition-transform duration-150 ease-[ease] hover:-translate-y-px hover:border-ink active:translate-y-px active:scale-[.96]'

const statSmall = 'block text-[10.5px] font-semibold whitespace-nowrap text-muted max-[620px]:text-[9.5px] max-[620px]:leading-[1.2]'
const statB = 'block text-[15px] font-extrabold whitespace-nowrap tabular-nums max-[620px]:text-[14px]'

export function MapaMentalSection() {
  // n muda a cada clique numa matéria: o mapa é remontado mesmo se a matéria for a mesma
  const [build, setBuild] = useState({ subj: 0, n: 0 })
  const [open, setOpen] = useState([true, true, true, true])
  const [sel, setSel] = useState<string | null>(null)
  const [locked, setLocked] = useState(false)
  const [running, setRunning] = useState(false)
  const [progT, setProgT] = useState('')
  const tree = useMemo(() => buildTree(build.subj), [build])
  const popNext = useRef(false)
  const unlockTimers = useRef<number[]>([])

  const eng = useRef<Engine>({
    tree,
    laid: null,
    open,
    view: null,
    canvas: null,
    svg: null,
    cam: { x: 0, y: 0, s: 1 },
    raf: 0,
    popTimer: 0,
    pts: new Map(),
    moved: false,
    last: null,
    pinch: null,
  }).current

  const subject = MM_SUBJECTS[build.subj]
  const nodes = flatten(tree)

  useLayoutEffect(() => {
    eng.tree = tree
    eng.open = open
    if (eng.laid !== tree) {
      eng.laid = tree
      layout(eng, true)
      fit(eng, false)
      if (popNext.current) {
        popNext.current = false
        pop(eng)
      }
    } else {
      layout(eng, false)
    }
  }, [eng, tree, open])

  useEffect(() => {
    const view = eng.view!
    const refresh = () => {
      layout(eng, true)
      fit(eng, false)
    }
    let alive = true
    document.fonts?.ready.then(() => alive && refresh())
    let lw = 0
    const ro = new ResizeObserver(() => {
      if (view.clientWidth && view.clientWidth !== lw) {
        lw = view.clientWidth
        refresh()
      }
    })
    ro.observe(view)
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) {
        refresh()
        io.disconnect()
      }
    })
    io.observe(view)
    let rt = 0
    const onResize = () => {
      window.clearTimeout(rt)
      rt = window.setTimeout(() => fit(eng, false), 150)
    }
    window.addEventListener('resize', onResize)
    const onWheel = (ev: WheelEvent) => {
      ev.preventDefault()
      const r = view.getBoundingClientRect()
      zoomAt(eng, Math.exp(-ev.deltaY * 0.0015), ev.clientX - r.left, ev.clientY - r.top)
    }
    view.addEventListener('wheel', onWheel, { passive: false })
    const timers = unlockTimers.current
    return () => {
      alive = false
      ro.disconnect()
      io.disconnect()
      window.clearTimeout(rt)
      window.removeEventListener('resize', onResize)
      view.removeEventListener('wheel', onWheel)
      cancelAnimationFrame(eng.raf)
      window.clearTimeout(eng.popTimer)
      timers.forEach((t) => {
        window.clearInterval(t)
        window.clearTimeout(t)
      })
    }
  }, [eng])

  // pan e pinça
  const onPointerDown = (ev: PointerEvent<HTMLDivElement>) => {
    if ((ev.target as Element).closest('[data-mm-ui]')) return
    eng.pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY })
    eng.moved = false
    eng.canvas?.removeAttribute('data-ease')
    const p = [...eng.pts.values()]
    if (p.length === 1) eng.last = { x: ev.clientX, y: ev.clientY, sx: ev.clientX, sy: ev.clientY }
    if (p.length === 2) eng.pinch = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)
  }
  const onPointerMove = (ev: PointerEvent<HTMLDivElement>) => {
    if (!eng.pts.has(ev.pointerId)) return
    eng.pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY })
    const p = [...eng.pts.values()]
    const view = ev.currentTarget
    if (p.length === 2 && eng.pinch) {
      const [a, c] = p
      const d = Math.hypot(a.x - c.x, a.y - c.y)
      const r = view.getBoundingClientRect()
      zoomAt(eng, d / eng.pinch, (a.x + c.x) / 2 - r.left, (a.y + c.y) / 2 - r.top)
      eng.pinch = d
      eng.moved = true
      return
    }
    const last = eng.last
    if (!last) return
    if (!eng.moved && Math.hypot(ev.clientX - last.sx, ev.clientY - last.sy) > 4) {
      eng.moved = true
      view.setAttribute('data-drag', '')
      try {
        view.setPointerCapture(ev.pointerId)
      } catch {
        // ponteiro já liberado
      }
    }
    if (eng.moved) {
      eng.cam.x += ev.clientX - last.x
      eng.cam.y += ev.clientY - last.y
      apply(eng)
    }
    last.x = ev.clientX
    last.y = ev.clientY
  }
  const onPointerUp = (ev: PointerEvent<HTMLDivElement>) => {
    eng.pts.delete(ev.pointerId)
    if (eng.pts.size < 2) eng.pinch = null
    if (!eng.pts.size) {
      eng.last = null
      ev.currentTarget.removeAttribute('data-drag')
      window.setTimeout(() => {
        eng.moved = false
      }, 0)
    }
  }

  const onNode = (n: MmNode) => {
    if (eng.moved) return
    setSel(n.id)
    if (n.depth === 1) setOpen((o) => o.map((v, k) => (k === n.branch ? !v : v)))
  }

  const pickSubject = (i: number) => {
    popNext.current = true
    setBuild((b) => ({ subj: i, n: b.n + 1 }))
    setOpen([true, true, true, true])
    setSel(null)
  }

  const setLock = (on: boolean) => {
    setLocked(on)
    setRunning(false)
    setProgT('')
  }

  const unlock = () => {
    setRunning(true)
    let q = 0
    const iv = window.setInterval(() => {
      q++
      setProgT(`Rodada: ${q}/10 questões`)
      if (q >= 10) {
        window.clearInterval(iv)
        setProgT('Rodada concluída. Mapa liberado.')
        unlockTimers.current.push(
          window.setTimeout(() => {
            setLock(false)
            fit(eng, true)
            pop(eng)
          }, 350),
        )
      }
    }, 90)
    unlockTimers.current.push(iv)
  }

  return (
    <section className={section} id="mapa-mental">
      <div className={cn(container, 'grid grid-cols-[minmax(0,410px)_minmax(0,680px)] items-center justify-between gap-14 max-[1100px]:grid-cols-1 max-[1100px]:gap-10')}>
        <div {...sr(0)} className="min-w-0">
          <p className={eyebrow}>Mapa mental</p>
          <h2 className={h2}>
            Seu <span className={hl}>mapa mental</span> de cada matéria.
          </h2>
          <p className={cn(lead, 'max-w-[410px]')}>
            Montado a partir das suas respostas, ele mostra o que revisar antes da prova. Termine uma rodada da matéria e o mapa abre.
          </p>
          <ul className="mt-7 grid list-none gap-3.5">
            {LIST.map((t) => (
              <li key={t} className="flex items-start gap-3 text-[17px] leading-[1.4] font-semibold">
                <CheckIcon />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-3 py-[7px] text-[13px] font-bold text-on-dark">
            <i className="size-2 rounded-full bg-lime" />
            Disponível com um plano ativo
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button href="#oferta" checkout>
              {LP_CTA}
            </Button>
            <Button variant="ghost" href="#modelos">
              Ver as 17 matérias
            </Button>
          </div>
        </div>

        {/* Exemplo ilustrativo: no app, o mapa de cada matéria é montado a partir das respostas de cada aluno.
            Os itens abaixo são tópicos usuais do edital da 1ª fase, e os números de tentativas/acertos são de exemplo. */}
        <div {...sr(1)} className="relative min-w-0">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <div
              className="flex flex-wrap gap-1.5 max-[620px]:w-full max-[620px]:flex-nowrap max-[620px]:overflow-x-auto max-[620px]:pb-0.5 max-[620px]:[scrollbar-width:none] max-[620px]:[&::-webkit-scrollbar]:hidden"
              role="group"
              aria-label="Escolha a matéria"
            >
              {MM_SUBJECTS.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  className="h-9 rounded-full border border-ink/[.22] bg-white px-[13px] text-[13.5px] font-bold text-ink transition-[translate,scale,background-color,border-color] duration-150 ease-[ease] hover:-translate-y-px hover:border-ink active:translate-y-px active:scale-[.97] aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-lime max-[620px]:flex-none"
                  aria-pressed={i === build.subj}
                  onClick={() => pickSubject(i)}
                >
                  {d.name}
                </button>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 text-[13px] font-bold text-muted">
              Ver mapa fechado{' '}
              <button
                type="button"
                className="relative h-6 w-10 rounded-full border border-ink/[.22] bg-line transition-[background-color] duration-200 ease-[ease] after:absolute after:top-0.5 after:left-0.5 after:size-[18px] after:rounded-full after:bg-white after:shadow-[0_1px_3px_rgba(27,29,31,.3)] after:transition-transform after:duration-200 after:ease-[ease] after:content-[''] aria-pressed:bg-ink aria-pressed:after:translate-x-4 aria-pressed:after:bg-lime"
                aria-pressed={locked}
                aria-label="Ver mapa fechado"
                onClick={() => setLock(!locked)}
              />
            </span>
          </div>
          <span
            className="pointer-events-none absolute top-[55%] left-1/2 h-[105%] w-[115%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(198,255,0,.45),rgba(198,255,0,.14)_55%,transparent)]"
            aria-hidden="true"
          />
          <div className="relative rounded-[34px] bg-ink p-2.5 shadow-lp max-[620px]:rounded-[28px] max-[620px]:p-[7px]">
            <div className="relative overflow-hidden rounded-[26px] bg-white font-sans text-ink max-[620px]:rounded-[22px]">
              <div className="flex items-center justify-between px-5 pt-2.5 text-[13px] font-extrabold">
                <span>9:41</span>
                <i
                  className="relative h-[11px] w-[22px] rounded-[3px] border-[1.5px] border-ink after:absolute after:inset-[1.5px_4px_1.5px_1.5px] after:rounded-[1px] after:bg-ink after:content-['']"
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center gap-2.5 px-[18px] pt-2.5">
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
                <b className="text-[18px] font-extrabold">Mapa mental</b>
              </div>
              <div className="group/row mx-[18px] mt-3 flex items-center gap-3 rounded-2xl border border-line p-2.5 max-[620px]:flex-wrap">
                <span className="size-[46px] flex-none overflow-hidden rounded-[11px]">
                  <img
                    className="size-full object-cover transition-transform duration-[350ms] ease-[ease] group-hover/row:scale-[1.03]"
                    src={subject.cover}
                    alt=""
                  />
                </span>
                <span className="min-w-0 font-serif text-[14px] leading-[1.15] font-bold tracking-[.03em] uppercase">
                  {subject.name}
                </span>
                <div className="ml-auto flex gap-3.5 text-right max-[620px]:ml-0 max-[620px]:grid max-[620px]:w-full max-[620px]:grid-cols-[repeat(4,auto)] max-[620px]:justify-between max-[620px]:gap-x-2.5 max-[620px]:gap-y-1.5 max-[620px]:text-left">
                  <div className="min-w-0">
                    <small className={statSmall}>Tentativas</small>
                    <b className={statB}>{subject.stats[0]}</b>
                  </div>
                  <div className="min-w-0">
                    <small className={statSmall}>Acertos</small>
                    <b className={statB}>{subject.stats[1]}</b>
                  </div>
                  <div className="min-w-0">
                    <small className={cn(statSmall, "max-[620px]:text-[0px] max-[620px]:leading-[1.2] max-[620px]:before:text-[9.5px] max-[620px]:before:content-['Aproveit.']")}>
                      Aproveitamento
                    </small>
                    <b className={cn(statB, 'rounded-[5px] bg-lime px-[5px]')}>{subject.stats[2]}%</b>
                  </div>
                  <div className="min-w-0">
                    <small className={cn(statSmall, "max-[620px]:text-[0px] max-[620px]:leading-[1.2] max-[620px]:before:text-[9.5px] max-[620px]:before:content-['Últ._atividade']")}>
                      Última atividade
                    </small>
                    <b className={statB}>{subject.stats[3]}</b>
                  </div>
                </div>
              </div>
              <p className="mx-[18px] mt-2.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-muted">
                <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
                </svg>
                Arraste e aproxime para explorar.
              </p>

              <div
                ref={(el) => {
                  eng.view = el
                }}
                className="relative mt-2 h-[560px] cursor-grab touch-none overflow-hidden border-t border-line select-none [background:radial-gradient(rgba(27,29,31,.08)_1px,transparent_1.2px)_0_0/18px_18px,var(--color-paper-2)] data-[drag]:cursor-grabbing max-[620px]:h-[380px]"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
              >
                <div
                  ref={(el) => {
                    eng.canvas = el
                  }}
                  className="absolute top-0 left-0 h-[1600px] w-[2400px] origin-top-left data-[ease]:[transition:transform_.35s_ease]"
                >
                  <svg
                    ref={(el) => {
                      eng.svg = el
                    }}
                    className="pointer-events-none absolute top-0 left-0 h-[1600px] w-[2400px] max-w-none overflow-visible"
                    width="1"
                    height="1"
                  >
                    {nodes.slice(1).map((n) => (
                      <path
                        key={`${build.n}-${n.id}`}
                        ref={(el) => {
                          n.path = el
                        }}
                        className={cn(
                          'fill-none stroke-[rgba(95,99,104,.45)] [stroke-width:1.4] transition-opacity duration-[250ms] ease-[ease]',
                          n.depth === 2 && !open[n.branch] && 'opacity-0',
                        )}
                        fill="none"
                        stroke="rgba(95,99,104,.45)"
                        strokeWidth="1.4"
                      />
                    ))}
                  </svg>
                  {nodes.map((n) => {
                    const hidden = n.depth === 2 && !open[n.branch]
                    return (
                      <button
                        key={`${build.n}-${n.id}`}
                        ref={(el) => {
                          n.el = el
                        }}
                        type="button"
                        className={nodeCls(n, sel === n.id, hidden)}
                        tabIndex={hidden ? -1 : 0}
                        aria-expanded={n.depth === 1 ? open[n.branch] : undefined}
                        onClick={() => onNode(n)}
                      >
                        {n.t}
                        {n.depth === 1 && (
                          <span
                            className="absolute top-1/2 right-2 -mt-2 grid size-4 place-items-center rounded-[5px] border-[1.5px] border-ink bg-lime text-[12px] leading-none font-black"
                            aria-hidden="true"
                          >
                            {open[n.branch] ? '−' : '+'}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
                <div data-mm-ui className="absolute right-3 bottom-3 z-[3] flex gap-1.5">
                  <button type="button" className={zoomBtn} aria-label="Diminuir zoom" onClick={() => zoomAt(eng, 0.8, eng.view!.clientWidth / 2, eng.view!.clientHeight / 2, true)}>
                    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                  <button type="button" className={zoomBtn} aria-label="Aumentar zoom" onClick={() => zoomAt(eng, 1.25, eng.view!.clientWidth / 2, eng.view!.clientHeight / 2, true)}>
                    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <button type="button" className={cn(zoomBtn, 'max-[620px]:px-2 max-[620px]:text-[12px]')} onClick={() => fit(eng, true)}>
                    Centralizar
                  </button>
                </div>
                <div
                  data-mm-ui
                  className={cn(
                    'absolute inset-0 z-[4] grid place-items-center bg-[rgba(246,247,244,.96)] p-6 text-center transition-[opacity,visibility] duration-300 ease-[ease]',
                    locked ? 'visible opacity-100' : 'invisible opacity-0',
                  )}
                  aria-hidden={!locked}
                >
                  <div className="max-w-[320px]">
                    <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-ink text-lime">
                      <svg className="size-[26px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                      </svg>
                    </div>
                    <h3 className="mt-3.5 text-[18px] font-extrabold">Seu mapa ainda está fechado.</h3>
                    <p className="mt-1.5 text-[14px] leading-[1.45] text-muted">
                      Termine uma rodada de <b>{subject.name}</b> para liberar.
                    </p>
                    <div className={cn('mt-3.5 h-2 overflow-hidden rounded-full bg-line transition-opacity duration-200 ease-[ease]', running ? 'opacity-100' : 'opacity-0')}>
                      <i className={cn('block h-full rounded-[inherit] bg-ink', running ? 'w-full [transition:width_.9s_ease]' : 'w-0')} />
                    </div>
                    {/* .mm-lock p vencia .mm-progt no original: 14px / 1.45 */}
                    <p className="mt-1.5 min-h-4 text-[14px] leading-[1.45] font-bold text-muted tabular-nums">{progT}</p>
                    <Button className="mt-4 px-[22px] py-[13px] text-[14.5px]" disabled={running} onClick={unlock}>
                      Liberar com uma rodada
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

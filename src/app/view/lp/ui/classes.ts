// Classes-base da LP (equivalentes ao antigo public/oab/css/styles.css). Combine com cn().

export const container = 'mx-auto w-full max-w-[1200px] px-6'

export const section = 'relative py-28 max-[960px]:py-20'
export const sectionTight = 'relative py-[72px]'
export const sectionAlt = 'bg-paper-2'
export const sectionDark = 'bg-ink text-on-dark'

export const sectionHead = 'mx-auto mb-14 max-w-[760px] text-center'
export const eyebrow =
  'mb-4 inline-flex items-center gap-2 text-[13px] font-extrabold tracking-[.16em] text-ink uppercase'

export const h1 =
  'font-display text-[clamp(40px,5.6vw,80px)] leading-[1.02] font-normal tracking-[-.035em]'
export const h2 =
  'font-display text-[clamp(32px,3.8vw,52px)] leading-[1.05] font-normal tracking-[-.03em]'
export const h3 = 'font-display text-[22px] leading-[1.25] font-bold tracking-[-.01em]'
export const lead = 'mt-[18px] text-[clamp(17px,1.5vw,21.7px)] leading-[1.45] text-muted'

/** Marca-texto verde atrás da palavra (antigo .hl / .grad-text). */
export const hl =
  'rounded-[.12em] bg-lime px-[.12em] text-ink [box-decoration-break:clone] [-webkit-box-decoration-break:clone]'

export const card =
  'rounded-[20px] border border-ink/10 bg-white p-7 transition-[border-color,transform] duration-200 hover:border-ink/[.22]'
export const pill =
  'inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-line px-3.5 py-1.5 text-[13px] font-semibold text-muted'
export const badge =
  'inline-block rounded-full bg-lime px-3 py-1 text-[12px] font-extrabold tracking-[.04em] text-[#0b0b10] uppercase'

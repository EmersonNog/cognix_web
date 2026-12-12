import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Sombras do tema (styles/lp.css) para o merge saber que `shadow-none` substitui `shadow-lp`.
const twMerge = extendTailwindMerge({
  extend: { theme: { shadow: ['lp', 'glow', 'btn-primary'] } },
})

/** Junta classes do Tailwind; a última vence em conflitos (`cn(h2, 'text-[40px]')`). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

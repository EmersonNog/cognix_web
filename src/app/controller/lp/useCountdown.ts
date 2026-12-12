import { createContext, useContext } from 'react'

import { LP_EXAM_START } from '@/app/model/lp/offer'

export type Countdown = {
  days: number
  hours: string
  minutes: string
  seconds: string
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export function computeCountdown(now: number): Countdown {
  const ms = Math.max(0, LP_EXAM_START.getTime() - now)
  return {
    days: Math.floor(ms / 864e5),
    hours: pad(Math.floor((ms % 864e5) / 36e5)),
    minutes: pad(Math.floor((ms % 36e5) / 6e4)),
    seconds: pad(Math.floor((ms % 6e4) / 1e3)),
  }
}

export const CountdownContext = createContext<Countdown | null>(null)

/** Contagem até a 1ª fase; precisa de <CountdownProvider> (um relógio só para a página). */
export function useCountdown(): Countdown {
  const value = useContext(CountdownContext)
  if (!value) {
    throw new Error('useCountdown precisa de <CountdownProvider>')
  }
  return value
}

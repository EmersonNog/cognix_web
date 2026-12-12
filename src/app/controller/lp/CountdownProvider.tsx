import { useEffect, useState, type ReactNode } from 'react'

import { computeCountdown, CountdownContext } from '@/app/controller/lp/useCountdown'

/** Um único relógio (1 s) para todas as contagens regressivas da LP. */
export function CountdownProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState(() => computeCountdown(Date.now()))

  useEffect(() => {
    const id = window.setInterval(() => setValue(computeCountdown(Date.now())), 1000)
    return () => window.clearInterval(id)
  }, [])

  return <CountdownContext.Provider value={value}>{children}</CountdownContext.Provider>
}

import { useEffect } from 'react'

import { scrollToCurrentHashTarget } from '@/app/controller/landingRoute'
import { CountdownProvider } from '@/app/controller/lp/CountdownProvider'
import { useLpGlobalClicks } from '@/app/controller/lp/useLpGlobalClicks'
import { useScrollReveal } from '@/app/controller/lp/useScrollReveal'
import { ScrollLayer } from '@/app/view/lp/ScrollLayer'
import { AgenteSection } from '@/app/view/lp/sections/AgenteSection'
import { AreasSection } from '@/app/view/lp/sections/AreasSection'
import { CalculadoraSection } from '@/app/view/lp/sections/CalculadoraSection'
import { ComparativoSection } from '@/app/view/lp/sections/ComparativoSection'
import { CtaFaqSection } from '@/app/view/lp/sections/CtaFaqSection'
import { DiagnosticoSection } from '@/app/view/lp/sections/DiagnosticoSection'
import { EconomiaSection } from '@/app/view/lp/sections/EconomiaSection'
import { FoldCta } from '@/app/view/lp/sections/FoldCta'
import { FOLD_CTAS } from '@/app/view/lp/sections/foldCtas'
import { FooterSection } from '@/app/view/lp/sections/FooterSection'
import { FuncionalidadesSection } from '@/app/view/lp/sections/FuncionalidadesSection'
import { GarantiaSection } from '@/app/view/lp/sections/GarantiaSection'
import { HeroSection } from '@/app/view/lp/sections/HeroSection'
import { ImagensSection } from '@/app/view/lp/sections/ImagensSection'
import { IntegracoesSection } from '@/app/view/lp/sections/IntegracoesSection'
import { MapaMentalSection } from '@/app/view/lp/sections/MapaMentalSection'
import { ModelosSection } from '@/app/view/lp/sections/ModelosSection'
import { PlanosSection } from '@/app/view/lp/sections/PlanosSection'
import { ProvaSocialSection } from '@/app/view/lp/sections/ProvaSocialSection'
import { SegurancaSection } from '@/app/view/lp/sections/SegurancaSection'
import { TopbarSection } from '@/app/view/lp/sections/TopbarSection'
import { VideosSection } from '@/app/view/lp/sections/VideosSection'
import { WhatsappSection } from '@/app/view/lp/sections/WhatsappSection'

function LpSections() {
  useScrollReveal()
  useLpGlobalClicks()
  // Entrada direta por âncora (/#faq, links antigos /oab/#oferta): a seção só existe depois do render,
  // e as imagens acima dela mudam a altura até o load; ancora de novo quando tudo carregar.
  useEffect(() => {
    scrollToCurrentHashTarget()
    if (!window.location.hash || document.readyState === 'complete') return
    const onLoad = () => scrollToCurrentHashTarget()
    window.addEventListener('load', onLoad, { once: true })
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <>
      <TopbarSection />
      <HeroSection />
      <FoldCta {...FOLD_CTAS.hero} />
      <EconomiaSection />
      <FoldCta {...FOLD_CTAS.economia} />
      <ModelosSection />
      <FoldCta {...FOLD_CTAS.modelos} />
      <AgenteSection />
      <FoldCta {...FOLD_CTAS.agente} />
      <WhatsappSection />
      <CalculadoraSection />
      <FoldCta {...FOLD_CTAS.trilha} />
      <IntegracoesSection />
      <FoldCta {...FOLD_CTAS.integracoes} />
      <ImagensSection />
      <MapaMentalSection />
      <FoldCta {...FOLD_CTAS.mapaMental} />
      <VideosSection />
      <FoldCta {...FOLD_CTAS.videos} />
      <FuncionalidadesSection />
      <FoldCta {...FOLD_CTAS.funcionalidades} />
      <AreasSection />
      <FoldCta {...FOLD_CTAS.areas} />
      <PlanosSection />
      <FoldCta {...FOLD_CTAS.planos} />
      <GarantiaSection />
      <FoldCta {...FOLD_CTAS.garantia} />
      <ProvaSocialSection />
      <FoldCta {...FOLD_CTAS.provaSocial} />
      <DiagnosticoSection />
      <ComparativoSection />
      <FoldCta {...FOLD_CTAS.comparativo} />
      <SegurancaSection />
      <FoldCta {...FOLD_CTAS.seguranca} />
      <CtaFaqSection />
      <FooterSection />
      <ScrollLayer />
    </>
  )
}

/** LP da OAB (página inicial do site). */
export function LpPageView() {
  return (
    <CountdownProvider>
      <div className="lp overflow-x-clip bg-paper pb-[72px] font-sans leading-[1.6] text-ink antialiased">
        <LpSections />
      </div>
    </CountdownProvider>
  )
}

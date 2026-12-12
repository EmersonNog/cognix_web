import { useMetaPixelPageTracking } from '@/app/controller/useMetaPixelPageTracking'
import { useLandingPageController } from '@/app/controller/useLandingPageController'
import { ContactPageView } from '@/app/view/ContactPageView'
import { LegalPageView } from '@/app/view/LegalPageView'
import { SubscriptionPageView } from '@/app/view/SubscriptionPageView'
import { LpPageView } from '@/app/view/lp/LpPageView'

function App() {
  useMetaPixelPageTracking()

  const { isContactPage, isScrolled, isSubscriptionPage, legalPage } =
    useLandingPageController()

  if (legalPage) {
    return <LegalPageView isScrolled={isScrolled} page={legalPage} />
  }

  if (isContactPage) {
    return <ContactPageView isScrolled={isScrolled} />
  }

  if (isSubscriptionPage) {
    return <SubscriptionPageView isScrolled={isScrolled} />
  }

  // Links antigos para /oab/ continuam funcionando: a LP agora mora na raiz.
  if (window.location.pathname.replace(/\/+$/, '') === '/oab') {
    window.history.replaceState(null, '', `/${window.location.hash}`)
  }

  return <LpPageView />
}

export default App

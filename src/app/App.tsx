import { useMetaPixelPageTracking } from '@/app/controller/useMetaPixelPageTracking'
import { useLandingPageController } from '@/app/controller/useLandingPageController'
import { ContactPageView } from '@/app/view/ContactPageView'
import { LegalPageView } from '@/app/view/LegalPageView'
import { SubscriptionPageView } from '@/app/view/SubscriptionPageView'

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

  // A página inicial agora é a LP estática em public/oab (rota /oab).
  window.location.replace(`/oab/${window.location.hash}`)
  return null
}

export default App

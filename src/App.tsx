import './App.css'
import blueLogo from './assets/images/blueLogo.png'
import desktopScreens from './assets/images/desktopScreens.png'
import { useEffect, useState } from 'react'
import { Footer } from './components/Footer'
import { FaqSection } from './components/FaqSection'
import { NavBar } from './components/NavBar'
import { SignUpSection } from './components/SignUpSection'
import { TermsPage } from './components/TermsPage'

// Redirect targets used by the landing page CTAs.
const SIGNUP_REDIRECT_URL = 'https://app.nubadent.com/register'
const LOGIN_REDIRECT_URL = 'https://app.nubadent.com/login'
const FOOTER_SIGNUP_REDIRECT_URL = 'https://app.nubadent.com/register'
const LINKEDIN_URL = 'https://www.linkedin.com/company/nubalab/'
const INSTAGRAM_URL = 'https://www.instagram.com/nubalab.cloud?igsh=emwwZTExOGpxMWRq&utm_source=qr'
const TIKTOK_URL = 'https://www.tiktok.com/@nubalab.cloud?_r=1&_t=ZS-96YoYLZnRGp'

function App() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const isTermsPage = hash === '#/terminos' || hash === '#/terms'

  if (isTermsPage) {
    return (
      <TermsPage
        logoSrc={blueLogo}
        registerRedirectUrl={SIGNUP_REDIRECT_URL}
        footerSignupRedirectUrl={FOOTER_SIGNUP_REDIRECT_URL}
        linkedinUrl={LINKEDIN_URL}
        instagramUrl={INSTAGRAM_URL}
        tiktokUrl={TIKTOK_URL}
      />
    )
  }

  return (
    <div className="landing">
      {/* Top navigation with logo + login CTA */}
      <NavBar logoSrc={blueLogo} loginRedirectUrl={LOGIN_REDIRECT_URL} />

      <div className="pageContainer">
        {/* Hero section with headline + signup form */}
        <main className="hero">
          <div className="heroContent">
            <h1 className="heroTitle">Historias clínicas ilimitadas</h1>
            <p className="heroCopy">
              Se parte de los primeros 500 beta <br />
              testers que van a disfrutar por 2 meses <br />
              sin costo.
            </p>

            {/* Primary email signup CTA */}
            <SignUpSection redirectUrl={SIGNUP_REDIRECT_URL} />
          </div>
          {/* Decorative hero background/media layer */}
          <div className="heroMedia" aria-hidden="true"></div>
        </main>

        {/* Product feature overview screenshot montage */}
        <section className="functions" id="functions">
          <div className="functionsInner">
            <h2 className="functionsTitle">Funcionalidades</h2>
            <img
              className="functionsImage"
              src={desktopScreens}
              alt="Pantallas de Nubadent en escritorio"
              loading="lazy"
            />
          </div>
        </section>

        {/* Accordion-style FAQ */}
        <FaqSection />
      </div>

      {/* Footer with secondary signup + social/contact links */}
      <Footer
        signupRedirectUrl={FOOTER_SIGNUP_REDIRECT_URL}
        linkedinUrl={LINKEDIN_URL}
        instagramUrl={INSTAGRAM_URL}
        tiktokUrl={TIKTOK_URL}
      />
    </div>
  )
}

export default App

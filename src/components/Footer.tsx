import linkedinIcon from '../assets/icons/linkedinIcon.png'
import instagramIcon from '../assets/icons/instagramIcon.png'
import tiktokIcon from '../assets/icons/tiktokIcon.png'
import phoneIcon from '../assets/icons/phoneIcon.png'
import mailIcon from '../assets/icons/mailIcon.png'
import addressIcon from '../assets/icons/addressIcon.png'
import { useEmailSignup } from '../hooks/useEmailSignup'

// Footer includes a secondary signup form plus contact and social links.
type FooterProps = {
  signupRedirectUrl: string
  linkedinUrl: string
  instagramUrl: string
  tiktokUrl: string
}

export function Footer({ signupRedirectUrl, linkedinUrl, instagramUrl, tiktokUrl }: FooterProps) {
  // Shared signup behavior (email state + validation + redirect).
  const { email, emailError, emailInputRef, handleSubmit, handleEmailChange } =
    useEmailSignup(signupRedirectUrl)

  return (
    <footer className="landingFooter">
      <div className="footerInner">
        <div className="footerCol footerColSignup">
          <p className="footerSignupTitle">Usa tu correo para crear una cuenta</p>
          {/* Secondary signup CTA in the footer */}
          <form className="footerSignupForm" onSubmit={handleSubmit} noValidate>
            <label className="footerSignupLabel">
              <span className="srOnly">Email</span>
              <input
                ref={emailInputRef}
                className="footerSignupInput"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Email*"
                value={email}
                // Keep React state in sync with the input element.
                onChange={(e) => handleEmailChange(e.target.value)}
                required
              />
            </label>
            <button className="footerSignupButton" type="submit">
              Inscribirse
            </button>
          </form>
          {emailError ? (
            <div className="footerSignupAlert" role="alert" aria-live="polite">
              <span className="footerSignupAlertIcon" aria-hidden="true">
                !
              </span>
              <p className="footerSignupAlertText">{emailError}</p>
            </div>
          ) : null}
        </div>

        <div className="footerCol">
          <p className="footerTitle">Información de contacto</p>
          <ul className="footerList">
            <li className="footerListItem">
              <img className="footerListIcon" src={phoneIcon} alt="" aria-hidden="true" />
              <span className="footerListText">+57 311 394 9939</span>
            </li>
            <li className="footerListItem">
              <img className="footerListIcon" src={mailIcon} alt="" aria-hidden="true" />
              <span className="footerListText">info@nubadent.co</span>
            </li>
          </ul>
        </div>

        <div className="footerCol footerColLocation">
          <p className="footerTitle">Ubicación y oficina</p>
          <ul className="footerList">
            <li className="footerListItem">
              <img className="footerListIcon" src={addressIcon} alt="" aria-hidden="true" />
              <span className="footerListText">Cra 52 #82-2 63 BAQ-COL</span>
            </li>
          </ul>
        </div>

        <div className="footerCol footerColSocial">
          <p className="footerTitle">Redes sociales</p>
          <div className="socialButtons">
            {/* External links open in a new tab */}
            <a className="socialButton" href={linkedinUrl} target="_blank" rel="noreferrer">
              <img className="socialIcon" src={linkedinIcon} alt="LinkedIn" />
            </a>
            <a className="socialButton" href={instagramUrl} target="_blank" rel="noreferrer">
              <img className="socialIcon" src={instagramIcon} alt="Instagram" />
            </a>
            <a className="socialButton" href={tiktokUrl} target="_blank" rel="noreferrer">
              <img className="socialIcon" src={tiktokIcon} alt="TikTok" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

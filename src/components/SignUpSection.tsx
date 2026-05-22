import { useEmailSignup } from '../hooks/useEmailSignup'

// Email signup form used in the hero section.
type SignUpSectionProps = {
  redirectUrl: string
}

export function SignUpSection({ redirectUrl }: SignUpSectionProps) {
  const { email, emailError, emailInputRef, handleSubmit, handleEmailChange } =
    useEmailSignup(redirectUrl)

  return (
    <div className="signUpSection">
      <p className="signUpTitle">¿Quieres ser parte de nuestra comunidad betatesters?</p>
      <p className="signUpSubtitle">Ingresa tu correo electrónico para crear tu cuenta</p>

      <form className="signUpForm" onSubmit={handleSubmit} noValidate>
        <label className="signUpLabel">
          <span className="srOnly">Correo electrónico</span>
          <input
            ref={emailInputRef}
            className="signUpInput"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="correo electrónico"
            value={email}
            // Keep React state in sync with the input element.
            onChange={(e) => handleEmailChange(e.target.value)}
            required
          />
        </label>
        <button className="signUpButton" type="submit">
          Comenzar
        </button>
      </form>
      {emailError ? (
        <div className="signUpAlert" role="alert" aria-live="polite">
          <span className="signUpAlertIcon" aria-hidden="true">
            !
          </span>
          <p className="signUpAlertText">{emailError}</p>
        </div>
      ) : null}
    </div>
  )
}

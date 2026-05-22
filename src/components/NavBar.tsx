import { useEffect, useState } from 'react'

// Simple sticky header that changes appearance when the page is scrolled.
type NavBarProps = {
  logoSrc: string
  loginRedirectUrl: string
}

export function NavBar({ logoSrc, loginRedirectUrl }: NavBarProps) {
  // Tracks whether we should render the "scrolled" header style.
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    // Update on mount and on scroll for the sticky header background/shadow.
    const update = () => setIsScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={isScrolled ? 'landingHeader landingHeaderScrolled' : 'landingHeader'}>
      <div className="brand">
        <img className="brandLogo" src={logoSrc} alt="nubadent" />
      </div>

      <button
        className="loginButton"
        type="button"
        // Navigate to the configured login URL.
        onClick={() => window.location.assign(loginRedirectUrl)}
      >
        Iniciar sesión
      </button>
    </header>
  )
}

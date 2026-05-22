import { useRef, useState, type FormEvent } from 'react'

export function useEmailSignup(redirectUrl: string) {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string | null>(null)
  const emailInputRef = useRef<HTMLInputElement | null>(null)

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const validateEmail = (value: string) => {
    const trimmedEmail = value.trim()
    const isValid = isValidEmail(trimmedEmail)
    const input = emailInputRef.current

    if (isValid) {
      setEmailError(null)
      if (input) input.setCustomValidity('')
      return { isValid: true, trimmedEmail }
    }

    const message = 'Ingresa un correo electrónico válido'
    setEmailError(message)
    if (input) {
      input.setCustomValidity(message)
      input.reportValidity()
      input.focus()
    }
    return { isValid: false, trimmedEmail }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { isValid, trimmedEmail } = validateEmail(email)
    if (!isValid) return
    const separator = redirectUrl.includes('?') ? '&' : '?'
    const encodedEmail = encodeURIComponent(trimmedEmail).replace(/%40/g, '@')
    window.location.href = `${redirectUrl}${separator}email=${encodedEmail}`
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    setEmailError(null)
    const input = emailInputRef.current
    if (!input) return
    input.setCustomValidity('')
  }

  return { email, emailError, emailInputRef, handleSubmit, handleEmailChange }
}

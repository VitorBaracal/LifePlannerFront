import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/app/providers/UseAuth'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { BaseButton } from '@/components/shared/buttons/BaseButton'
import { BaseTextField } from '@/components/shared/inputs/BaseTextField'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Sys
 * Description: Login form feature. Collects credentials and delegates authentication to AuthProvider.
 */
export function LoginForm() {

  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      await login(email, password)
      navigate(AppRoutes.TASKS_DASHBOARD, { replace: true })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to sign in.'
      setErrorMessage(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1 className="login-form__title">LifePlanner</h1>
      <p className="login-form__subtitle">Sign in to your account</p>

      {errorMessage && (
        <p className="login-form__error" role="alert">
          {errorMessage}
        </p>
      )}

      <BaseTextField
        className="login-form__field"
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <BaseTextField
        className="login-form__field"
        label="Password"
        type="password"
        name="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <BaseButton
        variant="primary"
        type="submit"
        disabled={isSubmitting}
        className="login-form__submit"
      >
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </BaseButton>
    </form>
  )
}

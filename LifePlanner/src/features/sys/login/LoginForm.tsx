import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { useAuth } from '@/app/providers/UseAuth'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'
import { PasswordField } from '@/features/sys/login/PasswordField'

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
  const [remember, setRemember] = useState(false)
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
        error instanceof Error ? error.message : 'Não foi possível entrar.'
      setErrorMessage(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>

      <div className="login-form__badge" aria-hidden="true">
        <span className="login-form__badge-grid" />
        <span className="login-form__badge-tile">
          <LogIn className="login-form__badge-icon" size={26} strokeWidth={2.25} />
        </span>
      </div>

      <h1 className="login-form__title">Acesse sua conta!</h1>
      <p className="login-form__subtitle">
        Continue organizando tarefas, finanças e viagens direto com a LifePlanner.
      </p>

      {errorMessage && (
        <p className="login-form__error" role="alert">
          {errorMessage}
        </p>
      )}

      <BaseTextField
        className="login-form__field"
        label="E-mail"
        type="email"
        name="email"
        placeholder="voce@email.com"
        autoComplete="email"
        inputMode="email"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="next"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <PasswordField
        className="login-form__field"
        label="Senha"
        name="password"
        placeholder="Sua senha"
        enterKeyHint="go"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <div className="login-form__row">
        <label className="login-form__remember">
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          Lembrar de mim
        </label>
        <a href="#" className="login-form__link">
          Esqueceu a senha?
        </a>
      </div>

      <BaseButton
        variant="primary"
        type="submit"
        disabled={isSubmitting}
        className="login-form__submit"
      >
        {isSubmitting ? 'Entrando...' : 'Entrar'}
      </BaseButton>

      <p className="login-form__footer">
        Não tem conta? <a href="#">Criar conta</a>
      </p>
    </form>
  )
}

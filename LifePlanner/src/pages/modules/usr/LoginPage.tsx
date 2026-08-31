import { AuthVisualPanel } from '@/features/sys/login/AuthVisualPanel'
import { LoginForm } from '@/features/sys/login/LoginForm'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Usr
 * Description: Public login page. Split layout: branded visual panel + authentication form.
 */
export function LoginPage() {
  return (
    <main className="login-page">
      <AuthVisualPanel />
      <div className="login-page__form-side">
        <LoginForm />
      </div>
    </main>
  )
}

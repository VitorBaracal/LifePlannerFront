import { useTheme } from '@/app/providers/UseTheme'
import { AuthVisualPanel } from '@/features/sys/login/AuthVisualPanel'
import { LoginForm } from '@/features/sys/login/LoginForm'
import { ThemeToggle } from '@/features/sys/login/ThemeToggle'
import lpWordmark1x from '@/shared/styles/images/lp-wordmark-1x.png'
import lpWordmark2x from '@/shared/styles/images/lp-wordmark-2x.png'
import lpWordmark3x from '@/shared/styles/images/lp-wordmark-3x.png'
import lpWordmarkDark1x from '@/shared/styles/images/lp-wordmark-on-dark-1x.png'
import lpWordmarkDark2x from '@/shared/styles/images/lp-wordmark-on-dark-2x.png'
import lpWordmarkDark3x from '@/shared/styles/images/lp-wordmark-on-dark-3x.png'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Usr
 * Description: Public login page. Split layout: branded visual panel + authentication form.
 */
export function LoginPage() {
  const { resolvedTheme } = useTheme()

  /**
   * The wordmark is dark navy artwork — on the dark paper it would sit at
   * 1.61:1, so a lightened variant is swapped in rather than filtered.
   */
  const isDark = resolvedTheme === 'dark'
  const wordmark1x = isDark ? lpWordmarkDark1x : lpWordmark1x
  const wordmark2x = isDark ? lpWordmarkDark2x : lpWordmark2x
  const wordmark3x = isDark ? lpWordmarkDark3x : lpWordmark3x

  return (
    <main className="login-page">
      <ThemeToggle />

      <div className="login-page__form-side">
        <img
          className="login-page__brand"
          src={wordmark2x}
          srcSet={`${wordmark1x} 1x, ${wordmark2x} 2x, ${wordmark3x} 3x`}
          alt="LifePlanner"
          draggable={false}
          decoding="async"
        />
        <LoginForm />
      </div>
      <AuthVisualPanel />
    </main>
  )
}

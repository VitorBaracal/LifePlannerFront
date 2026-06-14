import { useAuth } from '@/app/providers/UseAuth'
import { BaseButton } from '@/components/shared/buttons/BaseButton'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Usr
 * Description: Authenticated user home page. Displays session user summary.
 */
export function HomeUserPage() {
  const { session, logout } = useAuth()

  return (
    <main className="home-page">
      <header className="home-page__header">
        <h1>LifePlanner</h1>
        <BaseButton variant="secondary" type="button" onClick={logout}>
          Sign out
        </BaseButton>
      </header>

      <section className="home-page__welcome">
        <h2>Hello, {session?.user.name}</h2>
        <p>Username: {session?.user.username}</p>
        <p>Email: {session?.user.email}</p>
      </section>
    </main>
  )
}

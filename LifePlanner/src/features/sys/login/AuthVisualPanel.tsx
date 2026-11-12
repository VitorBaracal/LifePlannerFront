import { OrbitGraphic } from '@/features/sys/login/OrbitGraphic'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 25/08/2026
 * Author: Cauã Tobias
 * Module: Sys
 * Description: Branded visual panel shown alongside the login form — a rounded card carrying
 * the headline, the module orbit graphic and a supporting caption.
 */
export function AuthVisualPanel() {
  const dictionary = useAppDictionary()

  return (
    <aside className="auth-visual-panel">
      <div className="auth-visual-panel__card">
        <h2 className="auth-visual-panel__headline">
          {dictionary(EnumAppDictionary.usr.LOGIN_HEADLINE)}{' '}
          <span className="auth-visual-panel__headline-accent">{dictionary(EnumAppDictionary.usr.LOGIN_HEADLINE_ACCENT)}</span>
        </h2>

        <div className="auth-visual-panel__orbit">
          <OrbitGraphic />
        </div>

        <p className="auth-visual-panel__caption">
          <strong>{dictionary(EnumAppDictionary.usr.LOGIN_CAPTION_LEAD)}</strong> {dictionary(EnumAppDictionary.usr.LOGIN_CAPTION_REST)}
        </p>

        {/* Decorative — the panel shows a single composition and does not cycle slides. */}
        <span className="auth-visual-panel__dots" aria-hidden="true">
          <span className="auth-visual-panel__dot auth-visual-panel__dot--active" />
          <span className="auth-visual-panel__dot" />
          <span className="auth-visual-panel__dot" />
        </span>
      </div>
    </aside>
  )
}

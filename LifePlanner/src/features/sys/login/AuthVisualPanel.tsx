import { FloatingCard } from '@/features/sys/login/FloatingCard'
import lpMark1x from '@/shared/styles/images/lp-mark-1x.png'
import lpMark2x from '@/shared/styles/images/lp-mark-2x.png'
import lpMark3x from '@/shared/styles/images/lp-mark-3x.png'
import lpWatermark from '@/shared/styles/images/lp-watermark.png'

/**
 * Created at: 25/08/2026
 * Author: Cauã Tobias
 * Module: Sys
 * Description: Branded visual panel shown alongside the login form — wordmark, ambient module cards and tagline.
 */
export function AuthVisualPanel() {
  return (
    <div className="auth-visual-panel">
      <img
        className="auth-visual-panel__watermark"
        src={lpWatermark}
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        decoding="async"
      />

      <div className="auth-visual-panel__brand">
        <img
          className="auth-visual-panel__mark"
          src={lpMark2x}
          srcSet={`${lpMark1x} 1x, ${lpMark2x} 2x, ${lpMark3x} 3x`}
          width={55}
          height={36}
          alt=""
          aria-hidden="true"
          draggable={false}
        />
        <span className="auth-visual-panel__wordmark">
          <span className="auth-visual-panel__wordmark-accent">Life</span>Planner
        </span>
      </div>

      <div className="auth-visual-panel__cards">
        <FloatingCard variant="finance" />
        <FloatingCard variant="tasks" />
        <FloatingCard variant="travel" />
      </div>

      <div className="auth-visual-panel__tagline">
        <p className="auth-visual-panel__eyebrow">Tarefas · Finanças · Viagens</p>
        <p className="auth-visual-panel__headline">Sua vida organizada em uma conversa.</p>
        <p className="auth-visual-panel__footer">LifePlanner</p>
      </div>
    </div>
  )
}

import type { CSSProperties } from 'react'
import { CalendarDays, DollarSign, HandCoins, Luggage, Plane, SquareCheckBig, type LucideIcon } from 'lucide-react'
import { useTheme } from '@/app/providers/UseTheme'
import { EnumModuleSystem, MODULE_REGISTRY, type ModuleSystemId } from '@/shared/enums/app/core/EnumModuleRegistry'
import lpBrandMark1x from '@/shared/styles/images/lp-brand-mark-1x.png'
import lpBrandMark2x from '@/shared/styles/images/lp-brand-mark-2x.png'
import lpBrandMark3x from '@/shared/styles/images/lp-brand-mark-3x.png'
import lpBrandMarkDark1x from '@/shared/styles/images/lp-brand-mark-on-dark-1x.png'
import lpBrandMarkDark2x from '@/shared/styles/images/lp-brand-mark-on-dark-2x.png'
import lpBrandMarkDark3x from '@/shared/styles/images/lp-brand-mark-on-dark-3x.png'

/**
 * Created at: 28/09/2026
 * Author: Cauã Tobias
 * Module: Sys
 * Description: Orbit graphic for the login visual panel — brand mark at the centre with one
 * satellite node per module icon, spread across two orbit radii.
 */

type OrbitRing = 'outer' | 'middle'

type OrbitNode = {
  readonly moduleId: ModuleSystemId
  /** Angle in degrees, clockwise from the top. */
  readonly angle: number
  /** Which orbit radius the node sits on. */
  readonly ring: OrbitRing
  readonly Icon: LucideIcon
}

/**
 * Two nodes per module, one on each radius. Splitting a pair across rings keeps
 * the staggered look of the reference while still reading as one module.
 */
const ORBIT_NODES: readonly OrbitNode[] = [
  { moduleId: EnumModuleSystem.TASKS, angle: -20, ring: 'outer', Icon: SquareCheckBig },
  { moduleId: EnumModuleSystem.TASKS, angle: 30, ring: 'middle', Icon: CalendarDays },
  { moduleId: EnumModuleSystem.FINANCE, angle: 100, ring: 'outer', Icon: DollarSign },
  { moduleId: EnumModuleSystem.FINANCE, angle: 150, ring: 'middle', Icon: HandCoins },
  { moduleId: EnumModuleSystem.TRAVEL, angle: 220, ring: 'outer', Icon: Luggage },
  { moduleId: EnumModuleSystem.TRAVEL, angle: 270, ring: 'middle', Icon: Plane },
]

export function OrbitGraphic() {
  const { resolvedTheme } = useTheme()

  /* Same reason as the wordmark: navy artwork needs a lightened variant here. */
  const isDark = resolvedTheme === 'dark'
  const mark1x = isDark ? lpBrandMarkDark1x : lpBrandMark1x
  const mark2x = isDark ? lpBrandMarkDark2x : lpBrandMark2x
  const mark3x = isDark ? lpBrandMarkDark3x : lpBrandMark3x

  return (
    <div className="orbit" aria-hidden="true">
      <span className="orbit__ring orbit__ring--outer" />
      <span className="orbit__ring orbit__ring--middle" />
      <span className="orbit__ring orbit__ring--inner" />

      <span className="orbit__center">
        <img
          className="orbit__mark"
          src={mark2x}
          srcSet={`${mark1x} 1x, ${mark2x} 2x, ${mark3x} 3x`}
          alt=""
          draggable={false}
          decoding="async"
        />
      </span>

      {ORBIT_NODES.map(({ moduleId, angle, ring, Icon }) => (
        <span
          key={`${moduleId}-${angle}`}
          className={`orbit__node orbit__node--${ring}`}
          style={{
            '--orbit-angle': `${angle}deg`,
            '--orbit-accent': MODULE_REGISTRY[moduleId].accentColor,
          } as CSSProperties}
        >
          <Icon className="orbit__icon" size={20} strokeWidth={1.75} />
        </span>
      ))}
    </div>
  )
}

import {
  resolveBaseMenuItemClassNames,
} from '@/shared/utils/components/core/menu/baseMenuHelpers'
import type { BaseMenuItemProps } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

export type { BaseMenuItemProps } from '@/shared/types/app/components/core/menu/BaseMenuTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Presentational APG `menuitem` row for {@link BaseMenu} action entries.
 */
export function BaseMenuItem({
  item,
  tabIndex = -1,
  itemRef,
  onHighlight,
  onActivate,
  onKeyDown,
  className,
}: BaseMenuItemProps) {
  const { label, icon, danger = false, disabled = false } = item

  return (
    <button
      ref={itemRef}
      type="button"
      role="menuitem"
      tabIndex={tabIndex}
      disabled={disabled}
      className={resolveBaseMenuItemClassNames({
        danger,
        disabled,
        className,
      })}
      onMouseEnter={onHighlight}
      onFocus={onHighlight}
      onClick={() => {
        if (disabled) {
          return
        }

        onActivate?.()
      }}
      onKeyDown={onKeyDown}
    >
      {icon != null ? (
        <span className="base-menu__item-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="base-menu__item-label">{label}</span>
    </button>
  )
}

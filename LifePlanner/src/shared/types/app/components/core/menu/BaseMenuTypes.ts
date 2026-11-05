import type {
  KeyboardEventHandler,
  MouseEventHandler,
  ReactElement,
  ReactNode,
  Ref,
} from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseMenu} APG menu / menu-button primitive.
 */

/**
 * Preferred vertical placement of the menu panel relative to the trigger.
 * Combined with {@link BaseMenuAlign} (default `bottom` + `start` → bottom-start).
 */
export type BaseMenuPlacement = 'bottom' | 'top'

/**
 * Horizontal alignment of the menu panel to the trigger.
 * `start` / `end` follow the inline axis (LTR: left / right).
 */
export type BaseMenuAlign = 'start' | 'end'

/**
 * Actionable menu entry (APG `menuitem`).
 * Distinct from {@link BaseDropdown} options — fires `onSelect` and closes; no selection state.
 */
export type BaseMenuItem = {
  readonly id: string
  readonly label: string
  readonly icon?: ReactNode
  /** Renders with error text tone for destructive actions. */
  readonly danger?: boolean
  readonly disabled?: boolean
  readonly onSelect?: () => void
}

/**
 * Non-interactive divider between menu sections.
 */
export type BaseMenuSeparator = {
  readonly type: 'separator'
  /** Optional stable key when multiple separators are present. */
  readonly id?: string
}

/**
 * Ordered menu content: actionable items and optional separators.
 */
export type BaseMenuEntry = BaseMenuItem | BaseMenuSeparator

/**
 * Props injected into a custom trigger via render prop or element merge.
 */
export type BaseMenuTriggerProps = {
  readonly ref: Ref<HTMLButtonElement>
  readonly id: string
  readonly type: 'button'
  readonly 'aria-haspopup': 'menu'
  readonly 'aria-expanded': boolean
  readonly 'aria-controls': string
  readonly disabled: boolean
  readonly onClick: MouseEventHandler<HTMLButtonElement>
  readonly onKeyDown: KeyboardEventHandler<HTMLButtonElement>
}

/**
 * Render-prop bag for a fully custom menu trigger.
 */
export type BaseMenuTriggerRenderProps = {
  readonly open: boolean
  readonly props: BaseMenuTriggerProps
}

export type BaseMenuProps = {
  /** Ordered actions and separators shown in the open panel. */
  readonly items: readonly BaseMenuEntry[]
  /**
   * Custom trigger: a render prop, a single button-like element (ARIA/handlers merged),
   * or omit to use the default ghost icon more control (`base-icon-button` classes).
   */
  readonly children?:
    | ReactNode
    | ((renderProps: BaseMenuTriggerRenderProps) => ReactNode)
  /**
   * Vertical placement. Defaults to `bottom` (with {@link BaseMenuProps.align} → bottom-start).
   */
  readonly placement?: BaseMenuPlacement
  /** Horizontal align. Defaults to `start`. */
  readonly align?: BaseMenuAlign
  /** Disables the trigger and prevents opening. */
  readonly disabled?: boolean
  /** Accessible name for the `role="menu"` panel. */
  readonly 'aria-label'?: string
  /**
   * Accessible name for the default more trigger.
   * Ignored when a custom `children` trigger is provided.
   */
  readonly triggerAriaLabel?: string
  /** Optional icon for the default more trigger. Defaults to Lucide `MoreHorizontal`. */
  readonly triggerIcon?: ReactNode
  /** Controlled open state. When omitted, open state is unmanaged internally. */
  readonly open?: boolean
  /** Uncontrolled initial open state when `open` is omitted. */
  readonly defaultOpen?: boolean
  readonly onOpenChange?: (open: boolean) => void
  /** Extra class on the root wrapper. */
  readonly className?: string
  /** Extra class on the `role="menu"` panel. */
  readonly menuClassName?: string
}

/**
 * Presentational props for a single {@link BaseMenuItem} row.
 */
export type BaseMenuItemProps = {
  readonly item: BaseMenuItem
  readonly tabIndex?: number
  readonly itemRef?: Ref<HTMLButtonElement>
  readonly onHighlight?: () => void
  readonly onActivate?: () => void
  readonly onKeyDown?: KeyboardEventHandler<HTMLButtonElement>
  readonly className?: string
}

/**
 * Narrow children that are a single React element (for trigger prop merge).
 */
export type BaseMenuTriggerElement = ReactElement<
  Partial<BaseMenuTriggerProps> & {
    readonly 'aria-label'?: string
    readonly className?: string
    readonly children?: ReactNode
  }
>

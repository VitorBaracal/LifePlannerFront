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

export type BaseMenuPlacement = 'bottom' | 'top'

export type BaseMenuAlign = 'start' | 'end'

export type BaseMenuItem = {
  readonly id: string
  readonly label: string
  readonly icon?: ReactNode
  readonly danger?: boolean
  readonly disabled?: boolean
  readonly onSelect?: () => void
}

export type BaseMenuSeparator = {
  readonly type: 'separator'
  readonly id?: string
}

export type BaseMenuEntry = BaseMenuItem | BaseMenuSeparator

export type BaseMenuTriggerProps = {
  readonly type: 'button'
  readonly id: string
  readonly disabled: boolean
  readonly ref: Ref<HTMLButtonElement>
  readonly 'aria-haspopup': 'menu'
  readonly 'aria-expanded': boolean
  readonly 'aria-controls': string
  readonly onClick: MouseEventHandler<HTMLButtonElement>
  readonly onKeyDown: KeyboardEventHandler<HTMLButtonElement>
}

export type BaseMenuTriggerRenderProps = {
  readonly open: boolean
  readonly props: BaseMenuTriggerProps
}

export type BaseMenuProps = {
  readonly placement?: BaseMenuPlacement
  readonly align?: BaseMenuAlign
  readonly 'aria-label'?: string
  readonly items: readonly BaseMenuEntry[]
  readonly triggerAriaLabel?: string
  readonly open?: boolean
  readonly defaultOpen?: boolean
  readonly disabled?: boolean
  readonly children?:
    | ReactNode
    | ((renderProps: BaseMenuTriggerRenderProps) => ReactNode)
  readonly triggerIcon?: ReactNode
  readonly onOpenChange?: (open: boolean) => void
  readonly menuClassName?: string
  readonly className?: string
}

export type BaseMenuItemProps = {
  readonly item: BaseMenuItem
  readonly tabIndex?: number
  readonly itemRef?: Ref<HTMLButtonElement>
  readonly onHighlight?: () => void
  readonly onActivate?: () => void
  readonly onKeyDown?: KeyboardEventHandler<HTMLButtonElement>
  readonly className?: string
}

export type BaseMenuTriggerElement = ReactElement<
  Partial<BaseMenuTriggerProps> & {
    readonly 'aria-label'?: string
    readonly className?: string
    readonly children?: ReactNode
  }
>

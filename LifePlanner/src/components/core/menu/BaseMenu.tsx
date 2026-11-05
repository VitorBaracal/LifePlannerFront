import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { MoreHorizontal } from 'lucide-react'
import { BaseMenuItem } from '@/components/core/menu/BaseMenuItem'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  getBaseMenuFocusableIndexes,
  isBaseMenuItem,
  isBaseMenuSeparator,
  resolveBaseMenuEntryKey,
  resolveBaseMenuInitialFocusIndex,
  resolveBaseMenuNextFocusIndex,
  resolveBaseMenuPanelClassNames,
  resolveBaseMenuRootClassNames,
} from '@/shared/utils/components/core/menu/baseMenuHelpers'
import type {
  BaseMenuProps,
  BaseMenuTriggerElement,
  BaseMenuTriggerProps,
  BaseMenuTriggerRenderProps,
} from '@/shared/types/app/components/core/menu/BaseMenuTypes'

export type {
  BaseMenuAlign,
  BaseMenuEntry,
  BaseMenuItem as BaseMenuItemConfig,
  BaseMenuPlacement,
  BaseMenuProps,
  BaseMenuSeparator,
  BaseMenuTriggerProps,
  BaseMenuTriggerRenderProps,
} from '@/shared/types/app/components/core/menu/BaseMenuTypes'

export { BaseMenuItem } from '@/components/core/menu/BaseMenuItem'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible APG menu / menu-button primitive for actions (not option picking).
 * Distinct from {@link BaseDropdown} listbox selection.
 */
export function BaseMenu({
  items,
  children,
  placement = 'bottom',
  align = 'start',
  disabled = false,
  'aria-label': ariaLabel = 'Actions',
  triggerAriaLabel = 'Open menu',
  triggerIcon,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  menuClassName,
}: BaseMenuProps) {
  const menuId = useId()
  const triggerId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const itemRefs = useRef<Map<number, HTMLButtonElement>>(new Map())
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)

  const isControlled = openProp !== undefined
  const isOpen = isControlled ? Boolean(openProp) : uncontrolledOpen

  const focusableIndexes = getBaseMenuFocusableIndexes(items)

  function setTriggerNode(node: HTMLButtonElement | null) {
    triggerRef.current = node
  }

  function mergeTriggerRef(userRef: Ref<HTMLButtonElement> | undefined) {
    return (node: HTMLButtonElement | null) => {
      setTriggerNode(node)

      if (typeof userRef === 'function') {
        userRef(node)
        return
      }

      if (userRef != null) {
        userRef.current = node
      }
    }
  }

  function setOpen(next: boolean) {
    if (disabled && next) {
      return
    }

    if (!isControlled) {
      setUncontrolledOpen(next)
    }

    onOpenChange?.(next)

    if (!next) {
      setFocusedIndex(null)
    }
  }

  function focusTrigger() {
    triggerRef.current?.focus()
  }

  function focusItemAt(index: number | null) {
    if (index == null) {
      return
    }

    setFocusedIndex(index)
    itemRefs.current.get(index)?.focus()
  }

  function closeAndReturnFocus() {
    setOpen(false)
    queueMicrotask(() => {
      focusTrigger()
    })
  }

  function activateItemAt(index: number) {
    const entry = items[index]

    if (!isBaseMenuItem(entry) || entry.disabled) {
      return
    }

    entry.onSelect?.()
    closeAndReturnFocus()
  }

  useLayoutEffect(() => {
    if (!isOpen) {
      return
    }

    const initial = resolveBaseMenuInitialFocusIndex(
      getBaseMenuFocusableIndexes(items),
    )
    focusItemAt(initial)
  }, [isOpen, items])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
        queueMicrotask(() => {
          focusTrigger()
        })
      }
    }

    function handleDocumentKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeAndReturnFocus()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleDocumentKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleDocumentKeyDown)
    }
  }, [isOpen])

  function handleTriggerClick() {
    if (disabled) {
      return
    }

    setOpen(!isOpen)
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) {
      return
    }

    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()

      if (!isOpen) {
        setOpen(true)
      } else if (event.key === 'ArrowDown') {
        focusItemAt(resolveBaseMenuInitialFocusIndex(focusableIndexes))
      }
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()

      if (!isOpen) {
        setOpen(true)
        queueMicrotask(() => {
          focusItemAt(
            resolveBaseMenuNextFocusIndex(focusableIndexes, null, 'last'),
          )
        })
      }
    }

    if (event.key === 'Escape' && isOpen) {
      event.preventDefault()
      closeAndReturnFocus()
    }
  }

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusItemAt(
        resolveBaseMenuNextFocusIndex(focusableIndexes, focusedIndex, 'next'),
      )
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusItemAt(
        resolveBaseMenuNextFocusIndex(
          focusableIndexes,
          focusedIndex,
          'previous',
        ),
      )
      return
    }

    if (event.key === 'Home') {
      event.preventDefault()
      focusItemAt(
        resolveBaseMenuNextFocusIndex(focusableIndexes, focusedIndex, 'first'),
      )
      return
    }

    if (event.key === 'End') {
      event.preventDefault()
      focusItemAt(
        resolveBaseMenuNextFocusIndex(focusableIndexes, focusedIndex, 'last'),
      )
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      if (focusedIndex == null) {
        return
      }

      event.preventDefault()
      activateItemAt(focusedIndex)
      return
    }

    if (event.key === 'Escape') {
      event.preventDefault()
      closeAndReturnFocus()
      return
    }

    if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  const triggerProps: BaseMenuTriggerProps = {
    ref: setTriggerNode,
    id: triggerId,
    type: 'button',
    'aria-haspopup': 'menu',
    'aria-expanded': isOpen,
    'aria-controls': menuId,
    disabled,
    onClick: handleTriggerClick,
    onKeyDown: handleTriggerKeyDown,
  }

  const renderProps: BaseMenuTriggerRenderProps = {
    open: isOpen,
    props: triggerProps,
  }

  function renderTrigger(): ReactNode {
    if (typeof children === 'function') {
      return children(renderProps)
    }

    if (children == null || children === false) {
      return (
        <button
          {...triggerProps}
          className={joinClassNames(
            'base-icon-button',
            'base-icon-button--ghost',
            'base-icon-button--sm',
            'base-menu__trigger',
          )}
          aria-label={triggerAriaLabel}
        >
          {triggerIcon ?? (
            <MoreHorizontal size={18} strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      )
    }

    const childArray = Children.toArray(children)

    if (childArray.length === 1 && isValidElement(childArray[0])) {
      const child = childArray[0] as BaseMenuTriggerElement
      const childRef = (
        child.props as { readonly ref?: Ref<HTMLButtonElement> }
      ).ref

      return cloneElement(child, {
        ...triggerProps,
        ref: mergeTriggerRef(childRef),
        'aria-label': child.props['aria-label'] ?? triggerAriaLabel,
        className: joinClassNames(child.props.className, 'base-menu__trigger'),
        onClick: (event) => {
          child.props.onClick?.(event)
          handleTriggerClick()
        },
        onKeyDown: (event) => {
          child.props.onKeyDown?.(event)

          if (!event.defaultPrevented) {
            handleTriggerKeyDown(event)
          }
        },
      })
    }

    return (
      <button
        {...triggerProps}
        className="base-menu__trigger"
        aria-label={triggerAriaLabel}
      >
        {children}
      </button>
    )
  }

  return (
    <div
      ref={containerRef}
      className={resolveBaseMenuRootClassNames({
        open: isOpen,
        disabled,
        className,
      })}
    >
      {renderTrigger()}

      {isOpen ? (
        <div
          id={menuId}
          className={resolveBaseMenuPanelClassNames({
            placement,
            align,
            className: menuClassName,
          })}
          role="menu"
          aria-label={ariaLabel}
          aria-labelledby={triggerId}
          onKeyDown={handleMenuKeyDown}
        >
          <ul className="base-menu__list" role="presentation">
            {items.map((entry, index) => {
              const key = resolveBaseMenuEntryKey(entry, index)

              if (isBaseMenuSeparator(entry)) {
                return (
                  <li
                    key={key}
                    className="base-menu__separator"
                    role="separator"
                  />
                )
              }

              return (
                <li key={key} role="presentation" className="base-menu__row">
                  <BaseMenuItem
                    item={entry}
                    tabIndex={focusedIndex === index ? 0 : -1}
                    itemRef={(node) => {
                      if (node) {
                        itemRefs.current.set(index, node)
                      } else {
                        itemRefs.current.delete(index)
                      }
                    }}
                    onHighlight={() => setFocusedIndex(index)}
                    onActivate={() => activateItemAt(index)}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

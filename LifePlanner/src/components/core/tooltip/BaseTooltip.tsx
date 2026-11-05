import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactElement,
} from 'react'
import { createPortal } from 'react-dom'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  hasBaseTooltipContent,
  resolveBaseTooltipDescribedBy,
  resolveBaseTooltipPosition,
  resolveBaseTooltipShowDelay,
  type BaseTooltipPosition,
} from '@/shared/utils/components/core/tooltip/baseTooltipHelpers'
import type { BaseTooltipProps } from '@/shared/types/app/components/core/tooltip/BaseTooltipTypes'

export type {
  BaseTooltipPlacement,
  BaseTooltipProps,
} from '@/shared/types/app/components/core/tooltip/BaseTooltipTypes'

type TriggerElement = ReactElement<{
  'aria-describedby'?: string
}>

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Accessible hover/focus tip primitive (LifePlanner.html `.tip`) with
 * ~400 ms hover delay, focus show, Esc dismiss, and body portal.
 */
export function BaseTooltip({
  content,
  children,
  placement = 'top',
  delayMs,
  focusDelayMs,
  disabled = false,
  className,
  tipClassName,
}: BaseTooltipProps) {
  const tipId = useId()
  const triggerRef = useRef<HTMLSpanElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<BaseTooltipPosition | null>(null)
  const [isPositioned, setIsPositioned] = useState(false)

  const canShow = !disabled && hasBaseTooltipContent(content)

  function clearShowTimer() {
    if (showTimerRef.current != null) {
      clearTimeout(showTimerRef.current)
      showTimerRef.current = null
    }
  }

  function hide() {
    clearShowTimer()
    setOpen(false)
    setPosition(null)
    setIsPositioned(false)
  }

  function scheduleShow(intent: 'hover' | 'focus') {
    if (!canShow) {
      return
    }

    clearShowTimer()

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const delay = resolveBaseTooltipShowDelay({
      intent,
      prefersReducedMotion,
      delayMs,
      focusDelayMs,
    })

    if (delay === 0) {
      setOpen(true)
      return
    }

    showTimerRef.current = setTimeout(() => {
      showTimerRef.current = null
      setOpen(true)
    }, delay)
  }

  useEffect(() => {
    return () => {
      clearShowTimer()
    }
  }, [])

  useEffect(() => {
    if (!canShow && open) {
      hide()
    }
  }, [canShow, open])

  useLayoutEffect(() => {
    if (!open) {
      setPosition(null)
      setIsPositioned(false)
      return
    }

    function updatePosition() {
      const trigger = triggerRef.current
      const tip = tipRef.current

      if (!trigger || !tip) {
        return
      }

      const direction =
        getComputedStyle(trigger).direction === 'rtl' ? 'rtl' : 'ltr'

      const next = resolveBaseTooltipPosition({
        triggerRect: trigger.getBoundingClientRect(),
        tipWidth: tip.offsetWidth,
        tipHeight: tip.offsetHeight,
        placement,
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight,
        },
        direction,
      })

      setPosition(next)
      setIsPositioned(true)
    }

    updatePosition()

    function handleScroll() {
      hide()
    }

    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', handleScroll, true)

    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', handleScroll, true)
    }
  }, [open, placement, content])

  useEffect(() => {
    if (!open) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        hide()
      }
    }

    function handlePointerDown() {
      hide()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown, true)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown, true)
    }
  }, [open])

  function handleMouseEnter() {
    scheduleShow('hover')
  }

  function handleMouseLeave() {
    hide()
  }

  function handleFocus() {
    scheduleShow('focus')
  }

  function handleBlur(event: FocusEvent<HTMLSpanElement>) {
    const next = event.relatedTarget

    if (next instanceof Node && triggerRef.current?.contains(next)) {
      return
    }

    hide()
  }

  const trigger: TriggerElement = isValidElement(children)
    ? (children as TriggerElement)
    : (
        <span className="base-tooltip__fallback-trigger">{children}</span>
      )

  const triggerWithDescribedBy = cloneElement(trigger, {
    'aria-describedby': resolveBaseTooltipDescribedBy(
      trigger.props['aria-describedby'],
      tipId,
      open,
    ),
  })

  const tipNode =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            id={tipId}
            ref={tipRef}
            role="tooltip"
            className={joinClassNames(
              'base-tooltip__tip',
              isPositioned && 'base-tooltip__tip--open',
              tipClassName,
            )}
            style={
              position
                ? {
                    top: `${position.top}px`,
                    left: `${position.left}px`,
                  }
                : { top: 0, left: '-9999px' }
            }
          >
            {content}
          </div>,
          document.body,
        )
      : null

  return (
    <span
      ref={triggerRef}
      className={joinClassNames('base-tooltip', className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {triggerWithDescribedBy}
      {tipNode}
    </span>
  )
}

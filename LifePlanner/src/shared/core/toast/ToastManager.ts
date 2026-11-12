import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  X,
} from 'lucide-react'
import { BaseSpinner } from '@/components/core/spinner/BaseSpinner'
import {
  EnumToastRegistry,
  type EnumToastRegistry as EnumToastRegistryValue,
} from '@/shared/enums/app/core/toast/EnumToastRegistry'
import type {
  ToastAction,
  ToastHandle,
  ToastShowOptions,
  ToastUpdatePayload,
} from '@/shared/core/toast/ToastTypes'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Imperative toast notification service aligned with LifePlanner.html
 * §notificacoes (bottom-right stack, typed durations, optional action, loading spinner).
 */

const TOAST_STACK_ID = 'lifeplanner-toast-stack'
const TOAST_DEDUPE_WINDOW_MS = 2000
const TOAST_MAX_VISIBLE = 3
const TOAST_ACTION_MIN_MS = 8000
const TOAST_EXIT_MS = 170

const TOAST_MODIFIER: Record<EnumToastRegistryValue, string> = {
  [EnumToastRegistry.Success]: 'success',
  [EnumToastRegistry.Error]: 'error',
  [EnumToastRegistry.Warning]: 'warning',
  [EnumToastRegistry.Information]: 'info',
  [EnumToastRegistry.Loading]: 'loading',
}

/** Auto-dismiss durations from LifePlanner.html (0 = persistent). */
const TOAST_DURATION_MS: Record<EnumToastRegistryValue, number> = {
  [EnumToastRegistry.Success]: 5000,
  [EnumToastRegistry.Information]: 6000,
  [EnumToastRegistry.Warning]: 8000,
  [EnumToastRegistry.Error]: 0,
  [EnumToastRegistry.Loading]: 0,
}

function renderLucideIcon(
  icon: typeof CircleCheck,
  size = 16,
  strokeWidth = 2,
): string {
  return renderToStaticMarkup(
    createElement(icon, {
      size,
      strokeWidth,
      'aria-hidden': true,
    }),
  )
}

const TOAST_ICON: Partial<Record<EnumToastRegistryValue, string>> = {
  [EnumToastRegistry.Success]: renderLucideIcon(CircleCheck),
  [EnumToastRegistry.Error]: renderLucideIcon(CircleAlert),
  [EnumToastRegistry.Warning]: renderLucideIcon(TriangleAlert),
  [EnumToastRegistry.Information]: renderLucideIcon(Info),
}

const TOAST_SPINNER = renderToStaticMarkup(
  createElement(BaseSpinner, {
    size: 'md',
    decorative: true,
    className: 'toast__spinner',
  }),
)

const TOAST_CLOSE_ICON = renderLucideIcon(X, 16, 2.25)

type ToastRuntimeState = {
  type: EnumToastRegistryValue
  code: string
  message: string
  action?: ToastAction
  duration?: number
}

export class ToastManager {
  private stackElement: HTMLElement | null = null
  private lastToastKey = ''
  private lastToastShownAt = 0

  /**
   * Displays a toast in the bottom-right stack.
   *
   * @param type Visual variant (success, error, warning, information, loading).
   * @param code Code / title shown as the toast heading.
   * @param message Description shown below the title (may be empty).
   * @param options Optional action link and duration override.
   * @returns Handle with {@link ToastHandle.close} and {@link ToastHandle.update}.
   */
  public showToast(
    type: EnumToastRegistryValue,
    code: string,
    message: string,
    options?: ToastShowOptions,
  ): ToastHandle {
    const toastKey = `${type}:${code}:${message}`
    const now = Date.now()

    if (
      toastKey === this.lastToastKey &&
      now - this.lastToastShownAt < TOAST_DEDUPE_WINDOW_MS
    ) {
      return {
        close: () => undefined,
        update: () => undefined,
      }
    }

    this.lastToastKey = toastKey
    this.lastToastShownAt = now

    const stack = this.ensureStack()
    const toast = document.createElement('article')
    let state: ToastRuntimeState = {
      type,
      code,
      message,
      action: options?.action,
      duration: options?.duration,
    }

    let dismissTimer = 0
    let remainingMs = 0
    let startedAt = 0

    const clearDismissTimer = () => {
      if (dismissTimer) {
        window.clearTimeout(dismissTimer)
        dismissTimer = 0
      }
    }

    const close = () => {
      this.dismissToast(toast, clearDismissTimer)
    }

    const armDismiss = () => {
      clearDismissTimer()
      if (remainingMs > 0) {
        startedAt = Date.now()
        dismissTimer = window.setTimeout(close, remainingMs)
        toast.dataset.dismissTimer = String(dismissTimer)
      } else {
        delete toast.dataset.dismissTimer
      }
    }

    const pauseDismiss = () => {
      if (remainingMs <= 0 || !dismissTimer) {
        return
      }
      clearDismissTimer()
      remainingMs = Math.max(0, remainingMs - (Date.now() - startedAt))
      delete toast.dataset.dismissTimer
    }

    const resolveDuration = (): number => {
      if (typeof state.duration === 'number') {
        return state.duration
      }
      const byType = TOAST_DURATION_MS[state.type]
      if (state.action) {
        return Math.max(TOAST_ACTION_MIN_MS, byType)
      }
      return byType
    }

    const render = () => {
      const modifier = TOAST_MODIFIER[state.type]
      const isError = state.type === EnumToastRegistry.Error
      const leading =
        state.type === EnumToastRegistry.Loading
          ? TOAST_SPINNER
          : `<div class="toast__icon">${TOAST_ICON[state.type] ?? ''}</div>`

      const messageHtml = state.message
        ? `<p class="toast__message">${this.escapeHtml(state.message)}</p>`
        : ''

      const actionHtml = state.action
        ? `<div class="toast__actions"><button type="button" class="toast__action" data-toast-action>${this.escapeHtml(state.action.label)}</button></div>`
        : ''

      toast.className = `toast toast--${modifier} is-open`
      toast.setAttribute('role', isError ? 'alert' : 'status')

      toast.innerHTML = `
        ${leading}
        <div class="toast__body">
          <p class="toast__title">${this.escapeHtml(state.code)}</p>
          ${messageHtml}
          ${actionHtml}
        </div>
        <button type="button" class="toast__close" aria-label="Close notification">
          ${TOAST_CLOSE_ICON}
        </button>
      `

      toast.querySelector('.toast__close')?.addEventListener('click', close)

      const actionButton = toast.querySelector('[data-toast-action]')
      const action = state.action
      if (actionButton && action) {
        actionButton.addEventListener('click', () => {
          action.onClick()
          close()
        })
      }

      remainingMs = resolveDuration()
      armDismiss()
    }

    toast.addEventListener('mouseenter', pauseDismiss)
    toast.addEventListener('mouseleave', armDismiss)
    toast.addEventListener('focusin', pauseDismiss)
    toast.addEventListener('focusout', armDismiss)

    render()
    toast.classList.remove('is-open')
    stack.prepend(toast)

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.classList.add('is-open')
      })
    })

    this.trimStack(stack)

    return {
      close,
      update: (next: ToastUpdatePayload) => {
        state = {
          type: next.type ?? state.type,
          code: next.code ?? state.code,
          message: next.message ?? state.message,
          action:
            next.action === null
              ? undefined
              : (next.action ?? state.action),
          duration:
            next.duration !== undefined ? next.duration : state.duration,
        }
        render()
      },
    }
  }

  /**
   * Ensures the fixed toast stack container exists in the document.
   */
  private ensureStack(): HTMLElement {
    if (this.stackElement?.isConnected) {
      return this.stackElement
    }

    const existingStack = document.getElementById(TOAST_STACK_ID)

    if (existingStack) {
      this.stackElement = existingStack
      return existingStack
    }

    const stack = document.createElement('div')
    stack.id = TOAST_STACK_ID
    stack.className = 'toast-stack toasts'
    stack.setAttribute('aria-live', 'polite')
    stack.setAttribute('aria-relevant', 'additions')
    stack.setAttribute('aria-label', 'Notifications')
    document.body.appendChild(stack)
    this.stackElement = stack

    return stack
  }

  /**
   * Keeps at most {@link TOAST_MAX_VISIBLE} non-leaving toasts (oldest removed first).
   */
  private trimStack(stack: HTMLElement): void {
    const visible = Array.from(stack.children).filter(
      (node): node is HTMLElement =>
        node instanceof HTMLElement &&
        !node.classList.contains('is-leaving') &&
        !node.classList.contains('toast--exit'),
    )

    visible.slice(TOAST_MAX_VISIBLE).forEach((extra) => {
      extra.remove()
    })
  }

  /**
   * Animates the toast out and removes it from the stack.
   */
  private dismissToast(
    toast: HTMLElement,
    clearDismissTimer?: () => void,
  ): void {
    if (toast.dataset.dismissing === 'true') {
      return
    }

    toast.dataset.dismissing = 'true'
    clearDismissTimer?.()

    const dismissTimer = toast.dataset.dismissTimer
    if (dismissTimer) {
      window.clearTimeout(Number(dismissTimer))
    }

    toast.classList.remove('is-open', 'toast--visible')
    toast.classList.add('is-leaving', 'toast--exit')

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const remove = () => {
      toast.remove()

      if (this.stackElement?.childElementCount === 0) {
        this.stackElement.remove()
        this.stackElement = null
      }
    }

    if (reducedMotion) {
      remove()
      return
    }

    let settled = false
    const finish = () => {
      if (settled) {
        return
      }
      settled = true
      remove()
    }

    toast.addEventListener('transitionend', finish, { once: true })
    window.setTimeout(finish, TOAST_EXIT_MS)
  }

  /**
   * Escapes user-provided message text before rendering as HTML.
   */
  private escapeHtml(value: string): string {
    return value
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;')
  }
}

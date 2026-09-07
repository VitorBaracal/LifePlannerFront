import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  X,
} from 'lucide-react'
import {
  EnumToastRegistry,
  type EnumToastRegistry as EnumToastRegistryValue,
} from '@/shared/enums/app/core/EnumToastRegistry'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Imperative toast notification service. Renders stacked toasts in the top-right corner with slide-in animation.
 */

const TOAST_STACK_ID = 'lifeplanner-toast-stack'
const TOAST_AUTO_DISMISS_MS = 5000
const TOAST_DEDUPE_WINDOW_MS = 2000

const TOAST_MODIFIER: Record<EnumToastRegistryValue, string> = {
  [EnumToastRegistry.Success]: 'success',
  [EnumToastRegistry.Error]: 'error',
  [EnumToastRegistry.Warning]: 'warning',
  [EnumToastRegistry.Information]: 'information',
}

function renderLucideIcon(
  icon: typeof CircleCheck,
  size = 20,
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

const TOAST_ICON: Record<EnumToastRegistryValue, string> = {
  [EnumToastRegistry.Success]: renderLucideIcon(CircleCheck),
  [EnumToastRegistry.Error]: renderLucideIcon(CircleAlert),
  [EnumToastRegistry.Warning]: renderLucideIcon(TriangleAlert),
  [EnumToastRegistry.Information]: renderLucideIcon(Info),
}

const TOAST_CLOSE_ICON = renderLucideIcon(X, 16, 2.25)

export class ToastManager {
  private stackElement: HTMLElement | null = null
  private lastToastKey = ''
  private lastToastShownAt = 0

  /**
   * Displays a toast notification in the top-right corner.
   *
   * @param type Visual variant (success, error, warning, information).
   * @param code Code shown as the toast title.
   * @param message Description shown below the code.
   */
  public showToast(
    type: EnumToastRegistryValue,
    code: string,
    message: string,
  ): void {
    const toastKey = `${type}:${code}:${message}`
    const now = Date.now()

    if (
      toastKey === this.lastToastKey &&
      now - this.lastToastShownAt < TOAST_DEDUPE_WINDOW_MS
    ) {
      return
    }

    this.lastToastKey = toastKey
    this.lastToastShownAt = now

    const stack = this.ensureStack()
    const toast = this.createToastElement(type, code, message)

    stack.appendChild(toast)

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.classList.add('toast--visible')
      })
    })

    const dismissTimer = window.setTimeout(() => {
      this.dismissToast(toast)
    }, TOAST_AUTO_DISMISS_MS)

    toast.dataset.dismissTimer = String(dismissTimer)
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
    stack.className = 'toast-stack'
    stack.setAttribute('aria-live', 'polite')
    stack.setAttribute('aria-relevant', 'additions')
    document.body.appendChild(stack)
    this.stackElement = stack

    return stack
  }

  /**
   * Builds the toast DOM structure for the given type, code, and message.
   */
  private createToastElement(
    type: EnumToastRegistryValue,
    code: string,
    message: string,
  ): HTMLElement {
    const modifier = TOAST_MODIFIER[type]
    const toast = document.createElement('article')
    toast.className = `toast toast--${modifier}`
    toast.setAttribute('role', 'status')

    toast.innerHTML = `
      <div class="toast__accent" aria-hidden="true"></div>
      <div class="toast__body">
        <div class="toast__icon">${TOAST_ICON[type]}</div>
        <div class="toast__content">
          <p class="toast__title">${this.escapeHtml(code)}</p>
          <p class="toast__message">${this.escapeHtml(message)}</p>
        </div>
      </div>
      <button type="button" class="toast__close" aria-label="Fechar notificação">
        ${TOAST_CLOSE_ICON}
      </button>
    `

    const closeButton = toast.querySelector('.toast__close')

    closeButton?.addEventListener('click', () => {
      this.dismissToast(toast)
    })

    return toast
  }

  /**
   * Animates the toast out and removes it from the stack.
   */
  private dismissToast(toast: HTMLElement): void {
    if (toast.dataset.dismissing === 'true') {
      return
    }

    toast.dataset.dismissing = 'true'

    const dismissTimer = toast.dataset.dismissTimer

    if (dismissTimer) {
      window.clearTimeout(Number(dismissTimer))
    }

    toast.classList.remove('toast--visible')
    toast.classList.add('toast--exit')

    toast.addEventListener(
      'transitionend',
      () => {
        toast.remove()

        if (this.stackElement?.childElementCount === 0) {
          this.stackElement.remove()
          this.stackElement = null
        }
      },
      { once: true },
    )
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

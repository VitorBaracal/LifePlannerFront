import {
  EnumTypeToast,
  type EnumTypeToast as EnumTypeToastValue,
} from '@/shared/enums/app/toast/EnumTypeToast'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Imperative toast notification service. Renders stacked toasts in the top-right corner with slide-in animation.
 */

const TOAST_STACK_ID = 'lifeplanner-toast-stack'
const TOAST_AUTO_DISMISS_MS = 5000

const TOAST_MODIFIER: Record<EnumTypeToastValue, string> = {
  [EnumTypeToast.Success]: 'success',
  [EnumTypeToast.Error]: 'error',
  [EnumTypeToast.Warning]: 'warning',
  [EnumTypeToast.Information]: 'information',
}

const TOAST_ICON: Record<EnumTypeToastValue, string> = {
  [EnumTypeToast.Success]: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5 10.5 15 16 9.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
  [EnumTypeToast.Error]: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" stroke-linecap="round" />
      <circle cx="12" cy="16" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  `,
  [EnumTypeToast.Warning]: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M12 3.5 21.5 20H2.5L12 3.5Z" stroke-linejoin="round" />
      <path d="M12 9.5v5" stroke-linecap="round" />
      <circle cx="12" cy="17" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  `,
  [EnumTypeToast.Information]: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 10v6" stroke-linecap="round" />
      <circle cx="12" cy="7.25" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  `,
}

export class ToastManager {
  private stackElement: HTMLElement | null = null

  /**
   * Displays a toast notification in the top-right corner.
   *
   * @param type Visual variant (success, error, warning, information).
   * @param code Code shown as the toast title.
   * @param message Description shown below the code.
   */
  public showToast(
    type: EnumTypeToastValue,
    code: string,
    message: string,
  ): void {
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
    type: EnumTypeToastValue,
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" stroke-linecap="round" />
        </svg>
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

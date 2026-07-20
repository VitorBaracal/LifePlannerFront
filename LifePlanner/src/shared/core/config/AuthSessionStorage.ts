import { AUTH_STORAGE_KEY } from '@/shared/core/config/AuthStorageKey'
import type { AuthSession } from '@/shared/types/app/modules/usr/AuthSession'
import { EnumFrontException, formatFrontException } from '@/shared/enums/app/exceptions/EnumFrontException'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Persists and restores {@link AuthSession} from localStorage with expiration validation.
 */

/**
 * Saves the authenticated session to localStorage.
 */
export function saveSession(session: AuthSession): void {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session))
}

/**
 * Loads the authenticated session from localStorage. Returns null when missing, invalid, or expired.
 */
export function loadSession(): AuthSession | null {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY)

  if (!raw) {
    return null
  }

  try {
    const session = JSON.parse(raw) as AuthSession

    if (!isValidSessionShape(session)) {
      clearSession()
      return null
    }

    if (isSessionExpired(session.expiresAt)) {
      clearSession()
      return null
    }

    return session
  } catch {
    clearSession()
    return null
  }
}

/**
 * Removes the authenticated session from localStorage.
 */
export function clearSession(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

/**
 * Returns true when {@code expiresAt} is in the past.
 */
export function isSessionExpired(expiresAt: string): boolean {
  const expiration = new Date(expiresAt)

  if (Number.isNaN(expiration.getTime())) {
    return true
  }

  return expiration <= new Date()
}

/**
 * Validates the minimal shape required for an {@link AuthSession}.
 */
function isValidSessionShape(value: unknown): value is AuthSession {
  if (!value || typeof value !== 'object') {
    return false
  }

  const session = value as AuthSession

  return (
    typeof session.token === 'string' &&
    session.token.length > 0 &&
    typeof session.expiresAt === 'string' &&
    typeof session.user === 'object' &&
    session.user !== null &&
    typeof session.user.id === 'number' &&
    typeof session.user.name === 'string' &&
    typeof session.user.email === 'string' &&
    typeof session.user.username === 'string'
  )
}

/**
 * Throws when the session is expired. Used before authenticated API calls when needed.
 */
export function assertSessionNotExpired(session: AuthSession): void {
  if (isSessionExpired(session.expiresAt)) {
    throw new Error(formatFrontException(EnumFrontException.FNT00005))
  }
}

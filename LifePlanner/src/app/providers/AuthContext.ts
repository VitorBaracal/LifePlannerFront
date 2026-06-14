import { createContext } from 'react'
import type { AuthSession } from '@/shared/mappers/entities/modules/usr/AuthSession'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: React context contract for the authenticated session and auth actions.
 */
export type AuthContextValue = {
  readonly session: AuthSession | null
  readonly isAuthenticated: boolean
  readonly isLoading: boolean
  readonly login: (email: string, password: string) => Promise<void>
  readonly logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

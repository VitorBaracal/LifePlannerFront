import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AuthContext } from '@/app/providers/AuthContext'
import { apiManager } from '@/shared/api/core/manager/ApiManagerInstance'
import { ApiRequestError } from '@/shared/api/core/manager/ApiRequestError'
import { authDispatcher } from '@/shared/api/modules/sys/dispatcher/AuthDispatcher'
import {
  clearSession,
  loadSession,
  saveSession,
} from '@/shared/core/config/AuthSessionStorage'
import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/app/exceptions/EnumFrontException'
import {
  EnumFrontSuccess,
  formatFrontSuccess,
} from '@/shared/enums/app/exceptions/EnumFrontSuccess'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import { mapPostAuthToSession } from '@/shared/types/app/modules/usr/MapPostAuthToSession'
import type { AuthSession } from '@/shared/types/app/modules/usr/AuthSession'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Provides authenticated session state, hydrates from localStorage on boot, and wires JWT into ApiManager.
 */
type AuthProviderProps = {
  readonly children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  /**
   * Attributes
   */

  const [session, setSession] = useState<AuthSession | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  /**
   * Methods
   */

  const applySession = useCallback((nextSession: AuthSession | null) => {
    if (nextSession) {
      apiManager.setToken(nextSession.token)
      saveSession(nextSession)
      setSession(nextSession)
      return
    }

    apiManager.clearToken()
    clearSession()
    setSession(null)
  }, [])

  const logout = useCallback(() => {
    applySession(null)
  }, [applySession])

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const response = await authDispatcher.login({ email, password })
        applySession(mapPostAuthToSession(response))
        toastManager.showToast(
          EnumToastRegistry.Success,
          EnumFrontSuccess.SUC00001.code,
          formatFrontSuccess(EnumFrontSuccess.SUC00001),
        )
      } catch (error) {
        if (error instanceof ApiRequestError) {
          throw new Error(error.message)
        }

        throw new Error(
          formatFrontException(EnumFrontException.FNT00006),
        )
      }
    },
    [applySession],
  )

  useEffect(() => {
    const storedSession = loadSession()
    applySession(storedSession)
    setIsLoading(false)
  }, [applySession])

  const value = useMemo(
    () => ({
      session,
      isAuthenticated: session !== null,
      isLoading,
      login,
      logout,
    }),
    [session, isLoading, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

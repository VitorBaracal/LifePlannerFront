import { useContext } from 'react'
import { AuthContext } from '@/app/providers/AuthContext'
import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/app/exceptions/EnumFrontException'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Hook that exposes the authenticated session and auth actions from {@link AuthContext}.
 */
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(formatFrontException(EnumFrontException.FNT00000))
  }

  return context
}

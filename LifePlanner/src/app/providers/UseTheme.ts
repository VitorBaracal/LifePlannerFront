import { useContext } from 'react'
import { ThemeContext } from '@/app/providers/ThemeContext'
import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/app/exceptions/EnumFrontException'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Hook that exposes theme preference and actions from {@link ThemeContext}.
 */
export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error(formatFrontException(EnumFrontException.FNT00000))
  }

  return context
}

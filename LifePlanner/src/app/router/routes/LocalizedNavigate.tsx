import { Navigate } from 'react-router-dom'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'

/**
 * Created at: 12/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Redirects to a page path while keeping the `lang` query.
 */

export type LocalizedNavigateProps = {
  readonly to: string
}

export function LocalizedNavigate({ to }: LocalizedNavigateProps) {
  const localize = useLocalizedPath()

  return <Navigate to={localize(to)} replace />
}

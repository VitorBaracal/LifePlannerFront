import type { ResponsePostAuthUserType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/types/ResponsePostAuthUserType'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Usr
 * Description: Frontend session model persisted after a successful POST Auth. Holds JWT credentials and user summary for UI.
 */
export type AuthSession = {
  readonly token: string
  readonly expiresAt: string
  readonly user: ResponsePostAuthUserType
}

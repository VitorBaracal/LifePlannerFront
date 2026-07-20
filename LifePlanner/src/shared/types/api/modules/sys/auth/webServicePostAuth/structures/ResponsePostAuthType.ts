import type { ResponsePostAuthAuthenticationType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/types/ResponsePostAuthAuthenticationType'
import type { ResponsePostAuthUserType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/types/ResponsePostAuthUserType'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Sys
 * Description: HTTP response DTO for POST Auth (Sys). Carries JWT authentication and user summary.
 */
export type ResponsePostAuthType = {
  readonly authentication: ResponsePostAuthAuthenticationType
  readonly user: ResponsePostAuthUserType
}

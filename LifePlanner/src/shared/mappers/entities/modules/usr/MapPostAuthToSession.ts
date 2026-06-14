import type { AuthSession } from '@/shared/mappers/entities/modules/usr/AuthSession'
import type { ResponsePostAuthType } from '@/shared/mappers/types/modules/sys/auth/webServicePostAuth/structures/ResponsePostAuthType'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Usr
 * Description: Maps POST Auth API response into a frontend {@link AuthSession}.
 */
export function mapPostAuthToSession(
  response: ResponsePostAuthType,
): AuthSession {
  return {
    token: response.authentication.token,
    expiresAt: response.authentication.expiresAt,
    user: {
      id: response.user.id,
      name: response.user.name,
      email: response.user.email,
      username: response.user.username,
    },
  }
}

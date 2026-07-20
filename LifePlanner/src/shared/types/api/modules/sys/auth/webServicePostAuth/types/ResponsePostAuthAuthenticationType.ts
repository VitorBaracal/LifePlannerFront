/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Sys
 * Description: JWT authentication payload returned by POST Auth. Mirror of backend ResponsePostAuthAuthenticationItem.
 */
export type ResponsePostAuthAuthenticationType = {
  readonly token: string
  readonly expiresAt: string
}

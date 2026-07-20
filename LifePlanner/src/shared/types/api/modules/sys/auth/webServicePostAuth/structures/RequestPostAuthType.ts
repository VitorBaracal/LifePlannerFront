/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Sys
 * Description: HTTP request DTO for POST Auth (Sys). Requires email and password.
 */
export type RequestPostAuthType = {
  readonly email: string
  readonly password: string
}

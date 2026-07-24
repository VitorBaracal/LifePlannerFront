/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Sys
 * Description: Authenticated user summary returned by POST Auth. Mirror of backend ResponsePostAuthUserItem.
 */
export type ResponsePostAuthUserType = {
  readonly id: number
  readonly name: string
  readonly email: string
  readonly username: string
}

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Enum responsible for storing supported HTTP methods used by ApiManager.
 */
export const EnumTypeMethod = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
} as const

export type EnumTypeMethod = (typeof EnumTypeMethod)[keyof typeof EnumTypeMethod]

/**
 * Created at: 30/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Activity row and field diff returned by GET getTaskActivityLog.
 */

export type ResponseGetTaskActivityLogChangeType = {
  readonly field: string
  readonly oldValue: string | null
  readonly newValue: string | null
}

export type ResponseGetTaskActivityLogUserType = {
  readonly id: number
  readonly name: string
}

export type ResponseGetTaskActivityLogRowType = {
  readonly id: number
  readonly task: number
  readonly user: ResponseGetTaskActivityLogUserType | number
  readonly action: string
  readonly entity: string
  readonly objectId: number | null
  readonly changes: readonly ResponseGetTaskActivityLogChangeType[]
  readonly context: Readonly<Record<string, unknown>> | null
  readonly createdAt: string
}

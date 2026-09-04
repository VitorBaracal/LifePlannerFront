/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Shared web service list filter field definition returned with structure=true.
 */

export const WebServiceFilterFieldDataType = {
  LONG: 'LONG',
  STRING: 'STRING',
  ENUM: 'ENUM',
  TIMESTAMP: 'TIMESTAMP',
  INTEGER: 'INTEGER',
} as const

export type WebServiceFilterFieldDataTypeValue =
  (typeof WebServiceFilterFieldDataType)[keyof typeof WebServiceFilterFieldDataType]

export type WebServiceFilterFieldDefinitionType = {
  readonly name: string
  readonly type: WebServiceFilterFieldDataTypeValue
  readonly required: boolean
  readonly length: number
  readonly multiValue?: boolean
  readonly alternatives?: readonly string[]
  readonly description?: string
}

export type WebServiceFilterStructureDataType = {
  readonly entityFilters: readonly WebServiceFilterFieldDefinitionType[]
  readonly dateFilters: readonly WebServiceFilterFieldDefinitionType[]
}

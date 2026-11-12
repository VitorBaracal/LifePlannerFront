import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { WebServiceFilterFieldDataType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { WebServiceFilterFieldDefinitionType } from '@/shared/types/api/core/structures/WebServiceFilterFieldDefinitionType'
import type { BaseTableFilterValues } from '@/shared/types/app/components/structures/table/layout/panels/filters/BaseTableFiltersPanelTypes'
import { BaseDateTimeField } from '@/components/core/inputs/BaseDateTimeField'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'
import {
  formatBaseTableFilterFieldLabel,
  parseMultiValueFilterInput,
} from '@/shared/utils/components/structures/table/layout/panels/filters/baseTableFilterValueHelpers'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Renders a single dynamic filter field for the data table filters drawer.
 */

type BaseTableFilterFieldProps = {
  readonly definition: WebServiceFilterFieldDefinitionType
  readonly values: readonly string[]
  readonly onChange: (nextValues: readonly string[]) => void
}

function EnumFilterField({
  definition,
  values,
  onChange,
}: BaseTableFilterFieldProps) {
  const alternatives = definition.alternatives ?? []
  const dictionary = useAppDictionary()

  if (definition.multiValue) {
    return (
      <fieldset className="base-table-filter-field__enum-set">
        <legend className="base-table-filter-field__legend">
          {formatBaseTableFilterFieldLabel(definition.name)}
        </legend>
        {alternatives.map((alternative) => {
          const checked = values.includes(alternative)

          return (
            <label key={alternative} className="base-table-filter-field__checkbox">
              <input
                type="checkbox"
                checked={checked}
                onChange={(event) => {
                  if (event.target.checked) {
                    onChange([...values, alternative])
                    return
                  }

                  onChange(values.filter((value) => value !== alternative))
                }}
              />
              <span>{alternative.replace(/_/g, ' ')}</span>
            </label>
          )
        })}
      </fieldset>
    )
  }

  return (
    <label className="base-table-filter-field">
      <span className="base-table-filter-field__label">
        {formatBaseTableFilterFieldLabel(definition.name)}
      </span>
      <select
        className="base-table-filter-field__select"
        value={values[0] ?? ''}
        onChange={(event) => {
          const nextValue = event.target.value

          onChange(nextValue ? [nextValue] : [])
        }}
      >
        <option value="">{dictionary(EnumAppDictionary.structures.TABLE_ANY)}</option>
        {alternatives.map((alternative) => (
          <option key={alternative} value={alternative}>
            {alternative.replace(/_/g, ' ')}
          </option>
        ))}
      </select>
    </label>
  )
}

function ScalarFilterField({
  definition,
  values,
  onChange,
}: BaseTableFilterFieldProps) {
  const isNumeric =
    definition.type === WebServiceFilterFieldDataType.LONG ||
    definition.type === WebServiceFilterFieldDataType.INTEGER
  if (definition.type === WebServiceFilterFieldDataType.TIMESTAMP) {
    return (
      <BaseDateTimeField
        className="base-table-filter-field__input"
        label={formatBaseTableFilterFieldLabel(definition.name)}
        value={values[0] ?? ''}
        placeholder={definition.description}
        onChange={(isoValue) => onChange(isoValue ? [isoValue] : [])}
      />
    )
  }

  return (
    <BaseTextField
      className="base-table-filter-field__input"
      label={formatBaseTableFilterFieldLabel(definition.name)}
      type={isNumeric ? 'number' : 'text'}
      value={values.join(', ')}
      placeholder={
        definition.multiValue
          ? 'Comma-separated values'
          : definition.description
      }
      onChange={(event) => {
        const nextInput = event.target.value

        if (definition.multiValue) {
          onChange(parseMultiValueFilterInput(nextInput))
          return
        }

        onChange(nextInput.trim() ? [nextInput.trim()] : [])
      }}
    />
  )
}

/**
 * Dynamic filter control mapped from a web service field definition.
 */
export function BaseTableFilterField(props: BaseTableFilterFieldProps) {
  if (props.definition.type === WebServiceFilterFieldDataType.ENUM) {
    return <EnumFilterField {...props} />
  }

  return <ScalarFilterField {...props} />
}

type BaseTableFilterFieldListProps = {
  readonly definitions: readonly WebServiceFilterFieldDefinitionType[]
  readonly values: BaseTableFilterValues
  readonly onValuesChange: (values: BaseTableFilterValues) => void
}

/**
 * Renders a list of dynamic filter fields.
 */
export function BaseTableFilterFieldList({
  definitions,
  values,
  onValuesChange,
}: BaseTableFilterFieldListProps) {
  function handleFieldChange(fieldName: string, nextValues: readonly string[]) {
    onValuesChange({
      ...values,
      [fieldName]: nextValues,
    })
  }

  return (
    <div className="base-table-filter-field-list">
      {definitions.map((definition) => (
        <div key={definition.name} className="base-table-filter-field-list__item">
          <BaseTableFilterField
            definition={definition}
            values={values[definition.name] ?? []}
            onChange={(nextValues) => handleFieldChange(definition.name, nextValues)}
          />
          {definition.description ? (
            <p className="base-table-filter-field-list__hint">{definition.description}</p>
          ) : null}
        </div>
      ))}
    </div>
  )
}

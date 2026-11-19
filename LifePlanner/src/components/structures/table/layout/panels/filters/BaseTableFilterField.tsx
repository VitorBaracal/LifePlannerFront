import { useId } from 'react'
import { Info } from 'lucide-react'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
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

function FilterFieldDescription({ description }: { readonly description?: string }) {
  const text = description?.trim()

  if (!text) {
    return null
  }

  return (
    <BaseTooltip content={text} placement="bottom">
      <button
        type="button"
        className="base-table-filter-field__description"
        aria-label={text}
      >
        <Info size={14} strokeWidth={2} aria-hidden="true" />
      </button>
    </BaseTooltip>
  )
}

function FilterFieldHeading({
  label,
  description,
  labelId,
}: {
  readonly label: string
  readonly description?: string
  readonly labelId?: string
}) {
  return (
    <div className="base-table-filter-field__heading">
      <span id={labelId} className="base-table-filter-field__label">
        {label}
      </span>
      <FilterFieldDescription description={description} />
    </div>
  )
}

function EnumFilterField({
  definition,
  values,
  onChange,
}: BaseTableFilterFieldProps) {
  const alternatives = definition.alternatives ?? []
  const dictionary = useAppDictionary()
  const labelId = useId()
  const label = formatBaseTableFilterFieldLabel(definition.name)

  if (definition.multiValue) {
    return (
      <fieldset className="base-table-filter-field__enum-set">
        <legend className="base-table-filter-field__legend">
          <span>{label}</span>
          <FilterFieldDescription description={definition.description} />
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
    <div className="base-table-filter-field">
      <FilterFieldHeading
        label={label}
        description={definition.description}
        labelId={labelId}
      />
      <select
        className="base-table-filter-field__select"
        aria-labelledby={labelId}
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
    </div>
  )
}

function ScalarFilterField({
  definition,
  values,
  onChange,
}: BaseTableFilterFieldProps) {
  const dictionary = useAppDictionary()
  const label = formatBaseTableFilterFieldLabel(definition.name)
  const isNumeric =
    definition.type === WebServiceFilterFieldDataType.LONG ||
    definition.type === WebServiceFilterFieldDataType.INTEGER
  if (definition.type === WebServiceFilterFieldDataType.TIMESTAMP) {
    return (
      <div className="base-table-filter-field">
        <FilterFieldHeading label={label} description={definition.description} />
        <BaseDateTimeField
          className="base-table-filter-field__input"
          ariaLabel={label}
          value={values[0] ?? ''}
          placeholder={dictionary(EnumAppDictionary.structures.TABLE_DATE_PLACEHOLDER)}
          onChange={(isoValue) => onChange(isoValue ? [isoValue] : [])}
        />
      </div>
    )
  }

  return (
    <div className="base-table-filter-field">
      <FilterFieldHeading label={label} description={definition.description} />
      <BaseTextField
        className="base-table-filter-field__input"
        ariaLabel={label}
        type={isNumeric ? 'number' : 'text'}
        value={values.join(', ')}
        placeholder={
          definition.multiValue
            ? dictionary(EnumAppDictionary.structures.TABLE_FILTER_VALUES)
            : undefined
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
    </div>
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
        </div>
      ))}
    </div>
  )
}

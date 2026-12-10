import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Check, ChevronDown, Search } from 'lucide-react'
import { BaseScroll } from '@/components/core/scroll/BaseScroll'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  filterBaseDropdownOptions,
  getBaseDropdownSelectedIds,
  resolveBaseDropdownMultipleSelection,
  resolveBaseDropdownSizeClass,
  resolveBaseDropdownTriggerIcon,
  resolveBaseDropdownTriggerLabel,
} from '@/shared/utils/components/core/dropdowns/baseDropdownHelpers'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Reusable dropdown with field-styled trigger, single or multiple selection, and optional search.
 */

export type BaseDropdownSelectionMode = 'single' | 'multiple'

export type BaseDropdownTriggerMode = 'select' | 'fixed'

export type BaseDropdownOptionPresentation = 'button' | 'checkbox'

export type BaseDropdownSize = 'sm' | 'md' | 'lg'

export type BaseDropdownTrigger = {
  readonly label?: string
  readonly icon?: ReactNode
}

export type BaseDropdownOption<TId extends string = string> = {
  readonly id: TId
  readonly label: string
  readonly icon?: ReactNode
}

type BaseDropdownCommonProps<TId extends string> = {
  readonly size?: BaseDropdownSize
  readonly triggerVariant?: 'default' | 'icon'
  readonly optionPresentation?: BaseDropdownOptionPresentation
  readonly menuAlign?: 'start' | 'center' | 'end'
  readonly menuPlacement?: 'bottom' | 'top'
  readonly matchTriggerWidth?: boolean
  readonly showOptionIcons?: boolean
  readonly 'aria-label'?: string
  readonly options: readonly BaseDropdownOption<TId>[]
  readonly triggerMode?: BaseDropdownTriggerMode
  readonly disabled?: boolean
  readonly invalid?: boolean
  readonly searchable?: boolean
  readonly minSelection?: number
  readonly showTriggerIcon?: boolean
  readonly placeholder?: string
  readonly trigger?: BaseDropdownTrigger
  readonly triggerContent?: ReactNode
  readonly searchPlaceholder?: string
  readonly className?: string
}

type BaseDropdownSingleProps<TId extends string> = BaseDropdownCommonProps<TId> & {
  readonly selectionMode?: 'single'
  readonly value: TId | null
  readonly onChange: (value: TId) => void
}

type BaseDropdownMultipleProps<TId extends string> = BaseDropdownCommonProps<TId> & {
  readonly selectionMode: 'multiple'
  readonly value: readonly TId[]
  readonly onChange: (value: readonly TId[]) => void
}

export type BaseDropdownProps<TId extends string = string> =
  | BaseDropdownSingleProps<TId>
  | BaseDropdownMultipleProps<TId>

export function BaseDropdown<TId extends string>(props: BaseDropdownProps<TId>) {
  const {
    size = 'md',
    triggerVariant = 'default',
    optionPresentation = 'button',
    menuAlign = 'center',
    menuPlacement = 'bottom',
    matchTriggerWidth = false,
    showOptionIcons = true,
    'aria-label': ariaLabel,
    options,
    triggerMode = 'select',
    disabled = false,
    invalid = false,
    searchable = false,
    minSelection = 1,
    showTriggerIcon = true,
    placeholder,
    triggerContent,
    searchPlaceholder,
    className,
  } = props

  const dictionary = useAppDictionary()
  const resolvedPlaceholder = placeholder ?? dictionary(EnumAppDictionary.core.SELECT)
  const resolvedSearchPlaceholder = searchPlaceholder ?? dictionary(EnumAppDictionary.core.SEARCH)
  const listId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const selectedIds = useMemo(
    () => getBaseDropdownSelectedIds(props.selectionMode, props.value),
    [props.selectionMode, props.value],
  )

  const selectedOptions = useMemo(
    () => options.filter((option) => selectedIds.has(option.id)),
    [options, selectedIds],
  )

  const filteredOptions = useMemo(
    () => filterBaseDropdownOptions(options, searchQuery),
    [options, searchQuery],
  )

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
        setSearchQuery('')
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        setSearchQuery('')
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  function handleToggle() {
    if (disabled) {
      return
    }

    setIsOpen((open) => {
      const next = !open

      if (!next) {
        setSearchQuery('')
      }

      return next
    })
  }

  function handleSelect(optionId: TId) {
    if (props.selectionMode === 'multiple') {
      const next = resolveBaseDropdownMultipleSelection(
        props.value,
        optionId,
        minSelection,
      )

      if (next == null) {
        return
      }

      props.onChange(next)
      return
    }

    props.onChange(optionId)
    setIsOpen(false)
    setSearchQuery('')
  }

  const triggerIcon = resolveBaseDropdownTriggerIcon(
    selectedOptions,
    props.trigger,
    showTriggerIcon,
  )
  const triggerLabel = resolveBaseDropdownTriggerLabel(
    triggerMode,
    props.selectionMode,
    selectedOptions,
    resolvedPlaceholder,
    props.trigger,
  )
  const isIconTrigger = triggerVariant === 'icon'
  const isCheckboxMenu = optionPresentation === 'checkbox'
  const isPlaceholderLabel =
    triggerMode !== 'fixed' &&
    props.selectionMode !== 'multiple' &&
    selectedOptions.length === 0
  const hasVisibleTriggerLabel =
    triggerMode === 'fixed' ? Boolean(props.trigger?.label) : true

  return (
    <div
      className={joinClassNames(
        'base-dropdown',
        resolveBaseDropdownSizeClass(size),
        isOpen && 'base-dropdown--open',
        isIconTrigger && 'base-dropdown--icon-trigger',
        isCheckboxMenu && 'base-dropdown--checkbox-menu',
        matchTriggerWidth && 'base-dropdown--match-trigger-width',
        invalid && 'base-dropdown--invalid',
        disabled && 'base-dropdown--disabled',
        className,
      )}
      ref={containerRef}
    >
      <button
        type="button"
        className={joinClassNames(
          'base-dropdown__trigger',
          isIconTrigger && 'base-dropdown__trigger--icon',
        )}
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listId}
        aria-invalid={invalid ? true : undefined}
        aria-label={
          isIconTrigger || !hasVisibleTriggerLabel ? ariaLabel : undefined
        }
      >
        {isIconTrigger ? (
          triggerContent ?? props.trigger?.icon
        ) : (
          <>
            {triggerIcon ? (
              <span className="base-dropdown__trigger-icon">{triggerIcon}</span>
            ) : null}
            {hasVisibleTriggerLabel ? (
              <span
                className={joinClassNames(
                  'base-dropdown__trigger-label',
                  isPlaceholderLabel && 'base-dropdown__trigger-label--placeholder',
                )}
              >
                {triggerLabel}
              </span>
            ) : null}
            <ChevronDown
              className={joinClassNames(
                'base-dropdown__trigger-chevron',
                isOpen && 'base-dropdown__trigger-chevron--open',
              )}
              size={16}
              strokeWidth={2}
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {isOpen ? (
        <div
          className={joinClassNames(
            'base-dropdown__menu',
            `base-dropdown__menu--align-${menuAlign}`,
            `base-dropdown__menu--placement-${menuPlacement}`,
          )}
          role="presentation"
        >
          {searchable ? (
            <div className="base-dropdown__search">
              <Search
                className="base-dropdown__search-icon"
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
              <BaseTextField
                variant="plain"
                ariaLabel={resolvedSearchPlaceholder}
                placeholder={resolvedSearchPlaceholder}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="base-dropdown__search-field"
              />
            </div>
          ) : null}

          <BaseScroll className="base-dropdown__list">
            <ul
              id={listId}
              className="base-dropdown__options"
              role="listbox"
              aria-label={ariaLabel}
              aria-multiselectable={props.selectionMode === 'multiple'}
            >
              {filteredOptions.length === 0 ? (
                <li className="base-dropdown__empty">{dictionary(EnumAppDictionary.core.NO_RESULTS)}</li>
              ) : (
                filteredOptions.map((option) => {
                  const isOptionSelected = selectedIds.has(option.id)
                  const showIcon = showOptionIcons && option.icon

                  if (isCheckboxMenu) {
                    return (
                      <li key={option.id} role="presentation">
                        <label
                          className={joinClassNames(
                            'base-dropdown__option',
                            'base-dropdown__option--checkbox',
                          )}
                        >
                          <input
                            type="checkbox"
                            className="base-dropdown__checkbox"
                            checked={isOptionSelected}
                            onChange={() => handleSelect(option.id)}
                          />
                          <span className="base-dropdown__option-label">
                            {option.label}
                          </span>
                        </label>
                      </li>
                    )
                  }

                  return (
                    <li key={option.id} role="presentation">
                      <button
                        type="button"
                        role="option"
                        aria-selected={isOptionSelected}
                        data-selected={isOptionSelected ? 'true' : 'false'}
                        className={joinClassNames(
                          'base-dropdown__option',
                          isOptionSelected && 'base-dropdown__option--selected',
                        )}
                        onClick={() => handleSelect(option.id)}
                      >
                        {showIcon ? (
                          <span className="base-dropdown__option-icon">
                            {option.icon}
                          </span>
                        ) : null}
                        <span className="base-dropdown__option-label">
                          {option.label}
                        </span>
                        {isOptionSelected ? (
                          <Check
                            className="base-dropdown__option-check"
                            size={16}
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                        ) : null}
                      </button>
                    </li>
                  )
                })
              )}
            </ul>
          </BaseScroll>
        </div>
      ) : null}
    </div>
  )
}

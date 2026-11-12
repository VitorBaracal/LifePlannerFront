---
name: lifeplanner-base-dropdown
description: >-
  Usage agent for BaseDropdown. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseDropdown

## Place

Core primitive. `LifePlanner/src/components/core/dropdowns/BaseDropdown.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use when an option needs an icon or a description, or when the list is long enough to search. Single selection is the default. Multiple selection requires selectionMode="multiple".

Do not use it for up to about ten plain options. That is BaseSelect.

## Variants and states

Reusable dropdown with field-styled trigger, single or multiple selection, and optional search.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseDropdownSize` | `'md'` | Control height for the default trigger; ignored by icon triggers. |
| `triggerVariant` | `'default' / 'icon'` | `'default'` | Passed through to the control. |
| `optionPresentation` | `BaseDropdownOptionPresentation` | `'button'` | Passed through to the control. |
| `menuAlign` | `'start' / 'center' / 'end'` | `'center'` | Passed through to the control. |
| `menuPlacement` | `'bottom' / 'top'` | `'bottom'` | Passed through to the control. |
| `matchTriggerWidth` | `boolean` | `false` | Passed through to the control. |
| `showOptionIcons` | `boolean` | `true` | Passed through to the control. |
| `aria-label` | `string` | none | Passed through to the control. |
| `options` | `readonly BaseDropdownOption<TId>[]` | required | Passed through to the control. |
| `triggerMode` | `BaseDropdownTriggerMode` | `'select'` | Passed through to the control. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `invalid` | `boolean` | `false` | Marks the default trigger as invalid (error border / `aria-invalid`). Ignored visually for `triggerVariant="icon"`. |
| `searchable` | `boolean` | `false` | Passed through to the control. |
| `minSelection` | `number` | `1` | Passed through to the control. |
| `showTriggerIcon` | `boolean` | `true` | @deprecated Prefer BaseDropdownTrigger.icon on the trigger prop. |
| `placeholder` | `string` | `'Select'` | Example text. It is not the label. |
| `trigger` | `BaseDropdownTrigger` | none | Passed through to the control. |
| `triggerContent` | `ReactNode` | none | @deprecated Prefer BaseDropdownTrigger.icon with triggerVariant="icon". |
| `searchPlaceholder` | `string` | `'Search'` | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |
| `selectionMode` | `'single' or 'multiple'` | none (`single`) | Chooses the single or multiple union. |
| `value` | `TId or null, or a readonly list when multiple` | required | Controlled selection. |
| `onChange` | `(value) => void` | required | Called with the next selection. |

## Peer

Copy `LifePlanner/src/components/core/dropdowns/BaseDropdown.tsx`.

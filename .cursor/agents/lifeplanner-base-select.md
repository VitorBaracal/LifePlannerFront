---
name: lifeplanner-base-select
description: >-
  Usage agent for BaseSelect. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseSelect

## Place

Core primitive. `LifePlanner/src/components/core/inputs/BaseSelect.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use for up to about ten simple options. The native select is the accessible default.

Do not use it when an option needs an icon or a description. That is BaseDropdown.

## Variants and states

Native select for short option lists (≤~10), with field chrome matching BaseTextField.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseSelectSize` | `'md'` | Control height aligned with BaseTextField (~32 / 36 / 40px). |
| `name` | `string` | none | Form field name. |
| `ariaLabel` | `string` | none | Passed through to the control. |
| `options` | `readonly BaseSelectOption[]` | required | Passed through to the control. |
| `value` | `string` | none | Controlled selected value. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `readOnly` | `boolean` | `false` | Native `<select>` has no true readonly; when set, the control is non-interactive (same as disabled) and receives the readonly visual treatment. |
| `required` | `boolean` | `false` | Marks the field required. |
| `label` | `string` | none | Visible label. |
| `hint` | `string` | none | Supporting text below the field; replaced by `error` when present. |
| `error` | `string` | none | Validation message. Replaces hint. |
| `placeholder` | `string` | none | Optional empty first option label when no value is selected. Renders a disabled `value=""` option (hidden from the open list when supported). |
| `onChange` | `(value: string) => void` | none | Called when the value changes. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/inputs/BaseSelect.tsx`.

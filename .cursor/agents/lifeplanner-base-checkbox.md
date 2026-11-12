---
name: lifeplanner-base-checkbox
description: >-
  Usage agent for BaseCheckbox. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseCheckbox

## Place

Core primitive. `LifePlanner/src/components/core/checkbox/BaseCheckbox.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use for an independent choice, including row selection. Indeterminate is the mixed "select all" state.

Do not use it for an immediate on/off preference. That is BaseSwitch.

## Variants and states

Accessible checkbox with label, optional description, indeterminate, and row/bare layouts.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `row` | `boolean` | `false` | Renders a full-width padded row with label — for settings lists and drawers. |
| `bare` | `boolean` | none | Compact hit target without visible text (table / card selection). When omitted, bare is inferred when there is no `label` or `description`. |
| `id` | `string` | none | DOM id. |
| `aria-label` | `string` | none | Passed through to the control. |
| `checked` | `boolean` | required | Passed through to the control. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `indeterminate` | `boolean` | `false` | Visual and ARIA mixed state (e.g. “select all” when some rows are selected). |
| `label` | `ReactNode` | none | Visible label. |
| `description` | `ReactNode` | none | Optional supporting copy under the label (HTML `.check__txt small`). |
| `onCheckedChange` | `(checked: boolean) => void` | required | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/checkbox/BaseCheckbox.tsx`.

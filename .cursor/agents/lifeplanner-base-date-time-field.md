---
name: lifeplanner-base-date-time-field
description: >-
  Usage agent for BaseDateTimeField. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseDateTimeField

## Place

Core primitive. `LifePlanner/src/components/core/inputs/BaseDateTimeField.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-tempo`.

Use for one date and time. The value stored by the parent is ISO.

Do not use it for a date range. That is BaseDateRangeField. The guide still treats part of the time display as a product proposal.

## Variants and states

Compact datetime field with expandable calendar and typed time selection.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseDateTimeFieldSize` | `'md'` | Control height aligned with BaseTextField (~32 / 36 / 40px). |
| `name` | `string` | none | Form field name. |
| `ariaLabel` | `string` | none | Passed through to the control. |
| `value` | `string` | `''` | ISO 8601 value stored by the parent form state. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `required` | `boolean` | `false` | Marks the field required. |
| `defaultOpen` | `boolean` | `false` | Opens the calendar on mount. Used when a pencil swaps a read value for the field. |
| `label` | `string` | none | Visible label. |
| `hint` | `string` | none | Supporting text below the field; replaced by `error` when present. |
| `error` | `string` | none | Validation message; paints the trigger with the error border treatment. |
| `placeholder` | `string` | `'Select date and time'` | Example text. It is not the label. |
| `onChange` | `(isoValue: string) => void` | none | Called when the value changes. |
| `onOpenChange` | `(open: boolean) => void` | none | Called when the calendar opens or closes. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/inputs/BaseDateTimeField.tsx`.

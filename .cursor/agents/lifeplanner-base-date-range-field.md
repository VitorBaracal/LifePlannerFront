---
name: lifeplanner-base-date-range-field
description: >-
  Usage agent for BaseDateRangeField. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseDateRangeField

## Place

Shared widget. `LifePlanner/src/components/shared/inputs/BaseDateRangeField.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-tempo`.

Use for a start and an end. It is Shared because a range is not the smallest date atom. Past days are blocked unless disablePastDates is false.

Do not use it for a single date and time. That is BaseDateTimeField.

## Variants and states

Inline date range picker with dual calendars, endpoint times, and selection summary.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `startValue` | `string` | `''` | ISO 8601 start value stored by the parent form state. |
| `endValue` | `string` | `''` | ISO 8601 end value stored by the parent form state. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `disablePastDates` | `boolean` | `true` | When true, calendar days before today cannot be selected. Defaults to true. |
| `fromLabel` | `string` | `'From'` | Passed through to the control. |
| `toLabel` | `string` | `'To'` | Passed through to the control. |
| `onStartChange` | `(isoValue: string) => void` | none | Passed through to the control. |
| `onEndChange` | `(isoValue: string) => void` | none | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/shared/inputs/BaseDateRangeField.tsx`.

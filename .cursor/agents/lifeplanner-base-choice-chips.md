---
name: lifeplanner-base-choice-chips
description: >-
  Usage agent for BaseChoiceChips. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseChoiceChips

## Place

Core primitive. `LifePlanner/src/components/core/choicechips/BaseChoiceChips.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for a single choice shown as chips.

Do not use it for a removable filter pill. That is BaseFilterChip. Do not use it to switch the shape of the same data. That is ToggleGroup.

## Variants and states

Single-select pill chips (LifePlanner.html `.chip--toggle`) with optional per-option tone accents.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `aria-label` | `string` | none | Passed through to the control. |
| `options` | `readonly BaseChoiceChipOption<TId>[]` | required | Passed through to the control. |
| `value` | `TId / null` | required | Controlled value. |
| `label` | `string` | none | Visible label. |
| `onChange` | `(value: TId) => void` | required | Called when the value changes. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/choicechips/BaseChoiceChips.tsx`.

---
name: lifeplanner-toggle-group
description: >-
  Usage agent for ToggleGroup. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# ToggleGroup

## Place

Core primitive. `LifePlanner/src/components/core/controls/ToggleGroup.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for two to five options that change the shape or the slice of the same data, such as period or view. This is the segmented control.

Do not use it to divide the content of one record. That is BaseTabs.

## Variants and states

Purpose variants for ToggleGroup. Only selection is implemented for now.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `purpose` | `Extract<ToggleGroupPurpose, 'selection'>` | `'selection'` | Passed through to the control. |
| `aria-label` | `string` | `'Options'` | Passed through to the control. |
| `options` | `readonly ToggleGroupOption<TId>[]` | required | Passed through to the control. |
| `value` | `TId` | required | Controlled value. |
| `onChange` | `(value: TId) => void` | required | Called when the value changes. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/controls/ToggleGroup.tsx`.

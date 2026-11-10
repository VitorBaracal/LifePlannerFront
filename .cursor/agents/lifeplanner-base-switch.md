---
name: lifeplanner-base-switch
description: >-
  Usage agent for BaseSwitch. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseSwitch

## Place

Core primitive. `LifePlanner/src/components/core/switch/BaseSwitch.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use for a preference that applies immediately, with no save button. role="switch" and aria-checked are set on the track.

Do not use it inside a form that already has a submit button. Use BaseCheckbox there.

## Variants and states

Accessible boolean toggle aligned with LifePlanner.html switch / switch-row.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `row` | `boolean` | none | Full-width switch-row: label + description on the left, track on the right. When omitted, row is inferred when `label` or `description` is set. |
| `id` | `string` | none | DOM id. |
| `aria-label` | `string` | none | Passed through to the control. |
| `aria-labelledby` | `string` | none | Associates an external label when the switch does not own visible text. |
| `checked` | `boolean` | required | Passed through to the control. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `label` | `ReactNode` | none | Visible label for switch-row layout (HTML `.switch-row__txt`). |
| `description` | `ReactNode` | none | Optional supporting copy under the label (HTML `.switch-row__txt small`). |
| `onCheckedChange` | `(checked: boolean) => void` | required | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/switch/BaseSwitch.tsx`.

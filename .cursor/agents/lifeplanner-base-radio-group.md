---
name: lifeplanner-base-radio-group
description: >-
  Usage agent for BaseRadioGroup. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseRadioGroup

## Place

Core primitive. `LifePlanner/src/components/core/radio/BaseRadioGroup.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use for one choice among two to six visible options. A legend renders a fieldset. Without a legend, pass aria-label.

Do not use it for more than about six options. Use BaseSelect or BaseDropdown.

## Variants and states

Controlled mutually exclusive radio group (fieldset+legend or radiogroup; LifePlanner.html `.fieldset` / `.choice-list`).

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `name` | `string` | none | Shared native `name` for nested BaseRadio inputs. When omitted, a stable generated name is used. |
| `aria-label` | `string` | none | Accessible name when `legend` is omitted (root uses `role="radiogroup"`). Provide either `legend` or `aria-label`. |
| `value` | `string` | required | Currently selected option value (controlled). |
| `disabled` | `boolean` | `false` | Disables every nested radio. |
| `children` | `ReactNode` | required | Nested BaseRadio options (typically 2–6). |
| `legend` | `ReactNode` | none | When set, renders a `fieldset` with this `legend` (HTML `.fieldset`). Prefer this for labeled form groups (2–6 visible options). |
| `onChange` | `(value: string) => void` | required | Fires with the newly selected option value. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/radio/BaseRadioGroup.tsx`.

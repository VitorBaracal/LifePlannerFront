---
name: lifeplanner-base-search-field
description: >-
  Usage agent for BaseSearchField. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseSearchField

## Place

Core primitive. `LifePlanner/src/components/core/inputs/BaseSearchField.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use for a toolbar search. It composes BaseTextField with a leading icon and a clear control.

Do not use it as a labeled form field. That is BaseTextField.

## Variants and states

Search input composed on BaseTextField with a leading icon and clear control.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseSearchFieldSize` | `'md'` | Control height aligned with BaseTextField (~32 / 36 / 40px). |
| `ariaLabel` | `string` | required | Accessible name for the search input (required; no visible label). |
| `value` | `string` | none | Controlled value. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `hint` | `string` | none | Supporting text below the field; replaced by `error` when present. |
| `error` | `string` | none | Validation message. Replaces hint. |
| `placeholder` | `string` | none | Example text. It is not the label. |
| `onChange` | `InputHTMLAttributes<HTMLInputElement>['onChange']` | none | Called when the value changes. |
| `onClear` | `() => void` | none | Optional dedicated clear handler; `onChange` with an empty value still fires. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/inputs/BaseSearchField.tsx`.

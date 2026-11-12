---
name: lifeplanner-base-number-stepper
description: >-
  Usage agent for BaseNumberStepper. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseNumberStepper

## Place

Core primitive. `LifePlanner/src/components/core/inputs/BaseNumberStepper.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use for a bounded number the user steps or types, such as a repeat interval.

Do not use it for currency or free text.

## Variants and states

Numeric stepper field with decrement/increment icon buttons and centered input.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseNumberStepperSize` | `'md'` | Control height aligned with BaseTextField (~32 / 36 / 40px). |
| `name` | `string` | none | Form field name. |
| `ariaLabel` | `string` | none | Passed through to the control. |
| `min` | `number` | none | Minimum bound; step buttons and blur commit clamp to this floor. |
| `max` | `number` | none | Maximum bound; step buttons and blur commit clamp to this ceiling. |
| `step` | `number` | `1` | Increment applied by step buttons. Defaults to `1`. |
| `value` | `number / null` | required | Controlled numeric value; `null` renders an empty input. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `required` | `boolean` | `false` | Marks the field required. |
| `label` | `string` | none | Visible label. |
| `hint` | `string` | none | Supporting text below the field; replaced by `error` when present. |
| `error` | `string` | none | Validation message. Replaces hint. |
| `placeholder` | `string` | none | Example text. It is not the label. |
| `onChange` | `(next: number) => void` | required | Emits the next committed number after a step click or blur commit. Always a finite number (never `null`). |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/inputs/BaseNumberStepper.tsx`.

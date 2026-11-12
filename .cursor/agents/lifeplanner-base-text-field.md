---
name: lifeplanner-base-text-field
description: >-
  Usage agent for BaseTextField. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseTextField

## Place

Core primitive. `LifePlanner/src/components/core/inputs/BaseTextField.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use for a short free-text value. Keep the label visible above the field. The placeholder is only a format example.

Do not use it for a closed set of options, a toolbar search, or a long multi-line value.

## Variants and states

Reusable text input abstraction for forms and embedded search controls.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `variant` | `BaseTextFieldVariant` | `'default'` | Visual variant. |
| `size` | `BaseTextFieldSize` | `'md'` | Control size. |
| `type` | `InputHTMLAttributes<HTMLInputElement>['type']` | `'text'` | Passed through to the control. |
| `name` | `string` | none | Form field name. |
| `ariaLabel` | `string` | none | Passed through to the control. |
| `inputMode` | `InputHTMLAttributes<HTMLInputElement>['inputMode']` | none | Passed through to the control. |
| `autoComplete` | `string` | none | Passed through to the control. |
| `autoCapitalize` | `string` | none | Passed through to the control. |
| `autoCorrect` | `string` | none | Passed through to the control. |
| `spellCheck` | `boolean` | none | Passed through to the control. |
| `enterKeyHint` | `InputHTMLAttributes<HTMLInputElement>['enterKeyHint']` | none | Passed through to the control. |
| `maxLength` | `number` | none | Passed through to the control. |
| `value` | `string` | none | Controlled value. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `readOnly` | `boolean` | `false` | Keeps the value visible and blocks editing. |
| `required` | `boolean` | `false` | Marks the field required. |
| `showCount` | `boolean` | `false` | When true and `maxLength` is set, shows a character count in the footer. |
| `label` | `string` | none | Visible label. |
| `hint` | `string` | none | Supporting text below the field; replaced by `error` when present. |
| `error` | `string` | none | Validation message. Replaces hint. |
| `placeholder` | `string` | none | Example text. It is not the label. |
| `prefix` | `ReactNode` | none | Optional leading affix inside the control chrome. |
| `suffix` | `ReactNode` | none | Optional trailing affix inside the control chrome. |
| `onChange` | `InputHTMLAttributes<HTMLInputElement>['onChange']` | none | Called when the value changes. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/inputs/BaseTextField.tsx`.

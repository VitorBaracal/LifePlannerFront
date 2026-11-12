---
name: lifeplanner-base-text-area
description: >-
  Usage agent for BaseTextArea. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseTextArea

## Place

Core primitive. `LifePlanner/src/components/core/inputs/BaseTextArea.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-form`.

Use for a multi-line value such as a description. The label stays visible above the field.

Do not use it for a single-line value. That is BaseTextField.

## Variants and states

Multi-line text field with optional character count, matching BaseTextField chrome.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseTextAreaSize` | `'md'` | Padding density aligned with BaseTextField (~sm / md / lg). |
| `name` | `string` | none | Form field name. |
| `ariaLabel` | `string` | none | Passed through to the control. |
| `autoComplete` | `string` | none | Passed through to the control. |
| `autoCapitalize` | `string` | none | Passed through to the control. |
| `autoCorrect` | `string` | none | Passed through to the control. |
| `spellCheck` | `boolean` | none | Passed through to the control. |
| `rows` | `number` | `3` | Visible row count for the native textarea. Combined with CSS `min-height` (~92px) for multi-line chrome. |
| `maxLength` | `number` | none | Passed through to the control. |
| `value` | `string` | none | Controlled text value. |
| `disabled` | `boolean` | `false` | Disables the control. |
| `readOnly` | `boolean` | `false` | Keeps the value visible and blocks editing. |
| `required` | `boolean` | `false` | Marks the field required. |
| `showCount` | `boolean` | `false` | When true and `maxLength` is set, shows a character count in the footer. |
| `label` | `string` | none | Visible label. |
| `hint` | `string` | none | Supporting text below the field; replaced by `error` when present. |
| `error` | `string` | none | Validation message. Replaces hint. |
| `placeholder` | `string` | none | Example text. It is not the label. |
| `onChange` | `TextareaHTMLAttributes<HTMLTextAreaElement>['onChange']` | none | Called when the value changes. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/inputs/BaseTextArea.tsx`.

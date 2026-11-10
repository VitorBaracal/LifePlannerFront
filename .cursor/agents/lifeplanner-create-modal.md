---
name: lifeplanner-create-modal
description: >-
  Usage agent for CreateModal. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# CreateModal

## Place

Shared widget. `LifePlanner/src/components/shared/modal/CreateModal.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-mod`.

Use for the shared create-record dialog. It composes BaseModal with cancel and submit.

Do not build a second modal shell for a create flow.

## Variants and states

Shared create-flow modal with predefined cancel and submit footer actions.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `accentColor` | `string` | none | Passed through to the control. |
| `ariaLabel` | `string` | none | Passed through to the control. |
| `open` | `boolean` | required | Passed through to the control. |
| `submitting` | `boolean` | `false` | Passed through to the control. |
| `submitDisabled` | `boolean` | `false` | Passed through to the control. |
| `children` | `ReactNode` | required | Content rendered inside the control. |
| `title` | `string` | required | Heading text. |
| `submitLabel` | `string` | required | Passed through to the control. |
| `cancelLabel` | `string` | `'Cancel'` | Passed through to the control. |
| `onClose` | `() => void` | required | Called when the surface should close. |
| `onSubmit` | `() => void / Promise<void>` | none | Passed through to the control. |
| `panelClassName` | `string` | none | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/shared/modal/CreateModal.tsx`.

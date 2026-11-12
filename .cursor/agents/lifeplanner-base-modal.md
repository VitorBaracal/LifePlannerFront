---
name: lifeplanner-base-modal
description: >-
  Usage agent for BaseModal. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseModal

## Place

Core primitive. `LifePlanner/src/components/core/modal/BaseModal.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-mod`.

Use for a short decision that must be resolved before returning to the page. One primary action in the footer.

Delete confirmation uses this primitive, not `CreateModal`. Footer order is `Keep` (`secondary`, `autoFocus`) then `Delete` (`danger`). Escape, the close control, and the backdrop cancel. The page closes only after the delete succeeds. Follow skill `use-record-modal`.

Initial focus is the control marked `data-modal-initial-focus` (`BaseButton` `autoFocus`). Otherwise the first tabbable control.

Do not use it for a long record. That is a page. Do not use it to read something without leaving the list. That is BaseDrawer. Do not use it for a create or edit form. That is `CreateModal`.

## Variants and states

Accessible floating dialog primitive with backdrop, size variants, optional header icon, focus trap, Esc dismiss, and return-focus on close.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseModalSize` | none | Named panel width. When omitted, keeps the legacy default width (`min(100%, 42rem)`); when set, maps to sm/md/lg (~420 / 560 / 760 px). |
| `ariaLabel` | `string` | none | Defaults to BaseModalProps.title when omitted. |
| `open` | `boolean` | required | Passed through to the control. |
| `closeOnBackdropClick` | `boolean` | `true` | Passed through to the control. |
| `children` | `ReactNode` | required | Content rendered inside the control. |
| `title` | `string` | required | Heading text. |
| `headerIcon` | `ReactNode` | none | Optional leading header glyph (e.g. destructive confirm circle). Additive; omitted when unset so existing call sites stay unchanged. |
| `footer` | `ReactNode` | none | Passed through to the control. |
| `onClose` | `() => void` | required | Called when the surface should close. |
| `panelStyle` | `CSSProperties` | none | Passed through to the control. |
| `panelClassName` | `string` | none | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/modal/BaseModal.tsx`.

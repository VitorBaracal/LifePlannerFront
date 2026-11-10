---
name: lifeplanner-base-menu
description: >-
  Usage agent for BaseMenu. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseMenu

## Place

Core primitive. `LifePlanner/src/components/core/menu/BaseMenu.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for a list of actions opened from a trigger. Put the destructive item last. The default trigger is the more icon and needs triggerAriaLabel.

Do not use it as a form select. That is BaseSelect or BaseDropdown.

## Variants and states

Accessible APG menu / menu-button primitive for actions (not option picking). Distinct from BaseDropdown listbox selection.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `placement` | `BaseMenuPlacement` | `'bottom'` | Vertical placement. Defaults to `bottom` (with BaseMenuProps.align → bottom-start). |
| `align` | `BaseMenuAlign` | `'start'` | Horizontal align. Defaults to `start`. |
| `aria-label` | `string` | `'Actions'` | Accessible name for the `role="menu"` panel. |
| `items` | `readonly BaseMenuEntry[]` | required | Ordered actions and separators shown in the open panel. |
| `triggerAriaLabel` | `string` | `'Open menu'` | Accessible name for the default more trigger. Ignored when a custom `children` trigger is provided. |
| `open` | `boolean` | none | Controlled open state. When omitted, open state is unmanaged internally. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled initial open state when `open` is omitted. |
| `disabled` | `boolean` | `false` | Disables the trigger and prevents opening. |
| `children` | `/ ReactNode / ((renderProps: BaseMenuTriggerRenderProps) => ReactNode)` | none | Custom trigger: a render prop, a single button-like element (ARIA/handlers merged), or omit to use the default ghost icon more control (`base-icon-button` classes). |
| `triggerIcon` | `ReactNode` | none | Optional icon for the default more trigger. Defaults to Lucide `MoreHorizontal`. |
| `onOpenChange` | `(open: boolean) => void` | none | Passed through to the control. |
| `menuClassName` | `string` | none | Extra class on the `role="menu"` panel. |
| `className` | `string` | none | Extra class on the root wrapper. |

## Peer

Copy `LifePlanner/src/components/core/menu/BaseMenu.tsx`.

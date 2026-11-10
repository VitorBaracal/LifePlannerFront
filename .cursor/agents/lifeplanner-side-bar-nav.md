---
name: lifeplanner-side-bar-nav
description: >-
  Usage agent for SideBarNav. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# SideBarNav

## Place

Shell. `LifePlanner/src/components/modules/fnt/navigation/sidebar/children/SideBarNav.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-lay`.

Use for the primary links of the active module.

Do not use it for the quick actions. That is SideBarQuickActions.

## Variants and states

Primary navigation list for the module sidebar.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | `'Module navigation'` | Passed through to the control. |
| `items` | `readonly SideBarNavItem[]` | required | Passed through to the control. |
| `includeCollapseToggle` | `boolean` | `false` | Appends the shared collapse/expand control as the last row (footer management nav). |

## Peer

Copy `LifePlanner/src/components/modules/fnt/navigation/sidebar/children/SideBarNav.tsx`.

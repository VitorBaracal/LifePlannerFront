---
name: lifeplanner-side-bar
description: >-
  Usage agent for SideBar. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# SideBar

## Place

Shell. `LifePlanner/src/components/modules/fnt/navigation/sidebar/core/SideBar.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-lay`.

Use as the shell sidebar: header, nav, optional context, quick actions, and footer.

Do not put product links directly in this shell. Pass them in from the module sidebar.

## Variants and states

Generic module sidebar shell with header, nav, optional context, actions, and shared footer.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `header` | `SideBarHeaderConfig` | required | Passed through to the control. |
| `navItems` | `readonly SideBarNavItem[]` | required | Passed through to the control. |
| `quickActions` | `readonly SideBarQuickAction[]` | required | Passed through to the control. |
| `context` | `SideBarContextSection` | none | Passed through to the control. |

## Peer

Copy `LifePlanner/src/components/modules/fnt/navigation/sidebar/core/SideBar.tsx`.

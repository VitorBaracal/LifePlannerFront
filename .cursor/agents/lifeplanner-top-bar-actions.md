---
name: lifeplanner-top-bar-actions
description: >-
  Usage agent for TopBarActions. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# TopBarActions

## Place

Shell. `LifePlanner/src/components/modules/fnt/navigation/topbar/children/TopBarActions.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-lay`.

Use for the trailing actions of the top bar.

Do not put the module switcher here. That is ModuleSwitcher.

## Variants and states

Right-side top bar actions — module switcher, notifications, and profile menu.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `activeModuleId` | `ModuleSystemId` | required | Passed through to the control. |

## Peer

Copy `LifePlanner/src/components/modules/fnt/navigation/topbar/children/TopBarActions.tsx`.

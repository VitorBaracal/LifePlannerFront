---
name: lifeplanner-top-bar
description: >-
  Usage agent for TopBar. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# TopBar

## Place

Shell. `LifePlanner/src/components/modules/fnt/navigation/topbar/core/TopBar.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-lay`.

Use as the authenticated shell header for the active module.

Do not put module navigation here. That is the sidebar.

## Variants and states

Full-width top navigation bar with search and user actions.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `activeModuleId` | `ModuleSystemId` | required | Passed through to the control. |

## Peer

Copy `LifePlanner/src/components/modules/fnt/navigation/topbar/core/TopBar.tsx`.

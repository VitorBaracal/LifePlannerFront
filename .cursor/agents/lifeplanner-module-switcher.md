---
name: lifeplanner-module-switcher
description: >-
  Usage agent for ModuleSwitcher. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# ModuleSwitcher

## Place

Shell. `LifePlanner/src/components/modules/fnt/navigation/topbar/module_switcher/ModuleSwitcher.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-lay`.

Use to switch the product module from the top bar.

Do not use it for navigation inside one module. That is the module sidebar.

## Variants and states

Icon-trigger module switcher built on BaseDropdown for changing the active system module.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `activeModuleId` | `ModuleSystemId` | required | Passed through to the control. |

## Peer

Copy `LifePlanner/src/components/modules/fnt/navigation/topbar/module_switcher/ModuleSwitcher.tsx`.

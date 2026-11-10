---
name: lifeplanner-base-tabs
description: >-
  Usage agent for BaseTabs. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseTabs

## Place

Core primitive. `LifePlanner/src/components/core/tabs/BaseTabs.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use to divide the content of one object. Arrow keys move between tabs.

Do not use it to switch the shape of a collection. That is ToggleGroup.

## Variants and states

Horizontal tab list with underline indicator (LifePlanner.html `.tabs` / `.tab`). Controlled selection, APG `tablist`/`tab` roles, and arrow-key navigation matching ToggleGroup patterns. Optional panels via render prop or nested BaseTabPanel.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `aria-label` | `string` | `'Tabs'` | Accessible name for the `tablist`. Prefer a short section phrase (e.g. `"Task sections"`). |
| `tabs` | `readonly BaseTabItem<TId>[]` | required | Passed through to the control. |
| `value` | `TId` | required | Currently selected tab id (controlled). |
| `children` | `ReactNode / ((activeId: TId) => ReactNode)` | none | Optional panels: either nested BaseTabPanel nodes linked by `tabId`, or a render prop receiving the active tab id. |
| `onChange` | `(value: TId) => void` | required | Fires when the selected tab changes (click or keyboard). |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/tabs/BaseTabs.tsx`.

---
name: lifeplanner-base-list
description: >-
  Usage agent for BaseList. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseList

## Place

Core primitive. `LifePlanner/src/components/core/list/BaseList.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-cidx`.

Use for a menu or a stack of options. It is the Core list, not the record list.

Do not use it to present a collection of records. That structure is BaseRecordList.

## Variants and states

Accessible vertical list container for settings menus and option rows.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `aria-label` | `string` | none | Passed through to the control. |
| `children` | `ReactNode` | required | Content rendered inside the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/list/BaseList.tsx`.

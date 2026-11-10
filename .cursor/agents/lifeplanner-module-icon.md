---
name: lifeplanner-module-icon
description: >-
  Usage agent for ModuleIcon. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# ModuleIcon

## Place

Core primitive. `LifePlanner/src/components/core/icons/ModuleIcon.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-cidx`.

Use to render a system module icon from the registry: a custom mark when one exists, otherwise the Lucide icon on the BaseIcon tile.

Do not use it for a sidebar nav glyph. Those are the nav icons.

## Variants and states

Renders a system module icon from a custom SVG asset or Lucide fallback on the BaseIcon tile scale.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseIconSize` | `'md'` | Control size. |
| `icon` | `ModuleSystemIcon` | required | Leading or decorative glyph. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/icons/ModuleIcon.tsx`.

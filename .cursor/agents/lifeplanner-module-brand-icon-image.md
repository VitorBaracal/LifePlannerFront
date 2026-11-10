---
name: lifeplanner-module-brand-icon-image
description: >-
  Usage agent for ModuleBrandIconImage. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# ModuleBrandIconImage

## Place

Core primitive. `LifePlanner/src/components/core/icons/moduleIcons/ModuleBrandIconImage.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-cidx`.

Use as the shared image frame for a module brand asset.

Do not use it as the tile. ModuleIcon owns the tile.

## Variants and states

Renders the module brand asset with a stable intrinsic size for sharp downscaling.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `moduleId` | `ModuleSystemId` | required | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/icons/moduleIcons/ModuleBrandIconImage.tsx`.

---
name: lifeplanner-base-avatar
description: >-
  Usage agent for BaseAvatar. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseAvatar

## Place

Core primitive. `LifePlanner/src/components/core/avatar/BaseAvatar.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for a person: photo, then initials, then a fallback icon. In the MVP it appears on the profile, because there is no collaboration.

Do not use it as a module brand tile. That is BaseIcon or ModuleIcon.

## Variants and states

Circular identity primitive (LifePlanner.html `.avatar`) with sm/md/lg/xl sizes, photo / initials / icon faces, and optional presence dot.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseAvatarSize` | `'md'` | Disc size. Defaults to `md` (32px — LifePlanner.html plain `.avatar`). |
| `presence` | `BaseAvatarPresence` | none | Optional status indicator (LifePlanner.html `.avatar__presence`). Omit when collaboration status is not relevant. |
| `decorative` | `boolean` | `false` | When true, the root is `aria-hidden` (name is announced elsewhere). Defaults to `false`. |
| `name` | `string` | none | Person display name. Used for aria-label / img alt fallback and, when BaseAvatarProps.initials is omitted, to derive initials. |
| `ariaLabel` | `string` | none | Explicit accessible name when the avatar is not decorative and not backed by a useful img `alt` / BaseAvatarProps.name / initials. |
| `alt` | `string` | none | Accessible description for the photo. Falls back to BaseAvatarProps.name or BaseAvatarProps.ariaLabel when omitted. |
| `src` | `string` | none | Photo URL. When set and loadable, takes priority over initials / icon. |
| `initials` | `string` | none | One or two letters shown when there is no photo (LifePlanner.html initials). Normalized to uppercase; excess characters are truncated. |
| `icon` | `ReactNode` | none | Fallback glyph when there is no photo and no resolvable initials. Defaults to a Lucide `User` icon inside the component. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/avatar/BaseAvatar.tsx`.

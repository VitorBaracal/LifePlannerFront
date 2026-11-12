---
name: lifeplanner-profile-dropdown
description: >-
  Usage agent for ProfileDropdown. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# ProfileDropdown

## Place

Shell. `LifePlanner/src/components/modules/fnt/navigation/profile/dropdown/ProfileDropdown.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-lay`.

Use for the signed-in user menu in the top bar: theme, profile links, and sign out.

Do not use it as a generic menu. That is BaseMenu.

## Variants and states

Custom top-bar profile menu with theme selection, center nav, and sign out.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `user` | `ResponsePostAuthUserType` | required | Passed through to the control. |

## Peer

Copy `LifePlanner/src/components/modules/fnt/navigation/profile/dropdown/ProfileDropdown.tsx`.

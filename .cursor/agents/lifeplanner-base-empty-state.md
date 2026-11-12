---
name: lifeplanner-base-empty-state
description: >-
  Usage agent for BaseEmptyState. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseEmptyState

## Place

Core primitive. `LifePlanner/src/components/core/emptystate/BaseEmptyState.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-est`.

Use when a region has nothing to show. Name what is missing and offer the next action.

Do not use it as a loading placeholder. That is BaseSkeleton.

## Variants and states

Centered empty / zero-data stack (LifePlanner.html `.empty`) with muted art tile, title, description, and optional action slot. Not a card — wrap in BaseCard when a bordered surface is needed.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `tone` | `BaseEmptyStateTone` | `'default'` | Art-tile background / icon color. Defaults to `default` (primary muted). Use `neutral` for search/filter miss, `warning` / `danger` for soft errors, `success` for “all clear” empty moments. |
| `children` | `ReactNode` | none | Supporting copy (LifePlanner.html `.empty p`). Takes precedence over BaseEmptyStateProps.description. |
| `title` | `ReactNode` | none | Heading that names what is missing (LifePlanner.html `.empty h3` / `h4`). Strongly recommended for a usable empty state. |
| `description` | `ReactNode` | none | Supporting copy that explains the next step. Prefer this or BaseEmptyStateProps.children; `children` wins when both are set. |
| `icon` | `ReactNode` | none | Decorative glyph inside the muted art tile (LifePlanner.html `.empty__art`). Typically a Lucide icon (~24px / `ic--xl`). |
| `action` | `ReactNode` | none | Optional CTA row under the description (LifePlanner.html `.empty .row`). Caller passes one or more BaseButtons (usually secondary / primary). |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/emptystate/BaseEmptyState.tsx`.

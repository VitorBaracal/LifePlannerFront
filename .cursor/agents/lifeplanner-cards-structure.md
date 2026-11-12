---
name: lifeplanner-cards-structure
description: >-
  LifePlannerFront cards structure specialist. Use when changing
  BaseDataViewCardGrid. Follow skill use-base-cards. The guide keeps a
  task, sprint, or budget card as a Shared proposal. Core BaseCard is a primitive.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — cards structure

## Coordination

- **Skill (required):** `.cursor/skills/use-base-cards/SKILL.md`
- **DataView shell:** `lifeplanner-dataview-structure`.

## Workflow

1. One public export: `BaseDataViewCardGrid` in `components/structures/cards/`.
2. The grid does not know task, sprint, or budget. The screen passes `renderCard`.
3. Standalone: grid only. Inside DataView: body is the grid and the footer may paginate.
4. Do not put Core `BaseCard` in this package. A task, sprint, or budget card is a Shared proposal in `LifePlanner.html` (`#t-cards`). The grid only receives `renderCard`.

---
name: lifeplanner-cards-structure
description: >-
  LifePlannerFront cards structure specialist. Use when changing
  BaseDataViewCardGrid. Follow skill use-base-cards. Record cards stay Shared.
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
4. Do not put Core `BaseCard` or Shared record cards in this package.

---
name: lifeplanner-calendar-structure
description: >-
  LifePlannerFront calendar structure specialist. Use when changing
  BaseCalendar. Follow skill use-base-calendar. Not a form date picker.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — calendar structure

## Coordination

- **Skill (required):** `.cursor/skills/use-base-calendar/SKILL.md`

## Workflow

1. One public export: `BaseCalendar` in `components/structures/calendar/core/`.
2. Scales are `day`, `week`, and `month`. The scale control and previous / today / next stay inside the structure.
3. Standalone: the grid. Inside DataView: presentation `calendar`. Do not render a footer.
4. Do not replace Core date pickers with this structure, and do not import other Structures.

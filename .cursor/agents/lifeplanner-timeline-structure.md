---
name: lifeplanner-timeline-structure
description: >-
  LifePlannerFront timeline structure specialist. Use when changing
  BaseTimeline. Follow skill use-base-timeline. Not BaseChart and not the calendar.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — timeline structure

## Coordination

- **Skill (required):** `.cursor/skills/use-base-timeline/SKILL.md`

## Workflow

1. One public export: `BaseTimeline` in `components/structures/timeline/core/`.
2. Types: `vertical` (default), `horizontal`, `agenda`, `span`. The type stays inside the structure.
3. Standalone: the sequence. Inside DataView: presentation `timeline`. Do not render a footer.
4. Do not import the chart or the calendar. Span length is duration; the other types are markers.

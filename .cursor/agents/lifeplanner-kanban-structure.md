---
name: lifeplanner-kanban-structure
description: >-
  LifePlannerFront kanban structure specialist. Use when changing BaseKanban.
  Follow skill use-base-kanban.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — kanban structure

## Coordination

- **Skill (required):** `.cursor/skills/use-base-kanban/SKILL.md`

## Workflow

1. One public export: `BaseKanban` in `components/structures/kanban/core/`.
2. Columns, `getColumnId`, `renderCard`, and `onMove` are the params. WIP `limit` is optional per column.
3. Standalone: the board, including drag and the Move control. Inside DataView: presentation `kanban`. Do not render a footer.
4. Do not import other Structures.

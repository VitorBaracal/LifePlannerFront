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

1. One public export: `BaseKanban` in `components/structures/kanban/core/`. Frame, column, card shell, drag, and the card menu are internal.
2. `field` is the attribute the columns represent. `getColumnId`, `renderCard`, and `onMove` are the params. WIP `limit` and `icon` are optional per column. `onMove` reports the column change. The feature persists it. `onCreate` reports `{ field, columnId }`. The page opens `CreateModal` with that field filled. Menu items belong to the feature (`use-record-modal`).
3. `renderCard` is the feature body of each card. The shell owns drag, Move, and the menu.
4. Standalone: the board. Inside DataView: presentation `kanban`. Do not render a footer.
5. Do not import other Structures.

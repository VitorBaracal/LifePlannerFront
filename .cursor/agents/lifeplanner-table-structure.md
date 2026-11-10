---
name: lifeplanner-table-structure
description: >-
  LifePlannerFront table structure specialist. Use when changing BaseTable,
  grouping, cells, row actions, or table filter/groups/settings panels. Follow
  skill use-base-table. Does not own the DataView shell.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — table structure

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/use-base-table/SKILL.md`
- **DataView shell:** `lifeplanner-dataview-structure` + `use-base-dataview`.

## When to use

- Change the grid, columns, density, selection, grouping, or table panels.
- Wire an entity list's table props. The screen itself still goes through `lifeplanner-screen-creator`.

## Workflow

1. One public grid export: `BaseTable` in `components/structures/table/core/`.
2. Standalone: grid only — no search and no pagination. Those belong to DataView.
3. Inside DataView: body is the table; footer paginates; drawers host the table panels.
4. Do not import other Structures. Do not put the package under `components/core/` or `components/shared/`.
5. Entity columns, hooks, and registries stay outside the package.

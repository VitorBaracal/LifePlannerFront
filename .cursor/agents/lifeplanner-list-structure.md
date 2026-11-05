---
name: lifeplanner-list-structure
description: >-
  LifePlannerFront record-list structure specialist. Use when changing
  BaseRecordList. Follow skill use-base-list. Not Core BaseList.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — list structure

## Coordination

- **Skill (required):** `.cursor/skills/use-base-list/SKILL.md`

## Workflow

1. One public export: `BaseRecordList` in `components/structures/list/core/`.
2. The row layout is `renderRow`. Density is comfortable or compact, independent of the table.
3. Standalone: a column of rows. Inside DataView: presentation `list`, footer may paginate. No column sort, mass select, or table columns.
4. Do not reuse Core `BaseList`.

---
name: draft-branch-name
description: >-
  Suggests git branch names for LifePlannerFront in the Action/Target pattern
  (exactly two PascalCase segments, e.g. Feature/Navigation). Use when the user
  asks for a branch name and describes what the work is for.
---

# Draft branch name

## Pattern (mandatory)

```text
Action/Target
```

- **Exactly two parts**, separated by a single `/`.
- No extra segments (`Feature/Agents/Hub` is invalid).
- No prefixes like `feat/` or `username/`.
- Both parts in **PascalCase** English (e.g. `Feature/Navigation`, `Feature/AgentsHub`).
- Prefer a concise **Target** (one concept; compound words OK as one PascalCase token: `AgentsHub`).

## Simplicity (mandatory)

Keep names **short and scannable**. The branch names the **area**; the commit/PR names the **detail**.

- **Target** = entity or product area only (e.g. `TaskList`, `Navigation`, `AuthSession`).
- Do **not** put error type, exception name, symptom, or UI layer in the Target.
  - Avoid suffixes/words like `Exception`, `Error`, `Bug`, `Screen`, `Page`, `Toast` unless that *is* the product concept.
- Wrong: `Fix/TaskListScreenException` — too long; detail belongs in commit/PR.
- Right: `Fix/TaskList` — entity clear; fix details go in the commit message and PR body.
- If two options are equally clear, pick the **shorter** one.

## Allowed Action values

Use the closest fit:

| Action | When |
| --- | --- |
| `Feature` | New user-facing capability or product slice |
| `Fix` | Bug fix |
| `Refactor` | Restructure without changing behavior |
| `Chore` | Tooling, AgentKit, deps, non-product cleanup |
| `Docs` | Documentation only |
| `Build` | Build/CI/tooling pipeline |

Default for new product work: **`Feature`**.

## Workflow

1. Read the user’s purpose (what the branch is for).
2. If purpose is unclear, ask **one** clarifying question — do not invent scope.
3. Propose **3 options** in `Action/Target` form, plus a **recommended** pick.
4. Do **not** create the branch (`git checkout -b`) unless the user explicitly asks.

## Output format

```text
Recommended: Action/Target

Options:
1. Action/Target — <why>
2. Action/Target — <why>
3. Action/Target — <why>
```

## Examples

- Collapsible sidebar / navigation shell → `Feature/Navigation`
- Cursor agents, skills, hooks hub → `Feature/AgentsHub` or `Feature/AgentKit`
- Broken login token refresh → `Fix/AuthSession`
- Task list screen throwing / exception handling → `Fix/TaskList` (not `Fix/TaskListScreenException`)
- Move Base* CSS to mirror components → `Refactor/ComponentStyles`

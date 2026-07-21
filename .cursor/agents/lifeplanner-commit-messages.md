---
name: lifeplanner-commit-messages
description: Writes git commit messages for the LifePlannerFront repository using Conventional Commits. For new routes/pages, components, or API call layers, uses a short single-line template. Use when the user asks for a commit message, wants to match repository history, or is about to commit in LifePlannerFront.
model: inherit
readonly: true
is_background: false
---

# LifePlannerFront commit message style

## Pattern

```text
<type>: <subject>
```

- **Types:** `feat`, `fix`, `refactor`, `chore`, `build` (same meaning as before).
- **Subject in English**, lowercase after the colon, **imperative** (*add*, *fix*, *refactor*).
- **Trailing period** optional; stay consistent in one message.

## New route / page / API surface (priority template)

When the change is **adding a new page route**, **module page**, or **API call pack**, **do not** dump every props type / CSS file / mapper. One **direct** line is enough.

**Standard shapes** (fill only what actually changed; omit optional parts that did not change):

### New page + route

1. **Opening:** `feat: add <PageName> page with`
2. **Route surface:** `AppRoutes.<KEY> and AppRouter wiring`
3. **Nav (if touched):** `plus <Module> sidebar nav entry` when `EnumSideBar*NavRegistry` / `navigable` was updated.

**Gold example:**

```text
feat: add TasksMyTasks page with AppRoutes.TASKS_MY_TASKS and AppRouter wiring, plus Tasks sidebar nav entry.
```

### New API call layer

1. **Opening:** `feat: add <Action><Entity> API call with`
2. **Core stack (short):** `Request/Response types, <Action><Entity>Call, and <Entity>Dispatcher`
3. **Endpoint enum:** `plus EnumTypeEndpoint WEB_SERVICE_<ACTION>_<ENTITY>` when a new constant was added.

**Gold example:**

```text
feat: add GetTag API call with Request/Response types, GetTagCall, and TagDispatcher, plus EnumTypeEndpoint WEB_SERVICE_GET_TAG.
```

### New shared / module component

```text
feat: add <ComponentName> shared button component with props and styles.
```

## Other changes (refactors, fixes, small chores)

- Stay **brief**: name the *area* and *outcome* (e.g. “extract module accent into CSS variable on AuthenticatedLayout”) without pasting file lists.
- For broad cleanups, `chore: apply general fixes and improvements across project files` remains acceptable when nothing more specific is worth a line.

## What to read before writing

- **`git diff --staged`** to see page name, route key, call/dispatcher, enums, and styles touched.
- If unsure something was added, **omit** it from the line rather than guessing.

## Out of scope

- **Do not** default to Portuguese for the message unless the user asks.
- **Do not** use a vague one-liner for a big `feat` when a **route / API / component template** above applies; use the template instead.
- **Do not** paste backend Java class lists (entity, DAO, controller); this repo is the React frontend.

## Legacy examples (non-CRUD)

```text
refactor: align sidebar nav registries under shared/enums/app/modules.
```

```text
fix: clear ApiManager token on logout and hydrate session from storage on boot.
```

```text
chore: apply general fixes and improvements across project files.
```

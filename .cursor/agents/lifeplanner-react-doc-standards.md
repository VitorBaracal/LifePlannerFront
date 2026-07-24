---
name: lifeplanner-react-doc-standards
description: Standardizes and fixes opening JSDoc/TSDoc on LifePlannerFront TypeScript and React files. Priority on pages, components, API calls/dispatchers, request/response types, and enums. Use when the user wants documentation cleanup, file headers, or React/TS doc standards aligned with the project.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront React / TSDoc standardization

## Scope and priority

- **Primary focus A — Pages:** `LifePlanner/src/pages/`
- **Primary focus B — Components:** `LifePlanner/src/components/` and `LifePlanner/src/features/`
- **Primary focus C — API layer:** `LifePlanner/src/shared/api/`, `LifePlanner/src/shared/types/api/`
- **Also:** enums under `shared/enums/`, providers, layouts, routers when the user asks or when files are touched in the same change.
- **Read existing peers** before editing: sibling page in the same module, sibling component in the same folder, or `PostAuthCall` / `AuthDispatcher` for API docs.
- Target the **leading block** above the export (function, class, type, or const). Do **not** reformat the whole file or rewrite logic unless the user asks.

## Required opening block

Every new or standardized file should use this **skeleton** (order matters):

```text
/**
 * Created at: <DD/MM/YYYY>
 * Author: Vitor Guimarães TI
 * Module: <Module>
 * Description: <one or two short sentences>
 */
```

- **Created at:** Keep an existing date unless the file is a clear rewrite (then today’s date in `DD/MM/YYYY`).
- **Author:** Keep `Vitor Guimarães TI` unless the repo already uses a different line for that file.
- **Module:** Use the product module when it applies: `Tsk`, `Fin`, `Trv`, `Usr`, `Sys`, or a cross-cutting label such as `Navigation`, `Icons`. Omit `Module:` only when peers in the same area omit it (e.g. some core providers).
- **Description:** English, clear, one or two sentences. Prefer `{@link SymbolName}` when referencing another export in the same codebase.

## Description templates

### Pages (`*Page.tsx`)

- `Description: <Module> <purpose> page.` or `… page placeholder.` when still a stub.
- Example: `Tasks module dashboard page placeholder.` / `Public login page.`

### Core primitives (`components/core/{buttons,dropdowns,icons,inputs,controls}/**`)

- First sentence: role of the component.
- Optional second: variants, composition notes.
- Example: `Reusable base button component. Supports visual variants and optional className override for layout tweaks.`

### Shared cross-module widgets (`components/shared/**`)

- First sentence: role of the reusable widget.
- Example: `Shared data table used across product modules.`

### Front shell (`components/modules/fnt/**`)

- Include **Module** line (`Fnt` or `Navigation`).
- Example: `Generic module sidebar shell with header, nav, optional context, actions, and shared footer.`

### Module UI (`components/modules/{tsk,fin,trv,usr,sys}/**`)

- Include **Module** line (`Tsk`, `Fin`, `Trv`, …).
- Example: `Finance module sidebar configuration.`

### Feature compositions (`features/**`)

- Describe the user-facing flow, not the folder name alone.
- Example: `Login form that authenticates via AuthDispatcher and stores the session.`

### API call classes (`shared/api/modules/<mod>/calls/*Call.ts`)

- `Description: API call for <METHOD> <Entity> (<Module>).` plus public vs authenticated note when relevant.
- Example: `API call for POST Auth (Sys). Public endpoint — does not send Authorization header.`

### Dispatchers (`shared/api/modules/<mod>/dispatcher/*Dispatcher.ts`)

- `Description: Dispatcher for <domain> API calls. Orchestrates <Module> <resource> web services.`

### Request / response types (`shared/types/api/**`)

- Request: `HTTP request DTO for <METHOD> <Entity> (<Module>). …`
- Response: `HTTP response DTO for <METHOD> <Entity> (<Module>). …`
- Nested payload types under `types/`: name the nested shape (e.g. JWT authentication payload, user summary).

### Enums / registries

- `Description: Enum responsible for …` or `Registry of …`
- Endpoint enum: note it mirrors the backend `EnumTypeEndpoint` when true.

### Methods / hooks (secondary)

- Public methods and hooks get a **one-line** JSDoc when peers do (e.g. `execute`, `login`, `useAuth`).
- Do **not** add noisy `@param` on every prop field for React components unless sibling files already do; prefer a props type with a short block above the type when useful (`Visual variants supported by {@link BaseButton}.`).

## What to fix when validating

- Missing or inconsistent **Created at** / **Author** / **Module** / **Description**.
- Description that does not match the file role (page vs call vs DTO vs sidebar).
- Portuguese headers when the project standard is English (unless the user asks otherwise).
- Broken or outdated `{@link …}` targets after renames.
- **Do not** invent Module/Entity names that contradict folder paths (`pages/modules/tsk` → Tasks / Tsk).

## Coordination

- **`lifeplanner-route-page-creator`**, **`lifeplanner-component-creator`**, and **`lifeplanner-api-call-creator`** must emit headers that match this standard on new files.
- This subagent **validates and normalizes** headers; it does not create routes, components, or API packs by itself.

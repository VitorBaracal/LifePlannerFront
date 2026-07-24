---
name: draft-commit-message
description: >-
  Drafts a Conventional Commits one-line message for LifePlannerFront from git
  status/diff. Use when the user asks for a commit message. Does not create the
  commit unless the user explicitly asked to commit in the same request.
---

# Draft commit message

Follow `lifeplanner-core`: English message; **never** commit unless the user explicitly asked.

## Pattern

```text
<type>: <subject>
```

- Types: `feat`, `fix`, `refactor`, `chore`, `build`
- Subject: English, imperative, lowercase after the colon

## Templates

### New page + route

```text
feat: add <PageName> page with AppRoutes.<KEY> and AppRouter wiring, plus <Module> sidebar nav entry.
```

(Omit sidebar clause if not touched.)

### New API call

```text
feat: add <Action><Entity> API call with Request/Response types, <Action><Entity>Call, and <Entity>Dispatcher, plus EnumTypeEndpoint WEB_SERVICE_<ACTION>_<ENTITY>.
```

### New component

```text
feat: add <ComponentName> core button component with props and styles.
```

### Other

- Brief area + outcome for refactors/fixes.
- Read `git status` / `git diff` before drafting; omit guessing.

## Output

Return **only** the recommended single-line message unless the user asks for alternatives.

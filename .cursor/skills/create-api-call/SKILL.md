---
name: create-api-call
description: >-
  Adds a LifePlannerFront API surface: EnumTypeEndpoint, request/response types,
  Call class, and Dispatcher wiring. Use when creating HTTP API calls for a
  module resource. Peer: PostAuthCall / AuthDispatcher.
---

# Create API call

Follow always-on rules: `lifeplanner-core`, `documentation-standards`, `clean-architecture`.

## Collect before coding

1. Module folder: `sys` | `tsk` | `fin` | `trv` | `usr` | …
2. Entity / resource name
3. HTTP method + action (Get/Post/Put/Delete)
4. Public vs authenticated (`callPublic` vs authenticated manager method)
5. Request/response shape (or confirm stub DTOs)

## Steps (strict order)

1. Add endpoint to `LifePlanner/src/shared/enums/api/core/EnumTypeEndpoint.ts`.
2. Add types under `LifePlanner/src/shared/types/api/modules/<mod>/.../webService<Action><Entity>/`.
3. Add Call class under `LifePlanner/src/shared/api/modules/<mod>/calls/`.
4. Wire Dispatcher under `LifePlanner/src/shared/api/modules/<mod>/dispatcher/`.
5. Mirror peers: `PostAuthCall.ts`, `AuthDispatcher.ts`, `ApiManager.ts`.
6. Path aliases `@/shared/...`; English TSDoc on exports.

## From a record modal

The feature calls the dispatcher inside `onSubmit`. `CreateModal` and `BaseModal` do not import the Call. The page does not call the endpoint. Follow `.cursor/skills/use-record-modal/SKILL.md` for who closes the modal and where the error sentence goes.

## Done checklist

- [ ] EnumTypeEndpoint constant added
- [ ] Request/Response types present
- [ ] Call + Dispatcher wired
- [ ] No raw axios in UI components
- [ ] TSDoc headers present

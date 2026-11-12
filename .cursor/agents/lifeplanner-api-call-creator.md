---
name: lifeplanner-api-call-creator
description: >-
  Creates LifePlannerFront API call packs: EnumTypeEndpoint, request/response
  types, Call class, and Dispatcher. Use when adding HTTP API surfaces. Follow
  skill create-api-call. Peer: PostAuthCall / AuthDispatcher.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — API call creator

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/create-api-call/SKILL.md`
- **Rules:** `lifeplanner-core`, `documentation-standards`, `clean-architecture`.
- **Peers:** `PostAuthCall.ts`, `AuthDispatcher.ts`, `ApiManager.ts`, `EnumTypeEndpoint.ts`.

## Workflow

1. Collect method, entity, module, public vs auth.
2. Follow skill order: endpoint → types → Call → Dispatcher.
3. Never embed raw axios in React components. A modal calls the dispatcher from the feature `onSubmit` (`use-record-modal`). The modal does not import the Call.

## Out of scope

- UI pages/components unless the user explicitly asks in the same task
- Commits unless the user explicitly asks

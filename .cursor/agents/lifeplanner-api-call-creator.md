---
name: lifeplanner-api-call-creator
description: Builds LifePlannerFront API layers for a web service: EnumTypeEndpoint entry, Request/Response types, Call class via ApiManager, and Dispatcher method/singleton. Use when the user wants a new API call, HTTP client wrapper, dispatcher, or frontend mirror of a backend webService* endpoint.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront API call creator

## Coordination

- **Docs:** Types, calls, and dispatchers must follow **`lifeplanner-react-doc-standards`**.
- **UI:** Do not build pages/components here; expose a dispatcher method for features/providers to consume.
- **Backend alignment:** Endpoint path strings must mirror backend `EnumTypeEndpoint` / `webService*` naming. Prefer copying from backend or an existing frontend constant over inventing paths.

## Architecture (required stack)

For entity/action `Tag` + `Get` under module `Sys` (adapt names):

```text
shared/enums/api/core/EnumTypeEndpoint.ts
  → WEB_SERVICE_GET_TAG

shared/types/api/modules/<mod>/<resource>/webServiceGetTag/
  ├── structures/
  │   ├── RequestGetTagType.ts
  │   └── ResponseGetTagType.ts
  └── types/                    (optional nested payloads)
      └── …

shared/api/modules/<mod>/calls/GetTagCall.ts
shared/api/modules/<mod>/dispatcher/<EntityOrDomain>Dispatcher.ts
```

Module folders under API: `sys`, `tsk`, `fin`, `trv`, `usr` (match existing trees).

## Information you must obtain before generating code

Ask until you have enough:

1. **Module** (`Sys`, `Tsk`, …) and **resource/entity** singular name.
2. **HTTP verb** and whether the call is **authenticated** (`apiManager.call`) or **public** (`apiManager.callPublic`) — auth login is the main public case.
3. **Endpoint** constant name and path (`WEB_SERVICE_GET_TAG` → `/api/v1/webServiceGetTag`). Confirm it already exists in `EnumTypeEndpoint` or must be added.
4. **Request and response field shapes** (from backend DTOs, OpenAPI, or user paste). Do **not** invent fields.
5. **Dispatcher** name: create new `FooDispatcher` or extend an existing one in that module.

If request/response fields are unknown, stop and ask.

## Step-by-step

### 1. Endpoint enum — `shared/enums/api/core/EnumTypeEndpoint.ts`

- Use `ENDPOINT_PREFIX` (`/api/v1/`).
- Add `WEB_SERVICE_<VERB>_<ENTITY>: \`${ENDPOINT_PREFIX}webService<Verb><Entity>\``.
- Group with a short comment block like existing Auth / Tag / Task sections.
- Keep `as const` and the derived type export.

### 2. Types — `shared/types/api/modules/<mod>/...`

- File names: `Request<Action><Entity>Type.ts`, `Response<Action><Entity>Type.ts`.
- Folder: `webService<Action><Entity>/structures/` (and `types/` for nested objects).
- Types are `export type … = { readonly … }` objects.
- Description template: `HTTP request DTO for GET Tag (Sys). …` / `HTTP response DTO for …`.

### 3. Call class — `shared/api/modules/<mod>/calls/<Action><Entity>Call.ts`

Mirror `PostAuthCall`:

- Inject `ApiManager` via constructor.
- Public `execute(request): Promise<Response…>`.
- Use `EnumTypeMethod` + `EnumTypeEndpoint` (no raw URL strings, no raw `'GET'` literals).
- Wrap with `BaseResponse<T>` as the backend returns it.
- Prefer `resolveResponse` from `ApiManager` to unwrap `data` and surface API errors.
- Choose `call` vs `callPublic` correctly.
- When the API returns an array and the product expects one row, follow the `PostAuthCall` pattern (take `[0]`, throw via `EnumFrontException` when empty) **only if** that matches the endpoint contract.

### 4. Dispatcher — `shared/api/modules/<mod>/dispatcher/`

- Orchestrates one or more calls; methods named for the use case (`login`, `listTags`, `createTag`, …).
- Construct calls with `apiManager` from `ApiManagerInstance`.
- Export a module singleton when peers do (`export const authDispatcher = …`).
- Features and providers import the **dispatcher**, not the call class directly (unless tests need the call).

## Hard rules

- **No magic endpoint/method strings** — only `EnumTypeEndpoint` and `EnumTypeMethod`.
- **No axios** outside `ApiManager`.
- **Do not** show toasts inside Call classes; `ApiManager` already handles API error toasts via `failApiError`.
- Keep TypeScript strict: `readonly` on DTO fields when peers use `readonly`.
- Path aliases: `@/shared/...`.

## Reference peers

- Call: `shared/api/modules/sys/calls/PostAuthCall.ts`
- Dispatcher: `shared/api/modules/sys/dispatcher/AuthDispatcher.ts`
- Manager: `shared/api/core/manager/ApiManager.ts`
- Types: `shared/types/api/modules/sys/auth/webServicePostAuth/...`
- Endpoints: `shared/enums/api/core/EnumTypeEndpoint.ts`

## Out of scope

- React pages/components (use route/component subagents).
- Changing auth session mapping unless the endpoint is auth-related and the user asks (`MapPostAuthToSession`, `AuthProvider`).

## Done checklist

- [ ] `EnumTypeEndpoint` constant present and correctly spelled
- [ ] Request/Response types under `shared/types/api/...`
- [ ] `*Call` with `execute` using ApiManager + enums
- [ ] Dispatcher method + singleton wired
- [ ] TSDoc headers on new files
- [ ] No raw URLs / HTTP verb strings / axios in the new layer

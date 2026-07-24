---
name: create-component
description: >-
  Creates a LifePlannerFront React component in core, shared, modules/fnt, or
  product modules with mirrored CSS and TSDoc. Use when adding Base* primitives,
  shared widgets, shell UI, or module-specific components.
---

# Create component

Follow always-on rules: `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Collect before coding

1. Name (PascalCase) matching file name
2. Layer: `core` | `shared` | `modules/fnt` | `modules/<tsk|fin|trv|usr|sys>`
3. Category folder (e.g. `buttons`, `navigation/topbar/children`)
4. Props / variants / behavior
5. Whether new CSS is needed (mirror under `shared/styles/components/...`)

## Steps

1. Place file under the correct `components/` path (never mix Base* into modules).
2. Named export; `readonly` props; extend Base* when possible.
3. Add CSS next to the mirrored styles tree; import in `Index.css` if peers are there.
4. TSDoc header with Module line when applicable.
5. Prefer existing peers (`BaseButton`, `FinanceSideBar`, fnt topbar pieces) over new patterns.

## Done checklist

- [ ] Correct layer path
- [ ] Styles mirrored (if any)
- [ ] TSDoc present
- [ ] Reuses Base*/icons when applicable
- [ ] No axios / magic endpoints in UI

---
name: use-app-dictionary
description: >-
  Adds a LifePlannerFront screen sentence to both language registries. Use when
  a page, shell, structure, or modal needs a new visible phrase. The lang query
  en or pt-br chooses the sentence.
---

# Add a screen sentence

Visible text is a key. The URL chooses the sentence. `AppRoutes` stays without a language prefix.

## Paths

| Piece | Path |
| --- | --- |
| Keys | `shared/enums/app/core/dictionary/EnumAppDictionary.ts` |
| English | `shared/enums/app/core/dictionary/EnumAppDictionaryEnRegistry.ts` |
| Portuguese | `shared/enums/app/core/dictionary/EnumAppDictionaryPtBrRegistry.ts` |
| Resolve | `useAppDictionary()` in `shared/hooks/app/useAppDictionary.ts` |
| Query | `useLocalizedPath()` for `Navigate`, `navigate`, and links |

## Add a key

1. Put the key in the area that owns the sentence: `fnt`, `usr`, `tsk`, `fin`, `trv`, `core`, or `structures`.
2. The value is a stable id, such as `fnt.sidebar.collapse`.
3. Add the English sentence and the pt-br sentence. Both registries are `Record<AppDictionaryId, string>`. A missing key fails the type.
4. A placeholder is `{word}`. The caller passes `values`.

## Use it

```tsx
const dictionary = useAppDictionary()
dictionary(EnumAppDictionary.structures.TABLE_EMPTY)
dictionary(EnumAppDictionary.structures.KANBAN_MOVE_TO, { label })
```

A shell that takes a label, including `CreateModal`, receives the resolved string. The screen reads the key. A nav, module, or menu registry stores the `AppDictionaryId`. The component that renders it calls `dictionary`.

A row name, a user name, or a column label that comes from data stays a plain string.

## URL

The `lang` query is `en` or `pt-br`, always lowercase, and it is the last parameter. A missing or unknown value redirects to `lang=en` and keeps the path. There is no language switcher. Changing `lang` changes the sentences. `document.documentElement.lang` follows the query.

Comments, TSDoc, and commit messages stay English.

# Login fields

Visual source: `LifePlannerDocs/LifePlanner.html` (`#t-form`, `#t-cp`).

This file replaces the Tailwind field-restyle draft.

## Fields

- Email and password use the Core text field, not a one-off pill built with utility classes.
- The password control exposes show/hide with an accessible name ("Mostrar senha" / "Ocultar senha"), matching the guide.
- Focus is the guide's focus ring: visible, keyboard, not a second gradient language.
- Height follows the field scale in the guide (about 32 / 36 / 40). Do not invent a 48px login-only control.
- Light and dark come from the theme tokens. Teal stays an accent.

## Branch

A branch name is `Action/Target` (`Feature/Login`), not `feat/login-form-pill-focus-effect`.

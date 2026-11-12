# Login screen

Visual source: `LifePlannerDocs/LifePlanner.html`.

This file replaces the old React + Tailwind draft. That draft is not the product.

## What the guide decides

- Login is a brand surface. Fraunces and Space Grotesk may appear here. The rest of the application uses Inter (`#t-tipo`). That split is still marked as needing approval.
- Navy is the action color. Teal `#22C7C4` is an accent on this screen. It is not the action color, because it fails contrast with white text (`#t-ident`).
- Login sentences come from the dictionary, like every other screen. `/login?lang=en` is English. `/login?lang=pt-br` is Portuguese.
- The screen shows the three module marks as atmosphere. Travel stays "coming soon" until the product vision includes it.
- There is no WhatsApp login and no "WhatsApp-first" frame. The guide records that phrase as absent from the product vision.

## What the app uses

- React components under `features/sys/login/`, mounted by `pages/modules/usr/LoginPage.tsx`.
- Styles in the shared CSS mirror, not Tailwind.
- Tokens in the theme, not a local purple `#7C3AED` or amber `#F59E0B` palette.

## Out of date

Do not implement from a Tailwind config, a `feat/` branch name, a Base44 app, or a note that navy/teal applies only to this screen.

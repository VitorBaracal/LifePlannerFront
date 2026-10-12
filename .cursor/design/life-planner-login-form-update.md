# Life Planner — Login Form Update (slimmer pill + focus border effect)

> Scope: **only the form fields** on the login screen. Light and dark themes already exist; this change
> restyles the inputs and adds a focus border effect in both themes.
> Stack: React + Tailwind CSS. Technical text in English, product copy in pt-BR.
> Branch from `origin/develop`; PR targets `develop`. Suggested branch: `feat/login-form-pill-focus-effect`.

---

## 1. What changes / what stays

| | Current (from screenshots) | New |
|---|---|---|
| Height | ~48px | **40–42px** (`h-10`/`h-[42px]`) |
| Radius | ~12px | **Fully rounded** (`rounded-full`) |
| Labels | Uppercase small label above (E-MAIL, SENHA) | **Unchanged** |
| Placeholders | `voce@email.com`, `Sua senha` | **Unchanged** |
| Show/hide icon (eye) | Right side of password | **Unchanged** (same behavior) |
| Leading icons | None | **None** (keep current look; optional later) |
| Focus state | Basic | **Animated gradient border + soft glow** |
| Themes | Light + dark | Light + dark, same structure, different tokens |

Not in scope: page layout, headline/subtitle, submit button, brand panel, watermark.

> The first reference (dark, glowing pills) is used only for the **feel** of the border/glow.
> Its leading icons and background glow are intentionally **not** brought in.

---

## 2. Design tokens (per theme)

Colors are estimated from the screenshots; tune visually against the real app. Replace with the
project's existing tokens where they already exist.

```css
:root {                                  /* light */
  --lp-field-bg: #ffffff;
  --lp-field-border: #d9e1ec;
  --lp-field-text: #0e355c;
  --lp-field-placeholder: #8a97a8;
  --lp-field-icon: #6b7a90;
  --lp-focus-a: #22c7c4;                 /* brand teal */
  --lp-focus-b: #2f6bd8;                 /* blue */
  --lp-focus-glow: rgba(34, 199, 196, 0.28);
}

.dark {                                  /* dark */
  --lp-field-bg: #1c2b42;
  --lp-field-border: #2b3d58;
  --lp-field-text: #e8eef7;
  --lp-field-placeholder: #7f90a8;
  --lp-field-icon: #8da0ba;
  --lp-focus-a: #22c7c4;
  --lp-focus-b: #4f8bff;
  --lp-focus-glow: rgba(34, 199, 196, 0.35);
}
```

The two focus colors form the gradient of the border. To change the look, edit only `--lp-focus-a/b`.

---

## 3. Field CSS

Gradient border via mask (works with `border-radius`), animated only while the field is focused.

```css
@property --lp-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.lp-field {
  position: relative;
  display: flex;
  align-items: center;
  height: 42px;
  padding: 0 16px;
  border-radius: 9999px;
  background: var(--lp-field-bg);
  border: 1px solid var(--lp-field-border);
  transition: border-color 200ms, box-shadow 250ms;
}

/* animated gradient ring, hidden until focus */
.lp-field::before {
  content: '';
  position: absolute;
  inset: -1px;                           /* sits over the 1px border */
  padding: 1.5px;                        /* ring thickness */
  border-radius: inherit;
  background: conic-gradient(
    from var(--lp-angle),
    var(--lp-focus-a),
    var(--lp-focus-b),
    var(--lp-focus-a)
  );
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
          mask-composite: exclude;
  opacity: 0;
  transition: opacity 200ms;
  pointer-events: none;
}

.lp-field:focus-within {
  border-color: transparent;
  box-shadow: 0 0 0 4px var(--lp-focus-glow);
}
.lp-field:focus-within::before {
  opacity: 1;
  animation: lp-spin 4s linear infinite;
}

@keyframes lp-spin {
  to { --lp-angle: 360deg; }
}

/* error */
.lp-field--error { border-color: #f87171; }
.lp-field--error::before { background: #f87171; opacity: 1; animation: none; }
.lp-field--error:focus-within { box-shadow: 0 0 0 4px rgba(248, 113, 113, 0.25); }

/* reduced motion: keep the ring, drop the animation */
@media (prefers-reduced-motion: reduce) {
  .lp-field:focus-within::before {
    animation: none;
    background: linear-gradient(90deg, var(--lp-focus-a), var(--lp-focus-b));
  }
}

.lp-field input {
  width: 100%;
  min-width: 0;
  background: transparent;
  outline: none;
  font-size: 14px;
  color: var(--lp-field-text);
}
.lp-field input::placeholder { color: var(--lp-field-placeholder); }

/* iOS zoom guard (16px on touch devices) */
@media (pointer: coarse) {
  .lp-field input { font-size: 16px; }
}
```

**Fallback** for browsers without `@property` (animation of the angle): the ring still shows, just static.
Acceptable, no extra work needed.

---

## 4. React

Keep the existing labels, placeholders, handlers and form state. Only the wrapper markup/classes change.
Adapt names to the current components.

```jsx
import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react'; // or the icon set already used for the eye

function Field({ label, error, trailing, className = '', ...inputProps }) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] font-semibold uppercase tracking-wider"
        /* keep the current label classes/colors */
      >
        {label}
      </label>

      <div className={`lp-field ${error ? 'lp-field--error' : ''}`}>
        <input
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          {...inputProps}
        />
        {trailing}
      </div>

      {error && (
        <p id={errId} role="alert" className="mt-1.5 px-4 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function EmailField(props) {
  return (
    <Field
      label="E-mail"
      type="email"
      name="email"
      inputMode="email"
      autoComplete="email"
      placeholder="voce@email.com"
      {...props}
    />
  );
}

export function PasswordField(props) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  return (
    <Field
      label="Senha"
      type={visible ? 'text' : 'password'}
      name="password"
      autoComplete="current-password"
      placeholder="Sua senha"
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
          aria-pressed={visible}
          className="ml-2 grid h-8 w-8 shrink-0 place-items-center rounded-full
                     text-[color:var(--lp-field-icon)] focus-visible:outline
                     focus-visible:outline-2 focus-visible:outline-[color:var(--lp-focus-a)]"
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      }
      {...props}
    />
  );
}
```

If the project already has its own input/eye components, **do not create new ones**: just apply
`.lp-field` to the existing wrapper and move the input styling into the CSS above.

---

## 5. Theme wiring

The tokens assume dark mode is toggled by a `.dark` class (Tailwind `darkMode: 'class'`). If the app
switches themes another way (`data-theme`, `prefers-color-scheme`), change the `.dark { ... }` selector
accordingly. Nothing else depends on it.

---

## 6. States

| State | Light | Dark |
|---|---|---|
| Default | White fill, `#d9e1ec` border | `#1c2b42` fill, `#2b3d58` border |
| Hover (desktop only) | Border slightly darker | Border slightly lighter |
| Focus / typing | Rotating teal→blue ring + 4px soft glow | Same, with the dark-theme tokens |
| Error | Solid red ring + red glow | Same |
| Disabled | `opacity: .6`, no ring | Same |

The effect is tied to `:focus-within`, so it stays on while the user types and disappears on blur.
Hover is optional: `@media (hover: hover) { .lp-field:hover { border-color: ... } }`.

---

## 7. Accessibility checklist

- [ ] Labels remain real `<label for>`; placeholders are not the only label.
- [ ] Focus is clearly visible (ring + glow) in light and dark; ring contrast vs. field bg ≥ 3:1.
- [ ] Placeholder contrast checked in both themes (WCAG; placeholder text counts as text).
- [ ] Eye button: `aria-label`, `aria-pressed`, keyboard reachable.
- [ ] Errors: `role="alert"` and `aria-describedby`.
- [ ] `prefers-reduced-motion` disables the rotation.
- [ ] Input font-size ≥ 16px on touch devices (no iOS zoom).
- [ ] The glow is not clipped: no `overflow: hidden` on parents of the field (4px glow + 1.5px ring need space).

---

## 8. Acceptance criteria

1. Fields are visibly thinner (≈42px) and fully rounded in light and dark; labels, placeholders and eye are unchanged.
2. Focusing a field shows the gradient ring + glow; blurring removes it.
3. Both themes look consistent; only token values differ.
4. Error state replaces the ring with red.
5. No layout shift on focus (ring is absolutely positioned; border width stays 1px).
6. Works at 320px width and in landscape-phone mode.
7. No new axe/Lighthouse accessibility violations.

---

## 9. Implementation steps

1. Add the tokens (§2) for light and dark.
2. Add `.lp-field` CSS (§3).
3. Apply it to the existing email/password wrappers (§4), keeping current labels, state and handlers.
4. Verify theme wiring (§5) and test all states (§6) in both themes.
5. Run the a11y checklist (§7).
6. Open PR to `develop` with before/after screenshots (light + dark, default + focus).

---

## 10. Open decisions

- **Focus colors.** Defaults are teal `#22C7C4` → blue (`#2F6BD8` light / `#4F8BFF` dark): the brand teal plus a blue
  close to the reference. The product-wide palette conflict (navy/teal vs. purple/amber) is still open;
  changing `--lp-focus-a/b` is enough to align with whatever is decided.
- **Animated vs. static ring.** The rotating ring is the "nice" effect; if it feels too busy on a login screen,
  use the static `linear-gradient` fallback from the reduced-motion block permanently.
- **Exact height.** 42px is proposed; 40px is also reasonable. Tap-target guidance suggests ≥ 44px on
  touch, so consider 44px under `@media (pointer: coarse)`.

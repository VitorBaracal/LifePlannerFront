# Life Planner — Login Screen Spec (React + Tailwind)

> Based on the `life-planner-login.html` wireframe (approved visual reference). This document translates that wireframe into React + Tailwind CSS components, with the decisions confirmed in the design conversation.

**Locked decisions for this spec:**
| Decision | Value |
|---|---|
| Palette | Navy + Teal (extracted from the new logo) |
| Styling | Tailwind CSS |
| Social auth | Removed (no Google/Apple) |
| Architecture | Split components (`AuthVisualPanel`, `FloatingCard`, `LoginForm`, `PasswordField`) |
| Mobile breakpoint | Tailwind default (`md:` = 768px) — diverges from the original wireframe, which used a custom 900px |
| Content | Spec + ready-to-paste JSX |

> **Note on language:** this document is in English to match the project's documentation standard. The actual on-screen copy stays in Brazilian Portuguese (pt-BR) throughout the code snippets and the copy table below, since that's the real product content shown to end users on WhatsApp. Only the spec's explanatory text and code comments are in English.

⚠️ **Unresolved open item** (outside the scope of this decision, but relevant): the Navy/Teal palette is definitive **only for this component**. The rest of the product (landing page, Base44 app) still uses purple `#7C3AED` + amber `#F59E0B`. This change hasn't been propagated to those other artifacts — flag it when that's decided more broadly.

---

## 1. Overview

Life Planner (WhatsApp-first life manager) login screen. Split-screen layout: visual panel on the left (brand + ambient proof of the 3 modules) and the authentication form on the right.

---

## 2. Design tokens (`tailwind.config.js`)

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0E355C',
        'navy-deep': '#081D33',
        'navy-deeper': '#050F1D',
        'navy-light': '#4A6E96',
        teal: '#22C7C4',
        'teal-dark': '#0E9B98',
        paper: '#F5F8FA',
        ink: '#0E2740',
        border: '#DCE6ED',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],          // headings
        body: ['Inter', 'sans-serif'],            // body text
        label: ['"Space Grotesk"', 'sans-serif'], // eyebrows/labels/data
      },
      borderRadius: {
        sm: '12px',
        md: '16px',
        lg: '20px',
      },
      backgroundImage: {
        'auth-panel': `radial-gradient(circle at 82% 12%, rgba(34,199,196,0.20), transparent 45%),
                        radial-gradient(circle at 12% 88%, rgba(74,110,150,0.40), transparent 55%),
                        linear-gradient(160deg, #081D33, #050F1D 72%)`,
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(var(--card-rotate, 0deg))' },
          '50%': { transform: 'translateY(-14px) rotate(var(--card-rotate, 0deg))' },
        },
      },
      animation: {
        float: 'float 6.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
```

**Fonts** — add to `<head>` (or via `next/font`/self-hosted `@font-face`, if you'd rather not depend on the Google Fonts CDN):
```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600&display=swap" rel="stylesheet">
```

**Technical note on `--card-rotate`:** each `FloatingCard` has its own fixed rotation. Since the `float` animation and a static Tailwind `rotate-*` class would both compete for the same `transform` property (the keyframe would overwrite the rotation), the rotation is passed as a custom property via an arbitrary value (`[--card-rotate:-4deg]`) and read inside the keyframe itself. This avoids the common bug where "the rotation disappears once the animation starts."

---

## 3. Component tree

```
<LoginPage>
 ├── <AuthVisualPanel>
 │     ├── <FloatingCard variant="finance" />
 │     ├── <FloatingCard variant="tasks" />
 │     └── <FloatingCard variant="travel" />
 └── <LoginForm>
       └── <PasswordField />
```

Icons live in a shared `icons.jsx` file (section 4.6).

---

## 4. Component specs

### 4.1 `LoginPage.jsx`

```jsx
import AuthVisualPanel from './AuthVisualPanel';
import LoginForm from './LoginForm';

export default function LoginPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] min-h-screen font-body text-ink bg-paper">
      <AuthVisualPanel />
      <div className="flex flex-col justify-center items-center px-6 py-10 md:px-10 md:py-12">
        <LoginForm />
      </div>
    </div>
  );
}
```

---

### 4.2 `AuthVisualPanel.jsx`

```jsx
import FloatingCard from './FloatingCard';
import logoIcon from '../assets/lp-icon.png'; // see Section 9 — Assets

export default function AuthVisualPanel() {
  return (
    <div className="relative overflow-hidden p-6 md:p-11 flex flex-col justify-between bg-auth-panel">

      {/* Decorative watermark */}
      <img
        src={logoIcon}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-10 w-[420px] opacity-[0.06] z-0"
      />

      {/* Wordmark */}
      <div className="relative z-10 flex items-center gap-3">
        <img src={logoIcon} alt="LifePlanner" className="h-9 w-auto" />
        <span className="font-display font-semibold text-xl text-white tracking-[-0.01em]">
          <span className="text-teal">Life</span>Planner
        </span>
      </div>

      {/* Floating cards — see Section 6 for mobile behavior */}
      <div className="relative z-10 hidden md:block flex-1 min-h-[280px] my-9">
        <FloatingCard variant="finance" className="top-[2%] left-[4%] [--card-rotate:-4deg]" />
        <FloatingCard
          variant="tasks"
          className="top-[40%] left-[30%] [--card-rotate:3deg]"
          style={{ animationDelay: '1.1s', animationDuration: '7.5s' }}
        />
        <FloatingCard
          variant="travel"
          className="top-[8%] left-[56%] [--card-rotate:-2deg]"
          style={{ animationDelay: '0.5s', animationDuration: '5.8s' }}
        />
      </div>

      {/* Tagline */}
      <div className="relative z-10">
        <p className="font-label text-[11px] font-semibold tracking-[0.12em] uppercase text-teal mb-2.5">
          Tarefas · Finanças · Viagens
        </p>
        <p className="font-display font-medium text-2xl leading-snug text-white max-w-[340px]">
          Sua vida organizada em uma conversa.
        </p>
      </div>
    </div>
  );
}
```

---

### 4.3 `FloatingCard.jsx`

```jsx
import { WalletIcon, ChecklistIcon, PinIcon, CheckIcon } from './icons';

const CONTENT = {
  finance: {
    label: 'Financeiro',
    badgeClass: 'bg-teal/15 text-teal-dark',
    icon: <WalletIcon />,
    body: (
      <>
        <div className="font-label font-semibold text-lg text-ink">R$ 3.200</div>
        <div className="h-1.5 rounded bg-[#E4EEF2] mt-2.5 overflow-hidden">
          <div className="h-full w-[82%] rounded bg-teal" />
        </div>
        <p className="text-[11.5px] text-ink/65 mt-1.5">82% do orçamento de viagem</p>
      </>
    ),
  },
  tasks: {
    label: 'Tarefas',
    badgeClass: 'bg-navy/10 text-navy',
    icon: <ChecklistIcon />,
    body: (
      <ul className="flex flex-col gap-1.5">
        <TaskItem done>Reservar hotel</TaskItem>
        <TaskItem done>Pagar cartão</TaskItem>
        <TaskItem>Confirmar voo</TaskItem>
      </ul>
    ),
  },
  travel: {
    label: 'Viagens',
    badgeClass: 'bg-navy-light/20 text-navy-light',
    icon: <PinIcon />,
    body: (
      <>
        <div className="flex items-center gap-1 mt-3">
          <Dot active /><Dash /><Dot active /><Dash /><Dot />
        </div>
        <p className="text-[11.5px] text-ink/65 mt-2">Dia 2 de 5 — Lisboa</p>
      </>
    ),
  },
};

// NOTE: card labels/content above stay in pt-BR — this is real on-screen copy, not spec prose.

export default function FloatingCard({ variant, className = '', style }) {
  const c = CONTENT[variant];
  return (
    <div
      className={`absolute w-[216px] bg-paper border border-navy/10 rounded-md p-4 animate-float ${className}`}
      style={style}
    >
      <p className="font-label text-[10.5px] font-semibold tracking-[0.08em] uppercase text-ink/65 mb-2 flex items-center gap-1.5">
        <span className={`w-5 h-5 rounded-[7px] inline-flex items-center justify-center ${c.badgeClass}`}>
          {c.icon}
        </span>
        {c.label}
      </p>
      {c.body}
    </div>
  );
}

function TaskItem({ done, children }) {
  return (
    <li className="flex items-center gap-2 text-[12.5px]">
      <span
        className={`w-[15px] h-[15px] rounded-[5px] flex items-center justify-center flex-shrink-0 ${
          done ? 'bg-navy' : 'border-[1.5px] border-border'
        }`}
      >
        {done && <CheckIcon className="w-2.5 h-2.5 stroke-white stroke-[3]" />}
      </span>
      <span className={done ? 'text-ink/65 line-through' : ''}>{children}</span>
    </li>
  );
}

function Dot({ active }) {
  return (
    <span
      className={`rounded-full flex-shrink-0 ${active ? 'w-[9px] h-[9px] bg-navy' : 'w-[7px] h-[7px] bg-navy-light'}`}
    />
  );
}

function Dash() {
  return (
    <span
      className="flex-1 h-[1.5px]"
      style={{ backgroundImage: 'repeating-linear-gradient(90deg, #DCE6ED 0 4px, transparent 4px 8px)' }}
    />
  );
}
```

---

### 4.4 `LoginForm.jsx`

```jsx
import { useState } from 'react';
import PasswordField from './PasswordField';

export default function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit?.({ email, password, remember });
  }

  return (
    <div className="w-full max-w-[360px]">
      <h1 className="font-display font-semibold text-[32px] tracking-[-0.01em] mb-2.5">
        Bem-vindo de volta
      </h1>
      <p className="text-[14.5px] leading-relaxed text-ink/65 mb-8">
        Continue organizando tarefas, finanças e viagens direto pela conversa no WhatsApp.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-[18px]">
          <label
            htmlFor="email"
            className="block font-label text-[11px] font-semibold tracking-[0.06em] uppercase text-ink/65 mb-1.5"
          >
            E-mail
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@email.com"
            autoComplete="email"
            className="w-full text-[14.5px] px-3.5 py-3 border-[1.5px] border-border rounded-sm bg-white text-ink outline-none transition-colors focus:border-navy focus:ring-[3px] focus:ring-navy/[14%] placeholder:text-[#9FB2C2]"
          />
        </div>

        <div className="mb-[18px]">
          <label
            htmlFor="password"
            className="block font-label text-[11px] font-semibold tracking-[0.06em] uppercase text-ink/65 mb-1.5"
          >
            Senha
          </label>
          <PasswordField value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <div className="flex items-center justify-between mb-[26px]">
          <label className="flex items-center gap-1.5 text-[13.5px] text-ink/65">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-[15px] h-[15px] accent-navy"
            />
            Lembrar de mim
          </label>
          <a href="#" className="text-[13.5px] font-semibold text-navy hover:underline">
            Esqueceu a senha?
          </a>
        </div>

        <button
          type="submit"
          className="w-full py-[13px] rounded-sm bg-teal text-navy-deep font-bold text-[15px] transition-all hover:bg-teal-dark hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-2"
        >
          Entrar
        </button>
      </form>

      <p className="text-center text-[13.5px] text-ink/65 mt-6">
        Não tem conta?{' '}
        <a href="#" className="text-navy font-bold hover:underline">
          Criar conta
        </a>
      </p>
    </div>
  );
}
```

> Removed from the original wireframe: the "ou continue com" divider + Google/Apple buttons, per the explicit decision made in the design conversation.

---

### 4.5 `PasswordField.jsx`

```jsx
import { useState } from 'react';
import { EyeIcon, EyeOffIcon } from './icons';

export default function PasswordField({ id = 'password', value, onChange, placeholder = 'Sua senha' }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete="current-password"
        className="w-full text-[14.5px] px-3.5 py-3 pr-[42px] border-[1.5px] border-border rounded-sm bg-white text-ink outline-none transition-colors focus:border-navy focus:ring-[3px] focus:ring-navy/[14%] placeholder:text-[#9FB2C2]"
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy focus-visible:rounded"
      >
        {visible ? <EyeOffIcon /> : <EyeIcon />}
      </button>
    </div>
  );
}
```

> `aria-label` values stay in pt-BR ("Mostrar senha" / "Ocultar senha") since that's what a Portuguese-speaking screen reader user needs to hear.

---

### 4.6 `icons.jsx` (shared)

```jsx
export const WalletIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="6" width="20" height="14" rx="3" />
    <path d="M2 10h20" />
    <circle cx="17" cy="14" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const ChecklistIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="3" width="16" height="18" rx="3" />
    <path d="M9 12l2.2 2.2L16 9.5" />
  </svg>
);

export const PinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 21s7-6.2 7-11.5A7 7 0 1 0 5 9.5C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2" fill="currentColor" stroke="none" />
  </svg>
);

export const CheckIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor">
    <path d="M5 12l4 4 10-10" />
  </svg>
);

export const EyeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const EyeOffIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d="M2 12s4-7 10-7c1.9 0 3.6.5 5 1.3M22 12s-4 7-10 7c-1.9 0-3.6-.5-5-1.3M4 4l16 16" />
  </svg>
);
```

---

## 5. Copy (pt-BR on-screen content)

Kept identical to the approved wireframe, for traceability. These strings are the real product copy — do not translate them into English in the implementation.

| Element | Text |
|---|---|
| Eyebrow (visual panel) | Tarefas · Finanças · Viagens |
| Tagline | Sua vida organizada em uma conversa. |
| Form heading | Bem-vindo de volta |
| Form subtext | Continue organizando tarefas, finanças e viagens direto pela conversa no WhatsApp. |
| Email label | E-mail / placeholder: voce@email.com |
| Password label | Senha / placeholder: Sua senha |
| Checkbox | Lembrar de mim |
| Link | Esqueceu a senha? |
| CTA | Entrar |
| Footer | Não tem conta? Criar conta |
| Brand (panel footer) | LifePlanner — um produto Bird |

---

## 6. Responsiveness

- Main grid: `grid-cols-1 md:grid-cols-[1.3fr_1fr]` — collapses at `md` (768px), not at 900px like the original HTML wireframe.
- **Intentional divergence from the wireframe:** in the HTML version, floating cards were kept on mobile via `transform: scale(0.82)` over percentage-based absolute positioning. That's an acceptable hack for a static page, but it's fragile in production (absolute positioning by % + scale behaves unpredictably across real, variable viewport widths). **Recommendation applied in this spec:** hide the `cards-stage` entirely below `md` (`hidden md:block`), prioritizing the form above the fold on mobile. If you want to keep some visual proof on mobile, a more robust alternative would be a single static (non-floating) card above the form, rather than replicating the scaled-down absolute layout. **This is a behavior change from the wireframe — flag it if you'd rather keep the cards visible on mobile in some form.**
- The duplicated `form-logo` (wordmark repeated inside the form) from the HTML wireframe doesn't exist in this spec either, since it only appeared there when the dark panel disappeared on mobile. Since the mobile pattern changed here (the visual panel stays visible, just without the cards), the panel's wordmark already covers that need — no duplication required.

---

## 7. Motion

- `animate-float`: ±14px translateY, 6.5s ease-in-out infinite (default); each `FloatingCard` overrides `animationDelay`/`animationDuration` via `style` to desync the 3 cards, replicating the wireframe.
- Fixed rotation per card via `--card-rotate` (see technical note in Section 2).
- CTA hover: `hover:-translate-y-0.5` (2px) + color swap `teal` → `teal-dark`.
- Reduced motion: add `motion-reduce:animate-none` to `FloatingCard` (Tailwind already exposes this variant natively, no extra plugin needed):
  ```jsx
  className={`... animate-float motion-reduce:animate-none ${className}`}
  ```

---

## 8. Accessibility

- Every `<input>` has an associated `<label htmlFor>`.
- Password toggle: dynamic `aria-label` ("Mostrar senha" / "Ocultar senha"), visible focus via `focus-visible:outline`.
- CTA and links have a visible focus state (`focus-visible:outline-navy`).
- **Contrast — audited in the design conversation (WCAG relative-luminance calculation, not a visual estimate):**

  | Pair | Contrast | Result |
  |---|---|---|
  | Teal `#22C7C4` on navy-deep `#081D33` | 8.13:1 | ✅ AAA |
  | White on navy-deep | 17.02:1 | ✅ AAA |
  | Navy-deep on teal (CTA text) | 8.13:1 | ✅ AAA |
  | Ink on paper (body text) | 14.24:1 | ✅ AAA |
  | Navy on paper (links) | 11.70:1 | ✅ AAA |
  | **Ink/60 on paper (secondary text)** | **4.03:1** | ❌ Fails AA (needs 4.5:1) |

  The `ink/60` opacity used in the original HTML wireframe for subtext and labels **falls short of the AA minimum for normal-size text**. Fixed in this spec to **`ink/65`** (4.78:1, passes AA) across all secondary text — already applied in the snippets above.

---

## 9. Required assets

- **Brand icon (`lp-icon.png`):** the attached file (`lp-icon-transparent.png`) was generated during the design conversation by programmatically removing the black background from the original PNG you sent (chroma key, not the original production file). It works as a development placeholder, but **I'd recommend asking whoever made the logo for a native SVG or true-transparency PNG export**, so production doesn't depend on an automated cutout.
- **Fonts:** Fraunces, Inter, Space Grotesk via Google Fonts (link in Section 2) — or self-hosted, if performance/CSP requires it.

---

## 10. Open items

- [ ] Navy/Teal palette not yet confirmed for the rest of the product (landing page, Base44) — scoped locally to this component only.
- [ ] "LifePlanner" (one word, from this logo) vs. "Life Planner" (two words, used in earlier project docs) — not standardized.
- [ ] Social login (Google/Apple): removed per explicit decision; if reintroduced later, needs another design round + a decision on real integration vs. placeholder.
- [ ] Authentication logic (API call, error handling, loading state for the "Entrar" button) is out of scope for this spec — UI/component specification only.
- [ ] Floating cards hidden on mobile — validate whether this simplification is acceptable or whether you'd prefer an alternative (see Section 6).
- [ ] Icon asset is a script-generated placeholder — pending the official production file.

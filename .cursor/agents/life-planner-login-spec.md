# Life Planner — Especificação: Tela de Login (React + Tailwind)

> Baseado no wireframe `life-planner-login.html` (referência visual aprovada). Este documento traduz esse wireframe em componentes React + Tailwind CSS, com as decisões confirmadas nesta conversa.

**Decisões travadas para este spec:**
| Decisão | Valor |
|---|---|
| Paleta | Navy + Teal (extraída da logo nova) |
| Estilização | Tailwind CSS |
| Autenticação social | Removida (sem Google/Apple) |
| Arquitetura | Componentes separados (`AuthVisualPanel`, `FloatingCard`, `LoginForm`, `PasswordField`) |
| Breakpoint mobile | Padrão Tailwind (`md:` = 768px) — diverge do wireframe original, que usava 900px customizado |
| Conteúdo | Especificação + JSX pronto para colar |

⚠️ **Pendência não resolvida** (fora do escopo desta decisão, mas relevante): a paleta Navy/Teal é definitiva **apenas para este componente**. O restante do produto (landing page, app no Base44) ainda usa roxo `#7C3AED` + âmbar `#F59E0B`. Não propaguei essa mudança para os outros artefatos — avise quando isso for decidido de forma abrangente.

---

## 1. Visão geral

Tela de login do Life Planner (WhatsApp-first life manager). Layout split-screen: painel visual à esquerda (marca + prova social ambiente dos 3 módulos) e formulário de autenticação à direita.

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
        display: ['Fraunces', 'serif'],        // títulos
        body: ['Inter', 'sans-serif'],          // corpo
        label: ['"Space Grotesk"', 'sans-serif'], // eyebrows/labels/dados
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

**Fontes** — adicionar no `<head>` (ou via `next/font`/`@font-face` self-hosted, se preferirem não depender do Google Fonts CDN):
```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600&display=swap" rel="stylesheet">
```

**Nota técnica sobre `--card-rotate`:** cada `FloatingCard` tem uma rotação fixa própria. Como a animação `float` e uma classe estática `rotate-*` do Tailwind disputariam a mesma propriedade `transform` (a keyframe sobrescreveria a rotação), a rotação é passada como custom property via arbitrary value (`[--card-rotate:-4deg]`) e lida dentro do próprio keyframe. Isso evita o bug comum de "a rotação some quando a animação começa".

---

## 3. Árvore de componentes

```
<LoginPage>
 ├── <AuthVisualPanel>
 │     ├── <FloatingCard variant="finance" />
 │     ├── <FloatingCard variant="tasks" />
 │     └── <FloatingCard variant="travel" />
 └── <LoginForm>
       └── <PasswordField />
```

Ícones ficam em um arquivo compartilhado `icons.jsx` (seção 4.5).

---

## 4. Especificação dos componentes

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
import logoIcon from '../assets/lp-icon.png'; // ver Seção 9 — Assets

export default function AuthVisualPanel() {
  return (
    <div className="relative overflow-hidden p-6 md:p-11 flex flex-col justify-between bg-auth-panel">

      {/* Marca d'água decorativa */}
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

      {/* Cards flutuantes — ver Seção 6 sobre o comportamento em mobile */}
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

> Removido do wireframe original: divisor "ou continue com" + botões Google/Apple, por decisão explícita nesta conversa.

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

---

### 4.6 `icons.jsx` (compartilhado)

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

## 5. Copy (conteúdo em pt-BR)

Mantido idêntico ao wireframe aprovado, para rastreabilidade:

| Elemento | Texto |
|---|---|
| Eyebrow (painel visual) | Tarefas · Finanças · Viagens |
| Tagline | Sua vida organizada em uma conversa. |
| Heading do formulário | Bem-vindo de volta |
| Subtext do formulário | Continue organizando tarefas, finanças e viagens direto pela conversa no WhatsApp. |
| Label e-mail | E-mail / placeholder: voce@email.com |
| Label senha | Senha / placeholder: Sua senha |
| Checkbox | Lembrar de mim |
| Link | Esqueceu a senha? |
| CTA | Entrar |
| Rodapé | Não tem conta? Criar conta |
| Marca (rodapé do painel) | LifePlanner — um produto Bird |

---

## 6. Responsividade

- Grid principal: `grid-cols-1 md:grid-cols-[1.3fr_1fr]` — colapsa em `md` (768px), não em 900px como no wireframe HTML original.
- **Divergência proposital do wireframe:** no HTML, os cards flutuantes eram mantidos no mobile via `transform: scale(0.82)` sobre posicionamento absoluto em porcentagem. Isso é um hack aceitável para uma página estática, mas é frágil em produção (posicionamento absoluto por % + scale se comporta de forma imprevisível em larguras variáveis de viewport real). **Recomendação aplicada neste spec:** ocultar `cards-stage` inteiramente abaixo de `md` (`hidden md:block`), priorizando o formulário acima da dobra no mobile. Se quiserem manter alguma prova visual no mobile, uma alternativa mais robusta seria trocar para 1 card estático (não flutuante) acima do formulário, em vez de replicar o layout absoluto reduzido. **Isso é uma mudança de comportamento em relação ao wireframe — avise se preferem manter os cards visíveis no mobile de alguma forma.**
- `form-logo` (wordmark duplicado dentro do formulário) também não existe neste spec, pois o wireframe HTML só o exibia em mobile (quando o painel escuro desaparecia). Como o padrão de mobile mudou (painel visual agora fica visível, só sem os cards), o wordmark do painel continua presente e cobre essa necessidade — não há duplicação.

---

## 7. Motion

- `animate-float`: translateY ±14px, 6.5s ease-in-out infinite (padrão); cada `FloatingCard` sobrescreve `animationDelay`/`animationDuration` via `style` para dessincronizar os 3 cards, replicando o wireframe.
- Rotação fixa por card via `--card-rotate` (ver nota técnica na Seção 2).
- Hover do CTA: `hover:-translate-y-0.5` (2px) + troca de cor `teal` → `teal-dark`.
- Redução de movimento: adicionar `motion-reduce:animate-none` em `FloatingCard` (Tailwind já expõe esse variant nativamente, sem plugin extra):
  ```jsx
  className={`... animate-float motion-reduce:animate-none ${className}`}
  ```

---

## 8. Acessibilidade

- Todo `<input>` tem `<label htmlFor>` associado.
- Toggle de senha: `aria-label` dinâmico ("Mostrar senha" / "Ocultar senha"), foco visível via `focus-visible:outline`.
- CTA e links têm estado de foco visível (`focus-visible:outline-navy`).
- **Contraste — auditado nesta conversa (cálculo de luminância relativa/WCAG, não estimativa visual):**

  | Par | Contraste | Resultado |
  |---|---|---|
  | Teal `#22C7C4` sobre navy-deep `#081D33` | 8.13:1 | ✅ AAA |
  | Branco sobre navy-deep | 17.02:1 | ✅ AAA |
  | Navy-deep sobre teal (texto do CTA) | 8.13:1 | ✅ AAA |
  | Ink sobre paper (texto principal) | 14.24:1 | ✅ AAA |
  | Navy sobre paper (links) | 11.70:1 | ✅ AAA |
  | **Ink/60 sobre paper (texto secundário)** | **4.03:1** | ❌ Falha AA (mínimo 4.5:1) |

  A opacidade `ink/60`, usada no wireframe HTML original para subtextos e labels, **fica abaixo do mínimo AA para texto normal**. Corrigido neste spec para **`ink/65`** (4.78:1, passa AA) em todos os textos secundários — já aplicado nos snippets acima.

---

## 9. Assets necessários

- **Ícone da marca (`lp-icon.png`):** o arquivo em anexo (`lp-icon-transparent.png`) foi gerado nesta conversa removendo programaticamente o fundo preto do PNG original que vocês enviaram (chroma key, não é o arquivo de produção original). Funciona como placeholder de desenvolvimento, mas **recomendo pedir ao time que fez a logo um export nativo em SVG ou PNG com transparência real**, para não depender de um recorte automático em produção.
- **Fontes:** Fraunces, Inter, Space Grotesk via Google Fonts (link na Seção 2) — ou self-hosted, se performance/CSP exigir.

---

## 10. Itens em aberto

- [ ] Paleta Navy/Teal ainda não confirmada para o restante do produto (landing page, Base44) — spec local a este componente.
- [ ] "LifePlanner" (uma palavra, desta logo) vs. "Life Planner" (dois nomes, usado em documentos anteriores do projeto) — não padronizado.
- [ ] Login social (Google/Apple): removido por decisão explícita; se for reintroduzido depois, precisa de nova rodada de design + decisão sobre integração real vs. placeholder.
- [ ] Lógica de autenticação (chamada de API, tratamento de erro, loading state do botão "Entrar") não faz parte deste spec — é especificação de UI/componentes apenas.
- [ ] Cards flutuantes ocultos no mobile — validar se essa simplificação é aceitável ou se preferem uma alternativa (ver Seção 6).
- [ ] Asset de ícone é um placeholder gerado por script — pendente arquivo de produção oficial.

# Git Workflow — Life Planner

Guia técnico para criar branches, seguir padrões de nomenclatura e manter sincronização com a branch de desenvolvimento.

---

## 1. Antes de Criar Uma Nova Branch

### Passo 1.1: Sincronize o repositório local

Sempre que for criar uma branch, comece com um `pull` limpo da branch de desenvolvimento remota:

```bash
git pull origin develop --no-rebase
```

**Por quê?**
- `--no-rebase` evita conflitos de histórico e mantém as ramificações limpas
- Garante que sua branch local está sincronizada com a versão mais recente de `develop` no servidor

---

## 2. Criando uma Nova Branch

### Passo 2.1: Selecione a branch de desenvolvimento remota

O sistema vai pedir para você escolher a branch de origem. **Sempre selecione a branch de desenvolvimento remota** (`origin/develop`):

```bash
git checkout -b nome-da-branch origin/develop
```

Ou, se estiver usando uma interface gráfica (Git GUI, GitHub Desktop, etc.), na hora de criar a branch:
- **De quê?** → Selecione `origin/develop` (remota)
- **Não** `develop` local, **não** `main`

### Passo 2.2: Nomenclatura de branches

Siga este padrão para nomear a branch:

```
[tipo]/[descrição-em-kebab-case]
```

**Tipos permitidos:**

| Tipo | Uso | Exemplo |
|------|-----|---------|
| `feature/` | Nova funcionalidade no Life Planner | `feature/landing-page-hero` |
| `fix/` | Correção de bug | `fix/chat-animation-glitch` |
| `refactor/` | Refatoração de código existente | `refactor/motion-system` |
| `docs/` | Documentação ou comentários | `docs/setup-instructions` |
| `chore/` | Tarefas (limpeza, deps, build) | `chore/update-dependencies` |

**Exemplos de branches do Life Planner:**

```bash
# Feature nova
git checkout -b feature/landing-page-modules origin/develop

# Correção de bug
git checkout -b fix/whatsapp-conversation-animation origin/develop

# Refactor de estilos
git checkout -b refactor/color-palette-standardization origin/develop
```

**Regras:**
- Use **kebab-case** (hífens, sem espaços)
- Seja **descritivo mas conciso** (máx. 50 caracteres recomendado)
- Use **minúsculas** sempre
- Evite números soltos (use só se forem issue IDs: `feature/fix-#123`)

---

## 3. Trabalhando na Branch

### Passo 3.1: Commit com padrão consistente

Escreva mensagens de commit descritivas:

```bash
git commit -m "feat: add hero section with animated WhatsApp mockup"
git commit -m "fix: correct purple color hex to #7C3AED"
git commit -m "refactor: extract motion system into separate CSS module"
```

**Padrão recomendado (Conventional Commits):**
- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `refactor:` Refatoração sem mudança de comportamento
- `docs:` Documentação
- `chore:` Tarefas auxiliares
- `style:` Formatação/estilo (sem mudança lógica)

### Passo 3.2: Push da branch para o repositório remoto

```bash
git push origin nome-da-branch
```

---

## 4. Abrindo uma Pull Request (PR)

### Passo 4.1: Nome do PR

**Use o mesmo nome (ou variante clara) da branch:**

```
✅ Correto:
  Branch: feature/landing-page-modules
  PR Title: "Add landing page module cards with animations"

✅ Correto:
  Branch: fix/whatsapp-conversation-animation
  PR Title: "Fix stagger animation in WhatsApp mockup"

❌ Evitar:
  Branch: feature/updates
  PR Title: "WIP"  ← muito vago
```

### Passo 4.2: Merge sempre para `develop`

Quando abrir o PR:
- **Base (destino):** `develop`
- **Compare (origem):** sua `feature/*`, `fix/*`, etc.

**Nunca** faça merge direto em `main` — `develop` é a branch de trabalho.

---

## 5. Padrão de Nomenclatura de Merges

Quando sua branch for mergeada para `develop`:
- Use o título do PR como nome do merge
- Mantenha o `[tipo]/` no histórico se possível (Git preserva automaticamente)
- O histórico final ficará assim:

```
commit abc1234 feat: add landing page module cards
commit def5678 fix: correct purple color hex
commit ghi9012 refactor: extract motion system
commit jkl3456 chore: update project dependencies
```

---

## Checklist Antes de Abrir um PR

- [ ] Branch criada a partir de `origin/develop` (não de `main` ou local)
- [ ] Fiz `git pull origin develop --no-rebase` antes de começar
- [ ] Nomeei a branch com padrão `[tipo]/[descrição]`
- [ ] Fiz commits com mensagens claras (Conventional Commits)
- [ ] Branch foi enviada com `git push origin nome-da-branch`
- [ ] PR está aberto **para `develop`** (não `main`)
- [ ] Título do PR é claro e corresponde à branch
- [ ] Código segue a paleta oficial: `#7C3AED` (roxo) + `#F59E0B` (âmbar)

---

## Exemplo Completo: Workflow Real

```bash
# 1. Sincronize develop
git pull origin develop --no-rebase

# 2. Crie a branch a partir de origin/develop
git checkout -b feature/landing-page-hero origin/develop

# 3. Faça suas mudanças
# ... edit files ...
git add .
git commit -m "feat: add hero section with headline and CTA"

# 4. Push para o servidor
git push origin feature/landing-page-hero

# 5. Abra um PR no GitHub:
#    Base: develop
#    Compare: feature/landing-page-hero
#    Title: "feat: Add hero section with WhatsApp mockup animation"

# 6. Após review e aprovação, click em "Merge"
#    (GitHub preservará o título e histórico)
```

---

## Dúvidas Frequentes

**P: Posso criar a branch a partir de `main` em vez de `develop`?**  
R: Não. `develop` é a branch de trabalho. `main` deve refletir apenas produção estável.

**P: E se eu já criei a branch errado?**  
R: Não problem:
```bash
git reset --hard origin/develop
git checkout -b feature/correct-name origin/develop
```

**P: Como mesclar mudanças de `develop` durante o desenvolvimento?**  
R: Se `develop` avançou enquanto você trabalha:
```bash
git fetch origin
git rebase origin/develop
# ou (se preferir manter histórico):
git merge origin/develop
```

**P: Posso renomear uma branch já criada?**  
R: Sim:
```bash
git branch -m nome-antigo nome-novo
git push origin nome-novo
git push origin --delete nome-antigo
```

---

## Recursos Úteis

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Branching Model (Git Flow)](https://nvie.com/posts/a-successful-git-branching-model/)
- GitHub/GitLab Pull Request Documentation

---

**Mantido por:** Time de Desenvolvimento — Bird × Life Planner  
**Última atualização:** agosto 2026

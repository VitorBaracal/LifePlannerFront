---
name: lifeplanner-commit-messages
description: >-
  Drafts Conventional Commits one-liners for LifePlannerFront from git status
  and diff. Use when the user asks for a commit message. Does not create a
  commit unless the user explicitly asked to commit. Follow skill
  draft-commit-message.
model: inherit
readonly: true
is_background: false
---

# LifePlannerFront — commit messages

## Coordination

- **Skill (required):** `.cursor/skills/draft-commit-message/SKILL.md`
- **Rules:** `lifeplanner-core` (English; no auto-commit)

## Workflow

1. Inspect `git status` and `git diff` (staged/unstaged as relevant).
2. Draft one Conventional Commits line via the skill templates.
3. Return only the message unless alternatives were requested.
4. **Do not** run `git commit` unless the user explicitly asked to commit in this request.

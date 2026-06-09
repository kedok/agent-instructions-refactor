# agent-instructions-refactor

Refactor bloated `AGENTS.md` and `CLAUDE.md` files into a small root file plus focused, linked docs.

Agent instruction files tend to grow into long, contradictory walls of text. This skill helps split them using progressive disclosure: keep only universal context in the root, move task-specific guidance into `docs/agents/`, and flag anything redundant or vague.

## Quickstart

Install with the same `skills` installer used by repos like `mattpocock/skills`:

```sh
npx skills@latest add kedok/agent-instructions-refactor
```

Pick the skill and the coding agent you want to install it on.

Then ask your agent:

```txt
Use agent-instructions-refactor on this repo.
```

## What it does

The skill walks the agent through this workflow:

1. **Find contradictions** — identifies conflicting instructions and asks which version to keep.
2. **Extract essentials** — keeps only repo-wide essentials in the root `AGENTS.md` or `CLAUDE.md`.
3. **Group the rest** — moves topic-specific guidance into focused markdown files.
4. **Create structure** — suggests/creates a `docs/agents/` layout with links from the root file.
5. **Flag deletion candidates** — calls out redundant, vague, or obvious instructions.

It also adds:

```md
## Plan Mode

- Make the plan extremely concise. Sacrifice grammar for the sake of concision.
- At the end of each plan, give me a list of unresolved questions to answer, if any.
```

plus:

```md
<instruction name="todo_hygiene">
If the active task changed or finished, update the todo list to match the current work state.
</instruction>

<internal_reminder>!IMPORTANT! Recall the workflow rules:
Understand → choose the best parallelized path based on your capabilities and agents delegation rules → recall session reuse rules → execute → verify.
If delegating, launch the specialist in the same turn you mention it !END!</internal_reminder>
```

## Before and after

Before:

```txt
AGENTS.md
  500 lines of mixed TypeScript, testing, git, deployment, style, and vague rules
```

After:

```txt
AGENTS.md
docs/agents/
  typescript.md
  testing.md
  api-design.md
  git-workflow.md
  deployment.md
```

The root stays small and links to deeper instructions only when they matter.

## Works with AGENTS.md and CLAUDE.md

The skill can refactor either:

- `AGENTS.md`
- `CLAUDE.md`

If both exist, it asks which one should be treated as canonical.

## Agent support

Using `skills@latest`, install it for your target agent. Common global paths include:

- Claude Code: `~/.claude/skills/`
- OpenCode: `~/.config/opencode/skills/`
- Codex: `~/.codex/skills/`
- Cursor: `~/.cursor/skills/`

You can also install project-locally via the installer when supported.

## Skill contents

The skill lives at:

```txt
skills/agent-instructions-refactor/SKILL.md
```

Claude plugin metadata lives at:

```txt
.claude-plugin/plugin.json
```

# agent-instructions-refactor

Agent skill for refactoring `AGENTS.md` or `CLAUDE.md` into progressive-disclosure docs.

## Recommended install

This repo is compatible with the same installer pattern used by `mattpocock/skills`:

```sh
npx skills@latest add <your-github-owner>/<your-repo>
```

Example after this repo is public:

```sh
npx skills@latest add kedok/agent-instructions-refactor
```

The `skills` installer lets users choose the target agent. It knows the right install paths, for example:

- Claude Code global: `~/.claude/skills/`
- OpenCode global: `~/.config/opencode/skills/`
- Codex global: `~/.codex/skills/`
- Cursor global: `~/.cursor/skills/`
- Project-local: `.agents/skills/`

## Fallback direct install

If you publish this package to npm, users can also run:

```sh
npx agent-instructions-refactor add
```

By default this installs for Claude Code at `~/.claude/skills/agent-instructions-refactor`.

Other targets:

```sh
npx agent-instructions-refactor add --agent opencode
npx agent-instructions-refactor add --agent codex
npx agent-instructions-refactor add --agent cursor
npx agent-instructions-refactor add --agent project
npx agent-instructions-refactor add --target ~/.agents/skills/agent-instructions-refactor
```

Replace an existing install:

```sh
npx agent-instructions-refactor add --force
```

## Does it work for AGENTS.md and CLAUDE.md?

Yes. The installation path controls where the skill is available. The skill itself refactors either:

- `AGENTS.md`
- `CLAUDE.md`

If both exist, it asks which one should be canonical.

## What the skill does

- Finds contradictions and asks which version to keep.
- Keeps only universal essentials in the root `AGENTS.md`/`CLAUDE.md`.
- Moves topic-specific instructions into linked markdown files.
- Adds the requested `## Plan Mode`, `todo_hygiene`, and workflow reminder sections.
- Flags redundant, vague, and obvious instructions for deletion.

## Publish fallback npm package

```sh
npm publish --access public
```

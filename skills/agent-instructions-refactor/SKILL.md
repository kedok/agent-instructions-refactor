---
name: agent-instructions-refactor
description: Refactors AGENTS.md or CLAUDE.md into a progressive-disclosure structure with a minimal root file and linked topic files. Use when the user asks to clean up, restructure, modularize, split, or progressively disclose agent instructions, AGENTS.md, or CLAUDE.md.
---

# Agents Progressive Disclosure

Refactor agent instruction files so the root stays small and every linked file is task-specific.

## Workflow

1. Locate instruction files:
   - Prefer `AGENTS.md`.
   - Also support `CLAUDE.md`.
   - If both exist, inspect both and ask which should be canonical unless the user already specified one.

2. Find contradictions before editing:
   - Identify conflicting instructions.
   - For each contradiction, ask which version to keep.
   - Do not resolve contradictions silently.

3. Extract root essentials only:
   - One-sentence project description.
   - Package manager, only if not npm.
   - Non-standard build/typecheck/test commands.
   - Instructions truly relevant to every single task.
   - A short index of markdown links to detailed instruction files.

4. Add this to the root instruction file:

   ```md
   ## Plan Mode

   - Make the plan extremely concise. Sacrifice grammar for the sake of concision.
   - At the end of each plan, give me a list of unresolved questions to answer, if any.

   <instruction name="todo_hygiene">
   If the active task changed or finished, update the todo list to match the current work state.
   </instruction>

   <internal_reminder>!IMPORTANT! Recall the workflow rules:
   Understand → choose the best parallelized path based on your capabilities and agents delegation rules → recall session reuse rules → execute → verify.
   If delegating, launch the specialist in the same turn you mention it !END!</internal_reminder>
   ```

5. Group everything else into focused files:
   - Use logical categories such as `typescript.md`, `testing.md`, `api-design.md`, `git-workflow.md`, `ui.md`, `database.md`, or `deployment.md`.
   - Put files under `docs/agents/` unless the repo already has a clear agent-docs location.
   - Keep each file scoped to one topic.
   - Prefer actionable rules over broad advice.

6. Flag deletion candidates:
   - Redundant instructions the agent already knows.
   - Vague instructions that cannot be acted on.
   - Obvious instructions like “write clean code”.
   - Duplicates created by splitting files.

7. Present changes for review:
   - List contradictions and user choices.
   - Show final root file structure.
   - Show created topic files.
   - Show deletion candidates.

## Root file template

```md
# AGENTS.md

[One-sentence project description.]

## Essentials

- Package manager: pnpm/yarn/bun. [Only include if not npm]
- Build: `[command]`. [Only if non-standard]
- Typecheck: `[command]`. [Only if non-standard]

## Plan Mode

- Make the plan extremely concise. Sacrifice grammar for the sake of concision.
- At the end of each plan, give me a list of unresolved questions to answer, if any.

<instruction name="todo_hygiene">
If the active task changed or finished, update the todo list to match the current work state.
</instruction>

<internal_reminder>!IMPORTANT! Recall the workflow rules:
Understand → choose the best parallelized path based on your capabilities and agents delegation rules → recall session reuse rules → execute → verify.
If delegating, launch the specialist in the same turn you mention it !END!</internal_reminder>

## More instructions

- [TypeScript conventions](docs/agents/typescript.md)
- [Testing patterns](docs/agents/testing.md)
- [API design](docs/agents/api-design.md)
- [Git workflow](docs/agents/git-workflow.md)
```

## Editing rules

- Ask before deleting content unless the user explicitly allowed deletion.
- Preserve project-specific commands and domain language.
- Do not create generic guidance files with no project-specific content.
- If an instruction applies to only one tool, framework, or folder, move it out of the root.
- Keep the root readable in under one screen when possible.

#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const skillName = "agent-instructions-refactor";
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const source = join(root, "skills", skillName);
const home = process.env.HOME || process.env.USERPROFILE;
const args = process.argv.slice(2);
const command = args[0];
const dryRun = args.includes("--dry-run");
const force = args.includes("--force");

function option(name, fallback) {
  const exact = args.find((arg) => arg.startsWith(`${name}=`));
  if (exact) return exact.slice(name.length + 1);

  const index = args.indexOf(name);
  if (index >= 0 && args[index + 1] && !args[index + 1].startsWith("--")) {
    return args[index + 1];
  }

  return fallback;
}

function targetForAgent(agent) {
  if (!home && agent !== "project") throw new Error("Cannot find HOME/USERPROFILE.");

  const targets = {
    claude: join(home || "", ".claude", "skills", skillName),
    opencode: join(home || "", ".config", "opencode", "skills", skillName),
    codex: join(home || "", ".codex", "skills", skillName),
    cursor: join(home || "", ".cursor", "skills", skillName),
    project: join(process.cwd(), ".agents", "skills", skillName),
    agents: join(home || "", ".agents", "skills", skillName),
  };

  if (!targets[agent]) {
    throw new Error(`Unknown agent "${agent}". Use claude, opencode, codex, cursor, project, or agents.`);
  }

  return targets[agent];
}

const agent = option("--agent", "claude");
const target = option("--target", targetForAgent(agent));

function help() {
  console.log(`Usage:
  npx agent-instructions-refactor add [--agent claude|opencode|codex|cursor|project|agents] [--target <path>] [--force] [--dry-run]

Recommended universal installer, like mattpocock/skills:
  npx skills@latest add <your-github-owner>/<your-repo>

Fallback direct installer defaults to Claude Code:
  ${targetForAgent("claude")}

Agent targets:
  claude    ~/.claude/skills/${skillName}
  opencode  ~/.config/opencode/skills/${skillName}
  codex     ~/.codex/skills/${skillName}
  cursor    ~/.cursor/skills/${skillName}
  project   ./.agents/skills/${skillName}
  agents    ~/.agents/skills/${skillName}

Options:
  --agent    Install to a known agent target. Default: claude
  --target   Install to an explicit directory
  --force    Replace an existing installed copy
  --dry-run  Show what would happen without writing files`);
}

function copyDir(from, to) {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dst);
    else copyFileSync(src, dst);
  }
}

if (!command || command === "--help" || command === "-h") {
  help();
  process.exit(0);
}

if (command !== "add") {
  console.error(`Unknown command: ${command}`);
  help();
  process.exit(1);
}

if (dryRun) {
  console.log(`Would install ${source} -> ${target}`);
  process.exit(0);
}

if (existsSync(target)) {
  if (!force) {
    console.error(`Skill already exists: ${target}\nRun again with --force to replace it.`);
    process.exit(1);
  }
  rmSync(target, { recursive: true, force: true });
}

copyDir(source, target);
console.log(`Installed ${skillName} skill to ${target}`);
console.log("Restart your agent session if it does not appear immediately.");

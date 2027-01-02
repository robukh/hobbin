// The OpenCode plugin registers what it ships. Run: node tests/opencode.test.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import plugin from "../opencode/plugin.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));

let failed = 0;
const expect = (label, ok) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}`);
  if (!ok) failed++;
};

// a stand-in for OpenCode's plugin context
const skills = [];
const commands = [];
const prompts = [];
await plugin.setup({
  skill: { transform: async (fn) => fn({ add: (s) => skills.push(s) }) },
  command: { transform: async (fn) => fn({ add: (c) => commands.push(c) }) },
  session: { prompt: async (p) => prompts.push(p) },
});

const [skill] = skills;
expect("registers the hobbin skill", skills.length === 1 && skill.id === "hobbin" && existsSync(skill.path));
expect("the skill has a one-line description", skill.description.startsWith("Helps any agent") && !skill.description.includes("\n"));
expect("the skill content has no frontmatter", /^\s*# Hobbin/.test(skill.content));

const [command] = commands;
expect("registers the /hobbin command", commands.length === 1 && command.name === "hobbin");
await command.execute({ sessionID: "s", prompt: { text: " sync --tokens " }, delivery: "queue" });
await command.execute({ sessionID: "s", prompt: { text: "" } });
expect("the command passes the arguments on", prompts[0].sessionID === "s" && prompts[0].delivery === "queue" && prompts[0].text.endsWith("using these arguments: sync --tokens."));
expect("the command works without arguments", prompts[1].text.endsWith("with no arguments."));

const pkg = json("package.json");
expect("package.json has the plugin's version", pkg.version === json(".claude-plugin/plugin.json").version);
expect("package.json exports the plugin", existsSync(join(root, pkg.exports["."])));
expect("the package has no dependencies", !pkg.dependencies && !pkg.devDependencies && !pkg.scripts);

console.log(failed ? `\n${failed} check(s) failed` : "\nAll OpenCode checks passed");
process.exit(failed ? 1 : 0);

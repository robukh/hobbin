// The OpenCode 2 plugin: `opencode plugin add github:robukh/hobbin#main`.
// It registers the skill folder as it is and a /hobbin command. It has no dependencies.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const skill = fileURLToPath(new URL("../skills/hobbin/SKILL.md", import.meta.url));

export default {
  id: "hobbin",
  async setup(ctx) {
    const [, front, content] = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(readFileSync(skill, "utf8"));
    const description = /^description: >\r?\n((?:  .*\r?\n)+)/m.exec(`${front}\n`)[1].replace(/\s+/g, " ").trim();

    await ctx.skill.transform((editor) => {
      editor.add({ id: "hobbin", name: "hobbin", description, path: skill, content });
    });

    await ctx.command.transform((editor) => {
      editor.add({
        name: "hobbin",
        description: "Run a Hobbin workflow (setup, design, sync, build-library, design-md, audit, update-guide)",
        execute: async ({ sessionID, prompt, delivery }) => {
          const args = prompt?.text?.trim();
          await ctx.session.prompt({
            ...prompt,
            sessionID,
            delivery,
            text: `Load the \`hobbin\` skill, then follow its workflow router ${args ? `using these arguments: ${args}` : "with no arguments"}.`,
          });
        },
      });
    });
  },
};

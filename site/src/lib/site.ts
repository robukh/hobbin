export const REPO = "https://github.com/robukh/hobbin";
export const NAV = [
  { label: "Evals", href: "/evals/" },
  { label: "Changelog", href: "/changelog/" },
  { label: "GitHub", href: REPO },
];
// What to paste into a coding agent. The README's Install section holds the commands it follows.
export const PROMPT =
  "Install the Hobbin design skill from github.com/robukh/hobbin. Follow the Install section of its README for the agent you are, then tell me if I need to restart.";
// Terminal commands, one per line. Pasting all lines of a tab at once also works.
export const INSTALL = [
  { id: "claude", label: "Claude Code", short: "Claude", commands: ["claude plugin marketplace add robukh/hobbin", "claude plugin install hobbin@hobbin"] },
  { id: "codex", label: "Codex", short: "Codex", commands: ["codex plugin marketplace add robukh/hobbin", "codex plugin add hobbin@hobbin"] },
  { id: "opencode", label: "OpenCode", short: "OpenCode", commands: ["opencode plugin add github:robukh/hobbin"] },
  { id: "other", label: "Other agents", short: "Other", commands: ["npx skills add robukh/hobbin --skill hobbin"] },
];
// What people ask for in plain words, then the commands. Every command is in the README.
export const ASKS = [
  ["Add a billing page", "Builds it from your components, with loading, empty and error states, and looks at the result."],
  ["Mock up a few options", "Puts two or three layouts in one file, so you can choose before anyone builds."],
  ["Design this screen in Figma", "Draws it in your Figma file, from your own library."],
];
export const COMMANDS = [
  ["/hobbin setup", "Writes your design rules to DESIGN.md, where every agent and person can read them."],
  ["/hobbin sync", "Compares tokens and components in code and Figma, and updates either one."],
  ["/hobbin audit", "Checks a finished Figma screen against your design system."],
  ["/hobbin build-library", "Builds the Figma component library from your code."],
];

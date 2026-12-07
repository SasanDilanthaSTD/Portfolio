import { experience, profile, projects, skillGroups } from "./portfolio";

export const homeDirectory = "/home/visitor";
const projectDirectory = `${homeDirectory}/projects`;

type CommandResult = {
  text?: string;
  directory?: string;
  clear?: boolean;
};

const files = new Map([
  [`${homeDirectory}/about.txt`, `${profile.name}\n${profile.role} · ${profile.location}\n\n${profile.about}`],
  [`${homeDirectory}/experience.txt`, experience.map(({ title, organization, period, description }) =>
    `${title} · ${organization}\n${period}\n${description}`,
  ).join("\n\n")],
  [`${homeDirectory}/stack.txt`, skillGroups.map(({ title, items }) => `${title}\n${items.join(" · ")}`).join("\n\n")],
  [`${homeDirectory}/contact.txt`, [profile.name, profile.email, profile.github, profile.githubSecondary, profile.linkedin].join("\n")],
]);

for (const project of projects) {
  files.set(`${projectDirectory}/${project.id}.txt`, [
    project.title,
    project.details,
    "",
    project.stack.join(" · "),
    ...(project.link ? [project.link] : []),
  ].join("\n"));
}

const directories = new Map([
  ["/", ["home/"]],
  ["/home", ["visitor/"]],
  [homeDirectory, ["about.txt", "contact.txt", "experience.txt", "projects/", "stack.txt"]],
  [projectDirectory, projects.map(({ id }) => `${id}.txt`).sort()],
]);

const shortcuts = new Map(["about", "contact", "experience", "stack"].map((name) => [name, `${homeDirectory}/${name}.txt`]));
const commandNames = ["cat", "cd", "clear", "echo", "history", "ls", "projects", "pwd", "whoami", ...shortcuts.keys()].sort();

export function displayPath(directory: string) {
  return directory === homeDirectory || directory.startsWith(`${homeDirectory}/`)
    ? `~${directory.slice(homeDirectory.length)}`
    : directory;
}

function resolvePath(path: string, directory: string) {
  if (path === "~" || path.startsWith("~/")) path = homeDirectory + path.slice(1);
  const absolutePath = path.startsWith("/") ? path : `${directory}/${path}`;
  const parts: string[] = [];

  for (const part of absolutePath.split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }

  return `/${parts.join("/")}`;
}

function readFile(path: string, directory: string) {
  const absolutePath = resolvePath(path, directory);
  if (directories.has(absolutePath)) return `cat: ${path}: Is a directory`;
  return files.get(absolutePath) ?? `cat: ${path}: No such file or directory`;
}

function splitArguments(input: string) {
  const words: string[] = [];
  let word = "";
  let quote = "";
  let started = false;

  for (let index = 0; index < input.length; index++) {
    const character = input[index];
    if (character === "\\" && quote !== "'" && index + 1 < input.length) {
      word += input[++index];
      started = true;
    } else if (quote) {
      if (character === quote) quote = "";
      else word += character;
    } else if (character === "'" || character === '"') {
      quote = character;
      started = true;
    } else if (/\s/.test(character)) {
      if (started) words.push(word);
      word = "";
      started = false;
    } else {
      word += character;
      started = true;
    }
  }

  if (quote) return;
  if (started) words.push(word);
  return words;
}

function listDirectory(args: string[], directory: string) {
  const flags = new Set<string>();
  const operands: string[] = [];
  let readFlags = true;

  for (const argument of args) {
    if (readFlags && argument === "--") {
      readFlags = false;
    } else if (readFlags && /^-.+/.test(argument)) {
      for (const flag of argument.slice(1)) {
        if (!"a1lF".includes(flag)) return `ls: invalid option -- '${flag}'`;
        flags.add(flag);
      }
    } else {
      operands.push(argument);
    }
  }

  if (!operands.length) operands.push(".");
  const separator = flags.has("1") || flags.has("l") ? "\n" : "  ";
  const encoder = new TextEncoder();

  function formatEntry(name: string, path: string) {
    const isDirectory = directories.has(path);
    const label = flags.has("F") && isDirectory && !name.endsWith("/") ? `${name}/` : name;
    if (!flags.has("l")) return label;

    const mode = isDirectory ? "dr-xr-xr-x" : "-r--r--r--";
    const size = encoder.encode(files.get(path) ?? "").length;
    return `${mode}  ${String(size).padStart(5)}  ${label}`;
  }

  return operands.map((operand) => {
    const path = resolvePath(operand, directory);
    const children = directories.get(path);
    if (!children) {
      return files.has(path) ? formatEntry(operand, path) : `ls: cannot access '${operand}': No such file or directory`;
    }

    const names = flags.has("a") ? [".", "..", ...children] : children;
    const listing = names.map((name) => formatEntry(name.replace(/\/$/, ""), resolvePath(name, path))).join(separator);
    return operands.length > 1 ? `${operand}:\n${listing}` : listing;
  }).join(operands.length > 1 ? "\n\n" : "\n");
}

export function runCommand(input: string, directory: string, history: string[]): CommandResult {
  const words = splitArguments(input);
  if (!words) return { text: "shell: unterminated quote" };

  const [name, ...args] = words;
  const [argument] = args;
  const shortcut = shortcuts.get(name);
  if (shortcut) return { text: readFile(shortcut, directory) };

  switch (name) {
    case undefined:
      return {};
    case "whoami":
      return { text: "visitor" };
    case "pwd":
      return { text: directory };
    case "ls":
      return { text: listDirectory(args, directory) };
    case "cd": {
      if (args.length > 1) return { text: "cd: too many arguments" };
      const path = resolvePath(argument ?? "~", directory);
      if (directories.has(path)) return { directory: path };
      return { text: `cd: ${argument}: ${files.has(path) ? "Not a directory" : "No such file or directory"}` };
    }
    case "cat": {
      const paths = argument === "--" ? args.slice(1) : args;
      return { text: paths.length ? paths.map((path) => readFile(path, directory)).join("\n") : "cat: missing file operand" };
    }
    case "projects": {
      if (!argument) return { text: projects.map(({ id, title }) => `${id}  ${title}`).join("\n") };
      const project = projects.find(({ id }) => id === argument);
      return { text: project ? readFile(`${projectDirectory}/${project.id}.txt`, directory) : `projects: ${argument}: No such project` };
    }
    case "history":
      return { text: history.map((command, index) => `${String(index + 1).padStart(4)}  ${command}`).join("\n") };
    case "echo":
      return { text: args.join(" ") };
    case "clear":
      return { clear: true };
    default:
      return { text: `${name}: command not found` };
  }
}

export function completeCommand(input: string, directory: string) {
  const prefix = input.trimStart().replace(/\s+/g, " ");
  if (!prefix) return;

  const [command, ...args] = prefix.split(" ");
  const operand = args.at(-1);
  let candidates = commandNames;

  if (operand !== undefined) {
    if (command === "projects" && args.length === 1) {
      candidates = projects.map(({ id }) => `${command} ${id}`);
    } else if (["cd", "ls", "cat"].includes(command) && !operand.startsWith("-") && (command !== "cd" || args.length === 1)) {
      const parent = operand.slice(0, operand.lastIndexOf("/") + 1);
      const children = directories.get(resolvePath(parent || ".", directory)) ?? [];
      const line = prefix.slice(0, prefix.length - operand.length);
      candidates = children.filter((child) => command !== "cd" || child.endsWith("/"))
        .map((child) => `${line}${parent}${child}`);
    } else {
      return;
    }
  }

  const matches = candidates.filter((candidate) => candidate.startsWith(prefix)).sort();
  if (matches.length === 0) return;

  const first = matches[0];
  const last = matches[matches.length - 1];
  let end = prefix.length;
  while (end < first.length && first[end] === last[end]) end++;
  if (end > prefix.length) return first.slice(0, end);
}

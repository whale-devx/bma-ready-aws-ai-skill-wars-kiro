#!/usr/bin/env bun
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";
import { parseArgs } from "node:util";

const SOURCES = ["workspace", "user", "reference", "open-design"];
const OPEN_DESIGN_ROOT = "/Applications/Open Design.app/Contents/Resources/open-design";
const OPEN_DESIGN_BRANCHES = ["skills", "design-templates", "plugins"];
const MAX_DESCRIPTION = 400;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(2);
}

let values;
try {
  ({ values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      source: { type: "string" },
      find: { type: "string" },
      details: { type: "boolean", default: false },
      json: { type: "boolean", default: false },
      markdown: { type: "boolean", default: false },
      lang: { type: "string" },
    },
    strict: true,
    allowPositionals: false,
  }));
} catch (e) {
  fail(e instanceof Error ? e.message : "Invalid arguments.");
}
if (values.source !== undefined && !SOURCES.includes(values.source)) {
  fail(`Unknown --source "${values.source}". Expected one of: ${SOURCES.join(", ")}.`);
}
if (values.markdown && (values.json || values.details || values.find !== undefined || values.source !== undefined)) {
  fail("--markdown generates the whole catalog. Use it on its own.");
}

if (values.lang !== undefined && (!values.markdown || !["en", "th"].includes(values.lang))) {
  fail("Use --lang en or --lang th with --markdown.");
}

const clean = (v: unknown) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");

// Frontmatter via Bun.YAML; on malformed YAML, fall back to top-level name/description lines.
function readMeta(file: string): Record<string, unknown> {
  let text: string;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    console.error(`warning: could not read ${file}`);
    return {};
  }
  const block = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/.exec(text)?.[1];
  if (!block) return {};
  try {
    const data: unknown = Bun.YAML.parse(block);
    if (data && typeof data === "object" && !Array.isArray(data)) return data as Record<string, unknown>;
  } catch {
    // malformed YAML: use the line-based fallback below
  }
  const topLevel = (key: string) =>
    new RegExp(`^${key}:[ \\t]*(.*)$`, "m").exec(block)?.[1].replace(/^(["'])(.*)\1$/, "$2");
  return { name: topLevel("name"), description: topLevel("description") };
}

if (!existsSync(".kiro/skills")) fail("Run from the BMA-Ready workspace root.");

const userDir = join(homedir(), ".kiro", "skills");
const roots = [
  { source: "workspace", dir: join(process.cwd(), ".kiro", "skills"), pattern: "*/SKILL.md", follow: true, prefix: "", shown: ".kiro/skills/" },
  { source: "user", dir: userDir, pattern: "*/SKILL.md", follow: true, prefix: "", shown: `${userDir}/` },
  ...[".agents/skills", ".kiro/skills", "skills"].map((layout) => ({
    source: "reference", dir: join(process.cwd(), "references"), pattern: `*/${layout}/*/SKILL.md`,
    follow: false, prefix: "", shown: "references/",
  })),
  ...OPEN_DESIGN_BRANCHES.map((branch) => {
    const dir = join(OPEN_DESIGN_ROOT, branch);
    return { source: "open-design", dir, pattern: "**/SKILL.md", follow: false, prefix: `${branch}/`, shown: `${dir}/` };
  }),
];

type Entry = { id: string; source: string; name: string; path: string; description: string };
let entries: Entry[] = [];

for (const root of roots) {
  if (values.source !== undefined && values.source !== root.source) continue;
  if (!existsSync(root.dir)) continue;
  const matches = new Bun.Glob(root.pattern).scanSync({ cwd: root.dir, dot: false, followSymlinks: root.follow });
  for (const match of matches) {
    const folder = dirname(match);
    const meta = readMeta(join(root.dir, match));
    entries.push({
      id: `${root.source}:${root.prefix}${folder}`,
      source: root.source,
      name: clean(meta.name) || basename(folder),
      path: root.shown + match,
      description: Array.from(clean(meta.description)).slice(0, MAX_DESCRIPTION).join(""),
    });
  }
}

if (values.find !== undefined) {
  const needle = values.find.toLowerCase();
  entries = entries.filter((e) => [e.name, e.id, e.description].some((s) => s.toLowerCase().includes(needle)));
}
entries.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

function printMarkdown(catalog: Entry[]) {
  const thai = values.lang === "th";
  const groups = [
    [thai ? "Kiro ในโปรเจกต์" : "Workspace Kiro skills", "workspace:"],
    [thai ? "Kiro ระดับผู้ใช้" : "User-level Kiro skills", "user:"],
    [thai ? "ชุดอ้างอิงในโปรเจกต์ (รวมสำเนา BMA)" : "Workspace references (including BMA copies)", "reference:"],
    ["Open Design · skills", "open-design:skills/"],
    ["Open Design · design templates", "open-design:design-templates/"],
    ["Open Design · plugins", "open-design:plugins/"],
  ];
  const lines = [
    thai ? "# รายชื่อ skill และทรัพยากรที่ค้นได้" : "# Searchable skills and resources",
    "",
    thai ? "[English](catalog.md)" : "[ภาษาไทย](catalog.th.md)",
    "",
    thai
      ? `รวม ${catalog.length} รายการจาก Kiro ชุดอ้างอิงในโปรเจกต์ และแอป Open Design ในเครื่องนี้ แต่ละ ID ระบุแหล่งและโฟลเดอร์ จึงค้นชื่อซ้ำข้ามแหล่งได้`
      : `The ${catalog.length} entries come from Kiro, workspace references and the local Open Design app. Each ID includes its source and folder so you can distinguish entries with the same name.`,
    "",
    thai
      ? "ดู [คู่มือเลือกตามงานของ Unit](../../../../SKILLS.th.md) และ [ทะเบียนเครื่องมือ](tools.th.md) คำอธิบายย่อด้านล่างมาจาก metadata ของผู้จัดทำ ส่วน Open Design รวมไฟล์ในเทมเพลตและปลั๊กอินด้วย ใช้เป็นข้อมูลอ้างอิงตามข้อกำหนด Kiro ของโปรเจกต์"
      : "Use the [unit task guide](../../../../SKILLS.md) and [tool register](tools.md) to choose a resource. Descriptions come from the authors’ metadata. Open Design includes files from templates and plugins. Use these as references under the project’s Kiro rules.",
    "",
    thai
      ? "ค้นข้อความและพาธปัจจุบันจาก project root ด้วย `bun .agents/skills/skill-routing/scripts/catalog.ts --find <คำค้น> --details` เมื่อชุดที่ติดตั้งเปลี่ยน ให้สร้างตารางนี้อีกครั้งด้วย `--markdown --lang th`"
      : "To find skills and their current paths, run `bun .agents/skills/skill-routing/scripts/catalog.ts --find <query> --details` from the workspace root. Regenerate this table with `--markdown` when the installed inventory changes.",
    "",
  ];
  const escapeCell = (value: string) => value
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replace(/[\\|`*_\[\]]/g, "\\$&");
  for (const [title, prefix] of groups) {
    const members = catalog.filter((entry) => entry.id.startsWith(prefix));
    lines.push(`<details><summary>${title} (${members.length})</summary>`, "",
      thai ? "| ID | ชื่อใน metadata | ใช้เมื่อ (คำอธิบายย่อ) |" : "| ID | Metadata name | When to use it (description excerpt) |", "| --- | --- | --- |");
    for (const entry of members) {
      const id = "`" + entry.id + "`";
      const local = entry.source === "workspace" || entry.source === "reference";
      const jump = local ? `[${id}](../../../../${encodeURI(entry.path)})` : id;
      const excerpt = entry.description.length > 170
        ? entry.description.slice(0, 170).replace(/\s+\S*$/, "") + "…"
        : entry.description;
      lines.push(`| ${jump} | ${escapeCell(entry.name)} | ${escapeCell(excerpt) || (thai ? "เปิดไฟล์จากพาธในผลค้น" : "Open the file at the path in the search results.")} |`);
    }
    lines.push("", "</details>", "");
  }
  console.log(lines.join("\n").trimEnd());
}

if (values.markdown) {
  printMarkdown(entries);
} else if (values.json) {
  console.log(JSON.stringify(entries, null, 2));
} else if (entries.length === 0) {
  console.error("No skills matched.");
} else {
  for (const e of entries) {
    console.log((values.details ? [e.id, e.name, e.path, e.description] : [e.id, e.name]).join("\t"));
  }
}

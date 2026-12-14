import { readFileSync } from "node:fs";
import path from "node:path";
import { contentUpdatedLabel } from "@/lib/seo/constants";

function stripDeveloperNotes(markdown: string): string {
  return markdown
    .split("\n")
    .filter((line) => !/^\*Developer note:/i.test(line.trim()))
    .join("\n");
}

/** Page copy block from the consultant markdown (between ## Page copy and ## Before publishing). */
export function loadGuideMarkdown(slug: string): string {
  const filePath = path.join(process.cwd(), "content/learn", `${slug}.md`);
  const raw = readFileSync(filePath, "utf8");
  const start = raw.indexOf("## Page copy");
  if (start === -1) {
    throw new Error(`Missing "## Page copy" in guide ${slug}`);
  }

  let body = raw.slice(start + "## Page copy".length);
  const endMarkers = ["\n## Before publishing", "\n---\n\n## Before publishing"];
  let end = -1;
  for (const marker of endMarkers) {
    const at = body.indexOf(marker);
    if (at !== -1 && (end === -1 || at < end)) end = at;
  }
  if (end !== -1) body = body.slice(0, end);

  body = stripDeveloperNotes(body);
  body = body.replace(/\*Last updated: \[date\] · Transmuter team\*/i, `*Last updated: ${contentUpdatedLabel} · Transmuter team*`);
  body = body.replace(/^# .+\n+/m, "");
  body = body.trim();

  const auditFooter =
    "*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*";
  if (!body.includes(auditFooter.slice(1, 40))) {
    body = `${body}\n\n---\n\n${auditFooter}`;
  }

  return body;
}
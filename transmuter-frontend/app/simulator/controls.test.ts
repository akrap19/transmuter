import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));
const markup = readFileSync(join(here, "markup.ts"), "utf8");
const engine = readFileSync(join(here, "engine.js"), "utf8");

describe("simulator controls", () => {
  it("keeps fees, escrow and vesting inside the published rules", () => {
    expect(markup).toContain("protocol minimum of 0.60%");
    expect(markup).toContain("capped at 2.00%");
    expect(markup).toContain('id=\\"erUp\\" min=\\"0\\" max=\\"50\\"');
    expect(markup).toContain('id=\\"tvUp\\" value=\\"0\\"');
    expect(markup).not.toMatch(/DAO airdrop/i);
    expect(engine).not.toMatch(/\['No vesting'/);
    expect(engine).toContain("no team allocation");
    expect(markup).toContain('id=\\"tm\\" min=\\"0\\"');
  });
});

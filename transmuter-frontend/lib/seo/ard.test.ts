import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ardManifest, ardManifestPath, ardManifestUrl } from "@/lib/seo/ard";
import { siteUrl } from "@/lib/seo/constants";

/** JSON Schema pattern from Lighthouse 13.6 (the build PageSpeed Insights runs). */
const URN_SCHEMA = /^urn:air:[a-zA-Z0-9.-]+(:[a-zA-Z0-9._-]+)+$/;
/** Runtime check from the same Lighthouse build. A slash in the name fails both. */
const URN_RUNTIME = /^urn:air:([a-zA-Z0-9.-]+)(?::([a-zA-Z0-9._:-]+))?:([a-zA-Z0-9._-]+)$/;

describe("ARD manifest", () => {
  it("is a valid well-known catalog of agent resources", () => {
    expect(ardManifestPath).toBe("/.well-known/ard.json");
    expect(ardManifestUrl).toBe(`${siteUrl}/.well-known/ard.json`);
    expect(ardManifest.entries.length).toBeGreaterThan(0);

    for (const entry of ardManifest.entries) {
      expect(entry.identifier).toMatch(URN_SCHEMA);
      expect(entry.identifier).toMatch(URN_RUNTIME);
      expect(entry.identifier).toContain("transmuter.net");
      expect(entry.displayName.length).toBeGreaterThan(0);
      expect(entry.type).toMatch(/^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i);
      expect("url" in entry !== "data" in entry).toBe(true);
      if ("url" in entry) expect(entry.url.startsWith(`${siteUrl}/`)).toBe(true);
      expect(entry.representativeQueries.length).toBeGreaterThanOrEqual(2);
      expect(entry.representativeQueries.length).toBeLessThanOrEqual(5);
    }
  });

  it("points at the public llms.txt already served for agents", () => {
    const llms = ardManifest.entries.find((entry) => entry.type === "application/agent-skills+md");
    expect(llms).toMatchObject({
      identifier: "urn:air:transmuter.net:docs:llms",
      url: `${siteUrl}/llms.txt`,
    });
  });
});

describe("wallet adapter stylesheet", () => {
  it("does not pull DM Sans from Google Fonts", () => {
    const css = readFileSync(join(process.cwd(), "app/wallet-adapter.css"), "utf8");
    expect(css).not.toMatch(/fonts\.googleapis\.com/);
    expect(css).not.toMatch(/DM Sans/);
    expect(css).toContain(".wallet-adapter-button");
    expect(css).toContain(".wallet-adapter-modal");
  });
});

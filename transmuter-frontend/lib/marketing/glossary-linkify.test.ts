import { describe, expect, it } from "vitest";
import { faqGroups } from "@/lib/marketing/faq-data";
import { glossaryTerms } from "@/lib/marketing/glossary-data";
import { glossaryHref, linkFaqGroups, splitGlossaryLinks } from "@/lib/marketing/glossary-linkify";

describe("splitGlossaryLinks", () => {
  it("links the first use of each term and leaves later uses plain", () => {
    const used = new Set<string>();
    const first = splitGlossaryLinks("Each token has an isolated treasury and its own pools.", used);
    const second = splitGlossaryLinks("The treasury and the pools stay isolated.", used);

    expect(first).toEqual([
      { text: "Each token has an isolated " },
      { text: "treasury", href: glossaryHref("treasury") },
      { text: " and its own " },
      { text: "pools", href: glossaryHref("pools") },
      { text: "." },
    ]);
    expect(second).toEqual([{ text: "The treasury and the pools stay isolated." }]);
  });

  it("prefers the longer phrase when two start at the same place", () => {
    const parts = splitGlossaryLinks("EOL tokens carry reserves.", new Set());
    expect(parts).toContainEqual({ text: "EOL tokens", href: glossaryHref("eol-token") });
  });
});

describe("linkFaqGroups", () => {
  it("links each glossary term at most once across the FAQ", () => {
    const linked = linkFaqGroups(faqGroups);
    const hrefs = linked.flatMap((group) =>
      group.items.flatMap((item) => item.answers.flatMap((answer) => answer.parts.filter((part) => part.href).map((part) => part.href))),
    );

    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs).toContain(glossaryHref("eol-token"));
    expect(hrefs).toContain(glossaryHref("escrow"));
    expect(hrefs).toContain(glossaryHref("end-of-life"));
  });

  it("covers the 29 published questions", () => {
    expect(faqGroups.flatMap((group) => group.items)).toHaveLength(29);
  });

  it("keeps the visible FAQ answers as the source strings", () => {
    const linked = linkFaqGroups(faqGroups);
    expect(linked.flatMap((group) => group.items.map((item) => item.question))).toEqual(
      faqGroups.flatMap((group) => group.items.map((item) => item.question)),
    );
    expect(linked[0].items[0].answers.map((answer) => answer.text)).toEqual(faqGroups[0].items[0].answers);
  });
});

describe("glossary terms", () => {
  it("covers the published ids and does not list FAQ questions as terms", () => {
    expect(glossaryTerms.map((term) => term.id)).toEqual([
      "eol-token",
      "reserve-assets",
      "treasury",
      "pools",
      "redemption-value",
      "backing-ratio",
      "escrow",
      "mint-to-scale",
      "end-of-life",
      "recovery",
      "pro-rata-redemption",
      "dao-token",
      "transfer-fee",
    ]);
    expect(glossaryTerms.map((term) => term.title)).not.toContain("What does it cost?");
    expect(glossaryTerms.map((term) => term.title)).not.toContain("What if a reserve asset is frozen?");
    expect(glossaryTerms.find((term) => term.id === "transfer-fee")?.body).toBe(
      "0.60% to 2.00% on every transfer, set at launch, changeable by holder vote.",
    );
  });
});

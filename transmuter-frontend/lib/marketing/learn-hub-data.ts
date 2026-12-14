import { faqGroups } from "@/lib/marketing/faq-data";
import { faqQuestionHref } from "@/lib/marketing/faq-anchors";
import { glossaryTerms } from "@/lib/marketing/glossary-data";
import { learnGuides } from "@/lib/marketing/learn-guides";
import { learnGuidePath, routes } from "@/lib/routes";

export const lifecycleSteps = [
  {
    step: "01",
    title: "Launch",
    body: "After a 10-minute public countdown, the pools are seeded and claims open in one step.",
    docsHref: `${routes.docs}#launching-a-token`,
  },
  {
    step: "02",
    title: "Build",
    body: "If the project set an escrow, its runway releases on the schedule fixed at launch. Only holders can halt, resume or advance it.",
    docsHref: `${routes.docs}#escrow`,
  },
  {
    step: "03",
    title: "Trade",
    body: "Every transfer pays a fee of 0.60% to 2.00%, part of which goes to the treasury and the pools. Mint to Scale sells new supply when backing is low, paid in USDC with 0.25% on top.",
    docsHref: `${routes.docs}#fees`,
  },
  {
    step: "04",
    title: "End of life",
    body: "After about a month of the price sitting near redemption value, a 30-day vote and a 48-hour wait, unvested team tokens burn, unspent escrow is paid to holders in USDC, the pools unwind, and what is left is paid out in the reserve assets.",
    docsHref: `${routes.docs}#end-of-life`,
  },
] as const;

export const learnAudienceCards = [
  {
    title: "Launching a token?",
    body: "How a launch works, what it costs, and what the contract holds you to.",
    href: routes.docs,
    cta: "Docs",
  },
  {
    title: "Buying a token?",
    body: "What to check before you buy.",
    href: learnGuidePath("what-to-check-before-buying-a-token"),
    cta: "Before you buy",
  },
  {
    title: "Holding a token?",
    body: "What stands behind it and what you can redeem.",
    href: routes.holders,
    cta: "Holders",
  },
  {
    title: "Running a launchpad?",
    body: "Run Transmuter's infrastructure under your own launchpad.",
    href: routes.integrate,
    cta: "Integrate",
  },
] as const;

const buyerGuideSlug = "what-to-check-before-buying-a-token";

export const learnHubGuides = [
  ...learnGuides.filter((guide) => guide.slug !== buyerGuideSlug).reverse(),
  ...learnGuides.filter((guide) => guide.slug === buyerGuideSlug),
];

const faqFlat = faqGroups.flatMap((group) => group.items);

function faqFirstSentence(question: string): string {
  const item = faqFlat.find((entry) => entry.question === question);
  return item?.answers[0] ?? "";
}

export const learnMostAsked = [
  "What is Transmuter?",
  "What backs a token launched on Transmuter?",
  "Can a team take the money and disappear?",
  "What does it cost?",
  "What happens if a team abandons the project?",
].map((question) => ({
  question,
  preview: faqFirstSentence(question),
  href: faqQuestionHref(question),
}));

const glossaryMap = new Map(glossaryTerms.map((term) => [term.id, term]));

export const learnKeyTerms = [
  "eol-token",
  "reserve-assets",
  "treasury",
  "pools",
  "redemption-value",
  "end-of-life",
].map((id) => {
  const term = glossaryMap.get(id);
  return {
    id,
    title: term?.title ?? id,
    preview: term?.body.split(".")[0] ?? "",
    href: `${routes.glossary}#${id}`,
  };
});

export const learnDocsLinks = [
  { label: "Reserve assets", href: `${routes.docs}#reserve-assets` },
  { label: "Launching a token", href: `${routes.docs}#launching-a-token` },
  { label: "The public sale", href: `${routes.docs}#the-public-sale` },
  { label: "Escrow", href: `${routes.docs}#escrow` },
  { label: "Fees", href: `${routes.docs}#fees` },
  { label: "Mint to Scale", href: `${routes.docs}#mint-to-scale` },
  { label: "End of life", href: `${routes.docs}#end-of-life` },
  { label: "Governance", href: `${routes.docs}#governance` },
  { label: "Status", href: `${routes.docs}#status` },
] as const;

export function guideListHref(slug: string): string {
  return learnGuidePath(slug);
}
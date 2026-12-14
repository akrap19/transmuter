export type LearnGuideMeta = {
  slug: string;
  title: string;
  pageTitle: string;
  description: string;
  breadcrumbLabel: string;
};

export const learnGuides: LearnGuideMeta[] = [
  {
    slug: "run-a-presale-buyers-can-check",
    title: "How do I run a token presale buyers can check?",
    pageTitle: "How to run a token presale buyers can check",
    description:
      "Sale rules set in the contract: USDC deposits, refunds if finalisation fails, unsold tokens burned, and reserves from the first block.",
    breadcrumbLabel: "Presale",
  },
  {
    slug: "team-token-vesting",
    title: "How should team tokens vest at a token launch?",
    pageTitle: "How team tokens vest at a token launch",
    description:
      "Team tokens are capped, always vested, and nothing unlocks at listing. The schedule is fixed before trading.",
    breadcrumbLabel: "Team vesting",
  },
  {
    slug: "can-launch-liquidity-be-pulled",
    title: "Can the team pull the liquidity after a token launches?",
    pageTitle: "Can launch liquidity be pulled after a token launches?",
    description:
      "On Transmuter, nobody can pull or drain a token's pools. A redemption takes only the redeemer's share; the pools unwind in full only at end of life.",
    breadcrumbLabel: "Liquidity",
  },
  {
    slug: "launch-a-solana-token-with-reserves",
    title: "How do I launch a Solana token with reserves behind it?",
    pageTitle: "How to launch a Solana token with reserves behind it",
    description:
      "Launch free on Transmuter: pick a basket of reserve assets from BTC, SOL and USDC, and the token holds its own reserves from the first block.",
    breadcrumbLabel: "Reserves launch",
  },
  {
    slug: "what-happens-when-a-token-project-ends",
    title: "What happens to a token when the team stops building?",
    pageTitle: "What happens when a token project ends",
    description:
      "After the vote and wait, unvested team tokens burn, escrow returns as USDC, pools unwind, and holders redeem their share.",
    breadcrumbLabel: "Project end",
  },
  {
    slug: "escrow-vs-vesting",
    title: "Escrow or vesting: what does each protect?",
    pageTitle: "Escrow or vesting: what does each protect?",
    description:
      "Escrow governs raised funds on a schedule holders control. Vesting governs when team and investor tokens can move.",
    breadcrumbLabel: "Escrow vs vesting",
  },
  {
    slug: "locked-liquidity-vs-pools-nobody-can-pull",
    title: "Locked liquidity, burned LP or pools nobody can pull",
    pageTitle: "Locked liquidity, burned LP or pools nobody can pull",
    description:
      "Locks expire and burns leave liquidity ownerless. Transmuter pools cannot be pulled and count toward redemption.",
    breadcrumbLabel: "Pools vs locked LP",
  },
  {
    slug: "what-to-check-before-buying-a-token",
    title: "What should a token buyer check before buying?",
    pageTitle: "What to check before buying a token",
    description:
      "Before you buy a token, check what backs it, whether you can get out, who holds the supply, where the raise goes and who can change the contract.",
    breadcrumbLabel: "Before you buy",
  },
];

const guideBySlug = new Map(learnGuides.map((guide) => [guide.slug, guide]));

export function getLearnGuide(slug: string): LearnGuideMeta | undefined {
  return guideBySlug.get(slug);
}

export const learnGuideSlugs = learnGuides.map((guide) => guide.slug);
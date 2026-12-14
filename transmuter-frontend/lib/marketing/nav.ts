import { learnGuideSlugs } from "@/lib/marketing/learn-guides";
import { learnGuidePath, routes } from "@/lib/routes";

export type SiteLink = {
  label: string;
  href: string;
};

export type LearnMenuItem = SiteLink & {
  hint: string;
};

export type LearnMenuGroup = {
  label: string;
  links: LearnMenuItem[];
};

// Header: Explore, Launchpad, Simulator, Integrate, Learn, wallet slot, Beta CTA.
export const headerPrimaryLinks: SiteLink[] = [
  { label: "Explore", href: routes.coins },
  { label: "Launchpad", href: routes.launchpad },
  { label: "Simulator", href: routes.simulator },
  { label: "Integrate", href: routes.integrate },
];

export const learnMenuGroups: LearnMenuGroup[] = [
  {
    label: "Launching a token",
    links: [
      {
        label: "Lifecycle",
        hint: "Launch to end of life, in four steps",
        href: `${routes.home}#lifecycle`,
      },
      {
        label: "Guides",
        hint: "Presale, vesting, liquidity",
        href: `${routes.learn}#guides`,
      },
      {
        label: "Docs",
        hint: "Every mechanism in full",
        href: routes.docs,
      },
    ],
  },
  {
    label: "Buying or holding a token",
    links: [
      {
        label: "Before you buy",
        hint: "What to check in a token before buying",
        href: learnGuidePath("what-to-check-before-buying-a-token"),
      },
      {
        label: "For holders",
        hint: "What backs a token and what you can redeem",
        href: routes.holders,
      },
    ],
  },
];

export const learnMenuFooterLinks: SiteLink[] = [
  { label: "FAQ", href: routes.faq },
  { label: "Glossary", href: routes.glossary },
];

export const learnMenuHubLink: SiteLink = {
  label: "Everything in Learn",
  href: routes.learn,
};

/** @deprecated Old flat list; kept for footer until migrated. */
export const learnMenu: { label: string; links: SiteLink[] } = {
  label: "Learn",
  links: [
    { label: "Learn hub", href: routes.learn },
    { label: "Lifecycle", href: `${routes.home}#lifecycle` },
    { label: "Holders", href: routes.holders },
    { label: "FAQ", href: routes.faq },
    { label: "Glossary", href: routes.glossary },
    { label: "Docs", href: routes.docs },
  ],
};

export const footerColumns: { title: string; links: SiteLink[] }[] = [
  {
    title: "App",
    links: [
      { label: "Explore", href: routes.coins },
      { label: "Launchpad", href: routes.launchpad },
      { label: "Simulator", href: routes.simulator },
      { label: "My Coins", href: routes.myCoins },
      { label: "Portfolio", href: routes.portfolio },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Learn", href: routes.learn },
      { label: "Lifecycle", href: `${routes.home}#lifecycle` },
      { label: "Holders", href: routes.holders },
      { label: "FAQ", href: routes.faq },
      { label: "Glossary", href: routes.glossary },
      { label: "Docs", href: routes.docs },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Launch platforms", href: routes.integrate },
      { label: "Beta testing", href: routes.access },
      { label: "Contact", href: routes.contact },
      { label: "Cookies", href: routes.cookies },
    ],
  },
];

export const learnIndexPaths = [routes.learn, ...learnGuideSlugs.map((slug) => learnGuidePath(slug))] as const;
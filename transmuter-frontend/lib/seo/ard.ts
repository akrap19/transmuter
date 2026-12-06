import { siteUrl } from "@/lib/seo/constants";

export const ardManifestPath = "/.well-known/ard.json";
export const ardManifestUrl = `${siteUrl}${ardManifestPath}`;

type ArdUrlEntry = {
  identifier: string;
  displayName: string;
  type: string;
  url: string;
  description: string;
  representativeQueries: string[];
};

export const ardManifest: { entries: ArdUrlEntry[] } = {
  entries: [
    {
      // PageSpeed runs Lighthouse 13.6, whose URN schema rejects "/".
      identifier: "urn:air:transmuter.net:docs:llms",
      displayName: "Transmuter for language models",
      type: "application/agent-skills+md",
      url: `${siteUrl}/llms.txt`,
      description:
        "Short index of Transmuter: value recovery infrastructure for tokens on Solana, with links to docs, FAQ, glossary and the launchpad.",
      representativeQueries: [
        "what is transmuter on solana",
        "how does a transmuter token end of life work",
        "can holders redeem transmuter tokens at any time",
        "what backs a transmuter token",
      ],
    },
  ],
};

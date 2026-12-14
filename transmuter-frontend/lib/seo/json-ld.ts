import type { FaqGroup } from "@/lib/marketing/faq-data";
import type { GlossaryTerm } from "@/lib/marketing/glossary-data";
import {
  absoluteUrl,
  contentUpdatedIso,
  organizationId,
  organizationNode,
  siteName,
  websiteId,
} from "@/lib/seo/constants";

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList" as const,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageNode(input: {
  path: string;
  name: string;
  description: string;
  webpageId?: string;
}) {
  const pageUrl = absoluteUrl(input.path);
  return {
    "@type": "WebPage" as const,
    "@id": input.webpageId ?? `${pageUrl}#webpage`,
    url: pageUrl,
    name: input.name,
    description: input.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    inLanguage: "en",
  };
}

/** Organization and WebSite, rendered once from the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebSite" as const,
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: siteName,
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function homePageGraph(input: { name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode({
        path: "/",
        name: input.name,
        description: input.description,
        webpageId: `${absoluteUrl("/")}#webpage`,
      }),
    ],
  };
}

export function docsPageGraph(input: { name: string; description: string; headline: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "TechArticle" as const,
        headline: input.headline,
        name: input.name,
        description: input.description,
        dateModified: contentUpdatedIso,
        url: absoluteUrl("/docs"),
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
      webPageNode({
        path: "/docs",
        name: input.name,
        description: input.description,
      }),
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Learn", path: "/learn" },
        { name: "Docs", path: "/docs" },
      ]),
    ],
  };
}

export function learnHubPageGraph(input: { name: string; description: string }) {
  const pageUrl = absoluteUrl("/learn");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage" as const,
        "@id": `${pageUrl}#page`,
        name: input.name,
        description: input.description,
        url: pageUrl,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        publisher: { "@id": organizationId },
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Learn", path: "/learn" },
      ]),
    ],
  };
}

export function learnGuidePageGraph(input: {
  path: string;
  headline: string;
  name: string;
  description: string;
  breadcrumbLabel: string;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle" as const,
        "@id": `${absoluteUrl(input.path)}#article`,
        headline: input.headline,
        description: input.description,
        url: absoluteUrl(input.path),
        mainEntityOfPage: absoluteUrl(input.path),
        inLanguage: "en",
        datePublished: contentUpdatedIso,
        dateModified: contentUpdatedIso,
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        isPartOf: { "@id": websiteId },
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Learn", path: "/learn" },
        { name: input.breadcrumbLabel, path: input.path },
      ]),
    ],
  };
}

export function marketingPageGraph(input: {
  path: string;
  name: string;
  description: string;
  breadcrumbs: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      webPageNode({
        path: input.path,
        name: input.name,
        description: input.description,
      }),
      breadcrumbList(input.breadcrumbs),
    ],
  };
}

export function faqAnswerText(answers: string[]): string {
  return answers.join(" ");
}

export function faqPageGraph(groups: FaqGroup[]) {
  const mainEntity = groups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question" as const,
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: faqAnswerText(item.answers),
      },
    })),
  );

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}

export function glossaryDefinedTermSet(terms: GlossaryTerm[]) {
  const glossaryUrl = absoluteUrl("/glossary");
  const termSetId = `${glossaryUrl}#terms`;

  return {
    "@type": "DefinedTermSet" as const,
    "@id": termSetId,
    name: "Transmuter glossary",
    url: glossaryUrl,
    hasDefinedTerm: terms.map((term) => ({
      "@type": "DefinedTerm" as const,
      "@id": `${glossaryUrl}#${term.id}`,
      name: term.title,
      description: term.body,
      url: `${glossaryUrl}#${term.id}`,
      inDefinedTermSet: { "@id": termSetId },
    })),
  };
}

export function coinPageGraph(input: { mint: string; name: string; description: string }) {
  const path = `/coins/${input.mint}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      webPageNode({
        path,
        name: input.name,
        description: input.description,
      }),
      breadcrumbList([
        { name: siteName, path: "/" },
        { name: "All coins", path: "/coins" },
        { name: input.name, path },
      ]),
    ],
  };
}

export function glossaryPageGraph(input: { name: string; description: string }, terms: GlossaryTerm[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      webPageNode({
        path: "/glossary",
        name: input.name,
        description: input.description,
      }),
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Learn", path: "/learn" },
        { name: "Glossary", path: "/glossary" },
      ]),
      glossaryDefinedTermSet(terms),
    ],
  };
}

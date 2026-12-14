import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideMarkdown } from "@/components/brand/learn/guide-markdown";
import { PageBreadcrumbs } from "@/components/brand/page-breadcrumbs";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { loadGuideMarkdown } from "@/lib/marketing/load-guide-markdown";
import { getLearnGuide, learnGuideSlugs } from "@/lib/marketing/learn-guides";
import { learnGuidePath, routes } from "@/lib/routes";
import { learnGuidePageGraph } from "@/lib/seo/json-ld";
import { marketingPageMetadata } from "@/lib/seo/page-metadata";
import { contentUpdatedLabel } from "@/lib/seo/constants";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return learnGuideSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getLearnGuide(slug);
  if (!guide) return {};

  return marketingPageMetadata({
    path: learnGuidePath(slug),
    title: guide.pageTitle,
    description: guide.description,
    absoluteTitle: true,
  });
}

export default async function LearnGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getLearnGuide(slug);
  if (!guide) notFound();

  const markdown = loadGuideMarkdown(slug);
  const path = learnGuidePath(slug);

  return (
    <main className="learn-page learn-guide-page">
      <JsonLdScript
        data={learnGuidePageGraph({
          path,
          headline: guide.title,
          name: guide.pageTitle,
          description: guide.description,
          breadcrumbLabel: guide.breadcrumbLabel,
        })}
      />
      <section className="subhero section-shell learn-hero learn-guide-hero">
        <PageBreadcrumbs
          items={[
            { name: "Home", path: routes.home },
            { name: "Learn", path: routes.learn },
            { name: guide.breadcrumbLabel },
          ]}
        />
        <h1>{guide.title}</h1>
        <p className="learn-guide-meta">{`Last updated: ${contentUpdatedLabel} · Transmuter team`}</p>
      </section>
      <section className="content-section section-shell learn-guide-body">
        <GuideMarkdown markdown={markdown} />
      </section>
    </main>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Rocket, Tag } from "lucide-react";
import { PageBreadcrumbs } from "@/components/brand/page-breadcrumbs";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import {
  learnAudienceCards,
  learnDocsLinks,
  learnHubGuides,
  learnKeyTerms,
  learnMostAsked,
  lifecycleSteps,
} from "@/lib/marketing/learn-hub-data";
import { learnGuidePath, routes } from "@/lib/routes";
import { learnHubPageGraph } from "@/lib/seo/json-ld";
import { marketingPageMetadata } from "@/lib/seo/page-metadata";

const learnTitle = "Learn Transmuter: guides, FAQ, glossary and docs";
const learnDescription =
  "How a token launched on Transmuter is backed, what holders can redeem, how escrow and end of life work, and where to find the full docs.";

export const metadata: Metadata = marketingPageMetadata({
  path: routes.learn,
  title: learnTitle,
  description: learnDescription,
  absoluteTitle: true,
});

const audienceIcons = [Tag, FileText, Rocket] as const;

export default function LearnPage() {
  return (
    <main className="learn-page">
      <JsonLdScript data={learnHubPageGraph({ name: learnTitle, description: learnDescription })} />
      <section className="subhero section-shell learn-hero">
        <PageBreadcrumbs
          items={[
            { name: "Home", path: routes.home },
            { name: "Learn" },
          ]}
        />
        <p className="eyebrow">LEARN</p>
        <h1>Everything to know before you launch.</h1>
        <p>
          Start with how a token moves from launch to end of life. Then open the page for your role, the guide for the
          question you came with, or the full docs.
        </p>
      </section>

      <section className="content-section section-shell">
        <p className="eyebrow">THE LIFECYCLE IN FOUR STEPS</p>
        <h2>From launch to end of life.</h2>
        <p className="learn-lifecycle-note">
          Any holder can redeem their share at any time, not only at end of life.
        </p>
        <div className="learn-lifecycle-grid">
          {lifecycleSteps.map((step) => (
            <article key={step.step}>
              <small>{step.step}</small>
              <h3>
                <Link href={step.docsHref}>{step.title}</Link>
              </h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
        <Link className="text-link learn-inline-cta" href={`${routes.home}#lifecycle`}>
          See the lifecycle on the homepage →
        </Link>
      </section>

      <section className="audience-section content-section section-shell">
        <p className="eyebrow">WHICH PAGE IS FOR YOU</p>
        <h2>Pick the path that matches your role.</h2>
        <div className="audience-grid learn-audience-grid">
          {learnAudienceCards.map((card, index) => {
            const Icon = audienceIcons[index];
            return (
              <article key={card.title}>
                <Icon aria-hidden className="learn-audience-icon" size={22} strokeWidth={1.5} />
                <h3>{card.title}</h3>
                <p>
                  {card.body}{" "}
                  <Link href={card.href}>{card.cta} →</Link>
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="content-section section-shell" id="guides">
        <p className="eyebrow">GUIDES</p>
        <h2>One question per guide.</h2>
        <p>Answered with the figures in the contract.</p>
        <ul className="learn-guide-list">
          {learnHubGuides.map((guide) => (
            <li key={guide.slug}>
              <Link href={learnGuidePath(guide.slug)}>{guide.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="content-section section-shell learn-ref-section">
        <div className="learn-ref-grid">
          <div>
            <p className="eyebrow">MOST ASKED</p>
            <ul className="learn-ref-list">
              {learnMostAsked.map((item) => (
                <li key={item.question}>
                  <strong>{item.question}</strong>
                  <p>{item.preview}</p>
                  <Link className="text-link" href={item.href}>
                    Full answer →
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="text-link learn-ref-more" href={routes.faq}>
              All questions →
            </Link>
          </div>
          <div>
            <p className="eyebrow">KEY TERMS</p>
            <ul className="learn-ref-list learn-terms-list">
              {learnKeyTerms.map((term) => (
                <li key={term.id}>
                  <Link href={term.href}>{term.title}</Link>
                  <p>{term.preview}.</p>
                </li>
              ))}
            </ul>
            <Link className="text-link learn-ref-more" href={routes.glossary}>
              All terms →
            </Link>
          </div>
          <div>
            <p className="eyebrow">FULL REFERENCE</p>
            <p>The docs cover every mechanism in full.</p>
            <p className="learn-docs-links">
              {learnDocsLinks.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? " · " : null}
                  <Link href={link.href}>{link.label}</Link>
                </span>
              ))}
            </p>
            <Link className="text-link learn-ref-more" href={routes.docs}>
              Read the docs →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
import Link from "next/link";
import { FaqList } from "@/components/brand/faq-list";
import { betaNote } from "@/lib/marketing/beta-note";
import { homeFaqs } from "@/lib/marketing/home-faq";
import { linkFaqItems } from "@/lib/marketing/glossary-linkify";
import { learnGuidePath, routes } from "@/lib/routes";

const rails = ["Reserves", "Governed escrow", "Pools nobody can pull or drain", "End of life"];

export function HomeEntry() {
  return (
    <section className="integration-section section-shell reveal">
      <div className="integration-copy">
        <p className="eyebrow">TWO WAYS IN</p>
        <h2>Two ways in.</h2>
      </div>
      <div className="entry-grid">
        <article>
          <small>A · NATIVE</small>
          <h3>Launching a token?</h3>
          <p>Launch with the full Transmuter stack already configured.</p>
          <p>Presale, team vesting and liquidity are set in the contract before trading starts.</p>
          <Link href={routes.launchpad}>Open the launchpad →</Link>
        </article>
        <article>
          <small>B · INTEGRATED</small>
          <h3>Running a launchpad?</h3>
          <p>Launch platforms can add Transmuter rails beneath their own product.</p>
          <Link href={routes.integrate}>For launch platforms →</Link>
        </article>
      </div>
      <div className="protocol-bar">
        <strong>TRANSMUTER PROTOCOL</strong>
        <span>RESERVES · ESCROW · LIQUIDITY · END OF LIFE</span>
        <div>
          {rails.map((rail) => (
            <i key={rail}>{rail}</i>
          ))}
        </div>
      </div>
    </section>
  );
}

const homeGuides = [
  {
    title: "How do I run a token presale buyers can check?",
    href: learnGuidePath("run-a-presale-buyers-can-check"),
  },
  {
    title: "Can the team pull the liquidity after a token launches?",
    href: learnGuidePath("can-launch-liquidity-be-pulled"),
  },
  {
    title: "What should a token buyer check before buying?",
    href: learnGuidePath("what-to-check-before-buying-a-token"),
  },
] as const;

export function HomeGuides() {
  return (
    <section className="content-section section-shell reveal">
      <p className="eyebrow">GUIDES</p>
      <h2>Guides</h2>
      <p>One question per guide, answered with the figures in the contract.</p>
      <ul className="learn-guide-list home-guides-list">
        {homeGuides.map((guide) => (
          <li key={guide.href}>
            <Link href={guide.href}>{guide.title}</Link>
          </li>
        ))}
      </ul>
      <Link className="text-link learn-inline-cta" href={routes.learn}>
        All guides →
      </Link>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section className="faq-section section-shell section-light" id="faq">
      <div className="faq-intro reveal">
        <p className="eyebrow">FAQ</p>
        <h2>
          The essentials, <span>answered directly.</span>
        </h2>
        <p>The short version before you go deeper.</p>
      </div>
      <FaqList items={linkFaqItems(homeFaqs)} />
      <div className="faq-more">
        <Link className="text-link" href={routes.faq}>
          Read the full FAQ →
        </Link>
      </div>
    </section>
  );
}

export function HomeClose() {
  return (
    <section className="closing-section section-shell">
      <div className="closing-rule reveal">
        <span />
        <i />
        <span />
      </div>
      <div className="closing-content reveal">
        <p className="eyebrow">BETA TESTING</p>
        <h2>Launch with the ending already written.</h2>
        <p>{betaNote}</p>
        <div className="hero-actions closing-actions">
          <Link className="button button-primary" href={routes.access}>
            Beta testing
          </Link>
        </div>
      </div>
    </section>
  );
}

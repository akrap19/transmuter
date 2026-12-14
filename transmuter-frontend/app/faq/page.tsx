import type { Metadata } from "next";
import { FaqList } from "@/components/brand/faq-list";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { faqGroups } from "@/lib/marketing/faq-data";
import { linkFaqGroups } from "@/lib/marketing/glossary-linkify";
import { faqPageGraph, marketingPageGraph } from "@/lib/seo/json-ld";
import { marketingPageMetadata } from "@/lib/seo/page-metadata";

const faqTitle = "Transmuter FAQ: reserves, escrow, governance and end of life";
const faqDescription =
  "How tokens launched on Transmuter are backed, who can move funds, how escrow and governance work, what end of life pays, and where the system stops.";

export const metadata: Metadata = marketingPageMetadata({
  path: "/faq",
  title: faqTitle,
  description: faqDescription,
  absoluteTitle: true,
  image: null,
});

export default function FaqPage() {
  return (
    <main>
      <JsonLdScript
        data={marketingPageGraph({
          path: "/faq",
          name: faqTitle,
          description: faqDescription,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Learn", path: "/learn" },
            { name: "FAQ", path: "/faq" },
          ],
        })}
      />
      <JsonLdScript data={faqPageGraph(faqGroups)} />
      <section className="subhero section-shell">
        <p className="eyebrow">FAQ</p>
        <h1>Questions, answered directly.</h1>
        <p>Mechanics, control, cost, governance and end of life.</p>
        <p>All figures describe the current design and may change before launch.</p>
      </section>
      <section className="faq-section section-shell full-faq">
        {linkFaqGroups(faqGroups).map((group) => (
          <div className="faq-group" key={group.id}>
            <h2 id={group.id}>{group.title}</h2>
            <FaqList items={group.items} />
          </div>
        ))}
      </section>
    </main>
  );
}

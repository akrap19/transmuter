import { GlossaryLink } from "@/components/brand/glossary-link";

export function OverviewSection() {
  return (
    <section id="overview">
      <h2>Overview</h2>
      <p>
        Most tokens leave holders with nothing when they end. Transmuter writes the reserves, the
        governed runway and the recovery rules into the contract before launch, so what stands behind a
        token can be read on-chain at any moment and returned to holders at any time.
      </p>
      <p>
        Every token launched here carries funded, non-custodial reserves from the first block, and{" "}
        <GlossaryLink id="pools">pools</GlossaryLink> that its holders own, which nobody can pull or drain.
        Holders can redeem whenever they choose, not only at the end. If the project does end, the
        reserves are unwound and every remaining holder redeems their share.
      </p>
      <p>Transmuter launches on Solana.</p>
    </section>
  );
}

import { GlossaryLink } from "@/components/brand/glossary-link";

export function GlossarySection() {
  return (
    <section>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>In one line</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <GlossaryLink id="eol-token">
                  <strong>EOL token</strong>
                </GlossaryLink>
              </td>
              <td>
                The token a project launches here. Carries its own reserves from the first block and a
                defined procedure for what happens if the project ends.
              </td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="dao-token">
                  <strong>DAO token</strong>
                </GlossaryLink>
              </td>
              <td>The protocol governance token. It is itself an EOL token, with its own reserves.</td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="reserve-assets">
                  <strong>Basket</strong>
                </GlossaryLink>
              </td>
              <td>The set of reserve assets backing one token. The creator picks them at launch.</td>
            </tr>
            <tr>
              <td>
                <strong>Reserves</strong>
              </td>
              <td>
                Everything standing behind a token: its treasury, any USDC still waiting to be converted
                into the basket, and the cash side of its pools.
              </td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="treasury">
                  <strong>Treasury</strong>
                </GlossaryLink>
              </td>
              <td>
                The project&apos;s reserve holdings, held directly as the assets themselves. Non-custodial,
                grows from fees, redeemable at any time.
              </td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="pools">
                  <strong>Pools</strong>
                </GlossaryLink>
              </td>
              <td>
                Liquidity belonging to the token&apos;s holders, run by the contract so nobody can pull or
                drain it.
              </td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="escrow">
                  <strong>Escrow</strong>
                </GlossaryLink>
              </td>
              <td>
                The team&apos;s runway, held in USDC and released in tranches. Unspent escrow is paid to
                holders if the project ends.
              </td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="redemption-value">
                  <strong>Redemption value</strong>
                </GlossaryLink>
              </td>
              <td>
                What one token can claim from the reserves. Quantity based, so no price feed can move it.
              </td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="backing-ratio">
                  <strong>Backing ratio</strong>
                </GlossaryLink>
              </td>
              <td>
                Reserve value against market cap. Price based. Runs Mint to Scale, never prices a
                redemption.
              </td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="mint-to-scale">
                  <strong>Mint to Scale</strong>
                </GlossaryLink>
              </td>
              <td>Sells new supply above market when backing is low. Yearly budget 40% to 100%.</td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="end-of-life">
                  <strong>End of life</strong>
                </GlossaryLink>
              </td>
              <td>A 30-day vote and a 48-hour wait, then the contract unwinds the project.</td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="recovery">
                  <strong>Recovery</strong>
                </GlossaryLink>
              </td>
              <td>The share a holder gets back, as a quantity of each reserve asset.</td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="pro-rata-redemption">
                  <strong>Pro rata redemption</strong>
                </GlossaryLink>
              </td>
              <td>Redeem at any time, charged at the highest fee in the 12 months before.</td>
            </tr>
            <tr>
              <td>
                <GlossaryLink id="transfer-fee">
                  <strong>Transfer fee</strong>
                </GlossaryLink>
              </td>
              <td>0.60% to 2.00% on every transfer, set at launch, changeable by holder vote.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

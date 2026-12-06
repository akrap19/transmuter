export function SimulatorExplainer() {
  return (
    <section className="content-section section-shell simulator-explainer">
      <p className="eyebrow">WHAT THIS SHOWS</p>
      <h2>What holders can redeem, and when.</h2>
      <p>
        The simulator takes a launch set-up and walks it forward. It shows the share of the treasury and
        the pools a holder could redeem while the token is trading, and what a wind-down pays once end of
        life has run. It is a model, not a forecast of price.
      </p>
      <h2>How redemption value works</h2>
      <p>
        Redemption value is the reserves divided by the tokens that can claim them: the treasury basket,
        USDC not yet converted, and the cash side of the pools. It rises with fees, burns and Mint to
        Scale, and it can fall when people sell above it or when the reserve assets fall in price. Any
        holder can redeem at any time, not only after an end of life.
      </p>
      <h2>A worked example</h2>
      <p>
        Take 10 million supply, a $2 million raise, 60% public sale, 20% pools, 20% team on a 6 plus 18
        month vest, no investors, escrow of $1 million with nothing released at listing, and a 0.60%
        transfer fee. At listing, holders redeem against the treasury and the pools&apos; cash. At month
        6 the cliff releases a quarter of the team slice; the rest is still unvested. If the project
        ends there, that unvested remainder burns, unspent escrow comes back as USDC, the pools unwind,
        the fee is taken, and the rest is paid out in the assets.
      </p>
      <p>
        The yearly Mint to Scale budget is 40% to 100% of supply. Place mint events inside that range.
        Team tokens always vest; set Team to 0% for no team allocation. Escrow is optional. There is no
        DAO airdrop in this model.
      </p>
    </section>
  );
}

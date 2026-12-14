# /learn/launch-a-solana-token-with-reserves/

## Page setup

| | |
|---|---|
| Route | `/learn/launch-a-solana-token-with-reserves/` |
| Type | New page: guide |
| Status | Release 1 (single release) |
| Title tag | How to launch a Solana token with reserves behind it |
| Meta description | Launch free on Transmuter: pick a basket of reserve assets from BTC, SOL and USDC, and the token holds its own reserves from the first block. |
| Canonical | `https://www.transmuter.net/learn/launch-a-solana-token-with-reserves/` |
| Breadcrumb | Home > Learn > Launch with reserves |
| Linked from | /learn/ (Guides), sibling guides, /simulator/ text block |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/launch-a-solana-token-with-reserves/#article",
      "headline": "How do I launch a Solana token with reserves behind it?",
      "description": "Launch free on Transmuter: pick a basket of reserve assets from BTC, SOL and USDC, and the token holds its own reserves from the first block.",
      "url": "https://www.transmuter.net/learn/launch-a-solana-token-with-reserves/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/launch-a-solana-token-with-reserves/",
      "inLanguage": "en",
      "datePublished": "[YYYY-MM-DD]",
      "dateModified": "[YYYY-MM-DD, same as the visible date]",
      "author": { "@id": "https://www.transmuter.net/#organization" },
      "publisher": { "@id": "https://www.transmuter.net/#organization" },
      "isPartOf": { "@id": "https://www.transmuter.net/#website" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.transmuter.net/" },
        { "@type": "ListItem", "position": 2, "name": "Learn", "item": "https://www.transmuter.net/learn/" },
        { "@type": "ListItem", "position": 3, "name": "Launch with reserves", "item": "https://www.transmuter.net/learn/launch-a-solana-token-with-reserves/" }
      ]
    }
  ]
}
```

---

## Page copy

# How do I launch a Solana token with reserves behind it?

*Last updated: [date] · Transmuter team*

On Transmuter, launching is free. You pick a basket of one to five reserve assets (at launch the choice is BTC, SOL and USDC), and the token holds its own reserves from the first block. Every transfer pays a fee of 0.60% to 2.00%, and part of it goes to the treasury and the pools. End of life rules are set before trading starts.

## What backs the token

Transmuter is value recovery infrastructure for tokens on Solana. While a token is live, its reserves are:
- **the treasury basket,** in the reserve assets you picked;
- **USDC not yet converted** into the basket;
- **the pools' cash.**

A DAO pool can be added; it is optional. Holders own the pools and the treasury, and the contract manages them.

## Picking the basket

- One to five assets; at launch the choice is BTC, SOL and USDC. Three to four is the recommendation.
- Assets are collected by fixed ratios. The basket is never rebalanced and nothing in it is ever written off.
- Each token holds its own basket. There is no shared reserve, so no other token's treasury is mixed with yours.
- If a reserve asset is frozen, it is left out of redemptions until it can move.

## How the reserves grow

**From every transfer.** The first 0.60% of the fee splits like this:

| Share | Goes to |
|---|---|
| 0.20% | Transmuter |
| 0.15% | The treasury |
| 0.15% | The pools |
| 0.10% | Buys DAO tokens and burns them |

Anything you set above 0.60% goes to burn, the creator, the treasury or the pools.

**From Mint to Scale.** When backing is low, the contract sells new supply above the market price, paid in USDC plus 0.25%. Up to half of each mint pairs into the pools; the rest buys the basket. The premium opens at 50%, falls 2 points an hour, and rests at 2% after 24 hours. Each event can sell up to 25% of supply, within a yearly budget of 40% to 100%.

## What holders can redeem

Any holder can redeem at any time, in the assets themselves. They receive a share of each reserve asset, of USDC not yet converted and of the pools' cash, minus the redemption fee.

**Redemption value** is the reserves divided by the tokens that claim them. It rises with fees, burns and Mint to Scale. It can fall when people sell above it or when the reserve assets fall in price.

**Backing ratio** is the reserves against market cap. It is price-based, shown for display and used as the gate for Mint to Scale.

## The steps

1. Pick the reserve basket.
2. Set the transfer fee, between 0.60% and 2.00%.
3. Set the supply split: the public sale at least 25%, the pools at least 10%, the team at most 30% and investors at most 30%, both always vested.
4. Set the raise, and an escrow with its schedule if the project needs one.
5. Run the sale, at a fixed price or as an overflow sale. Deposits can be withdrawn until the sale closes, for a small fee, and are final once it closes; if finalisation fails, every depositor gets their USDC back.
6. After a 10-minute public countdown, the pools are seeded and claims open.

[How to run a presale buyers can check](/learn/run-a-presale-buyers-can-check/) covers steps 4 to 6 in full.

## What it costs

Launching is free. The transfer fee is set at launch, and holders can vote to change it at most three times in 12 months. Transmuter can cut its own share for every live token; a raise reaches only later launches. A partner launchpad may add its own fee on top.

Every launch feeds the DAO token: 0.10% of every transfer buys it and burns it, and a project that ends sends the rest of its end-of-life fee there.

## Related

- [How do I run a token presale buyers can check?](/learn/run-a-presale-buyers-can-check/)
- [What happens to a token when the team stops building?](/learn/what-happens-when-a-token-project-ends/)
- [Reserve assets, in the docs](/docs/#reserve-assets)
- [Simulator](/simulator/)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] Nothing open on this page beyond the preconditions in README.

# /learn/can-launch-liquidity-be-pulled/

## Page setup

| | |
|---|---|
| Route | `/learn/can-launch-liquidity-be-pulled/` |
| Type | New page: guide |
| Status | Release 1 (single release) |
| Title tag | Can the team pull liquidity after a token launch? |
| Meta description | On Transmuter, nobody can pull or drain a token's pools. A redemption takes only the redeemer's share; the pools unwind in full only at end of life. |
| Canonical | `https://www.transmuter.net/learn/can-launch-liquidity-be-pulled/` |
| Breadcrumb | Home > Learn > Liquidity |
| Linked from | /learn/ (Guides), /faq/ ("Can liquidity be pulled after launch?"), homepage guides row, sibling guides |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/can-launch-liquidity-be-pulled/#article",
      "headline": "Can the team pull the liquidity after a token launches?",
      "description": "On Transmuter, nobody can pull or drain a token's pools. A redemption takes only the redeemer's share; the pools unwind in full only at end of life.",
      "url": "https://www.transmuter.net/learn/can-launch-liquidity-be-pulled/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/can-launch-liquidity-be-pulled/",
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
        { "@type": "ListItem", "position": 3, "name": "Liquidity", "item": "https://www.transmuter.net/learn/can-launch-liquidity-be-pulled/" }
      ]
    }
  ]
}
```

---

## Page copy

# Can the team pull the liquidity after a token launches?

*Last updated: [date] · Transmuter team*

Not on Transmuter. A token's pools belong to its holders, and the contract manages them. Nobody can pull or drain them: not the creator, not Transmuter. At launch the pools take at least 10% of supply, paired at the sale price. A redemption takes only the redeemer's own share; the pools unwind in full only at end of life.

## Why buyers ask

When liquidity is pulled, a buyer still holds the token but has nothing left to sell it into. That is why liquidity is one of the first things buyers look at before they buy.

## How much liquidity a launch has

- **At least 10% of supply goes to the pools,** paired at the sale price.
- **At listing, the pools must be at least 10% of market cap.** Finalisation checks this. If the check fails, the launch voids and every depositor gets their USDC back.
- **Two pools, a SOL pool and a stablecoin pool,** each holding at least 20% of the liquidity. This minimum is provisional.
- **A DAO-token pool is optional,** at 10% to 20% of the liquidity.

## How the pools grow

- **Every transfer.** Of the first 0.60% of every transfer fee, 0.15% goes to the pools.
- **Mint to Scale.** When backing is low and new supply is sold, up to half of each mint pairs into the pools.

## Why the pools count for holders

The pools' cash is part of the reserves. A holder who redeems receives a share of it, alongside a share of the treasury and of any USDC not yet converted. A redemption takes only the redeemer's own share; the rest of the pools stays in place.

## When the pools unwind

In full, only at end of life. After a 30-day holder vote and a 48-hour wait, the pools are withdrawn, not sold. The end-of-life fee is taken, and what is left is paid out to holders in kind, together with the treasury.

## Who can change this

The reserves program can be upgraded so bugs can be fixed. For now that takes Transmuter's 3-of-5 multisig, with its own signers; later it will take Transmuter plus the DAO council or the DAO's holders. [Governance in the docs](/docs/#governance)

## Related

- [Locked liquidity, burned LP or pools nobody can pull](/learn/locked-liquidity-vs-pools-nobody-can-pull/)
- [What should a token buyer check before buying?](/learn/what-to-check-before-buying-a-token/)
- [How do I run a token presale buyers can check?](/learn/run-a-presale-buyers-can-check/)
- [Pools, in the glossary](/glossary/#pools)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] The 20% minimum per pool comes from the 20 November change list and is on /glossary. /docs (6 December) does not mention it. The team confirms it still holds, or the line comes off this page and the glossary together.
- [ ] Check "at least 10% of supply" and "at least 10% of market cap at listing" against /docs wording.

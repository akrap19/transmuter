# /learn/locked-liquidity-vs-pools-nobody-can-pull/

## Page setup

| | |
|---|---|
| Route | `/learn/locked-liquidity-vs-pools-nobody-can-pull/` |
| Type | New page: guide (comparison) |
| Status | Release 1 (single release) |
| Title tag | Locked liquidity, burned LP or pools nobody can pull |
| Meta description | A lock ends on a date. Burned LP stays forever but pays nobody. Transmuter's pools have no end date and are paid out to holders at end of life. |
| Canonical | `https://www.transmuter.net/learn/locked-liquidity-vs-pools-nobody-can-pull/` |
| Breadcrumb | Home > Learn > Liquidity compared |
| Linked from | /learn/ (Guides), /learn/can-launch-liquidity-be-pulled/ |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/locked-liquidity-vs-pools-nobody-can-pull/#article",
      "headline": "Locked liquidity, burned LP or pools nobody can pull: what is the difference?",
      "description": "A lock ends on a date. Burned LP stays forever but pays nobody. Transmuter's pools have no end date and are paid out to holders at end of life.",
      "url": "https://www.transmuter.net/learn/locked-liquidity-vs-pools-nobody-can-pull/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/locked-liquidity-vs-pools-nobody-can-pull/",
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
        { "@type": "ListItem", "position": 3, "name": "Liquidity compared", "item": "https://www.transmuter.net/learn/locked-liquidity-vs-pools-nobody-can-pull/" }
      ]
    }
  ]
}
```

---

## Page copy

# Locked liquidity, burned LP or pools nobody can pull: what is the difference?

*Last updated: [date] · Transmuter team*

A lock keeps liquidity in place until a set date, and then it can be withdrawn. Burning LP tokens keeps it in place for good, but it then belongs to nobody and nothing comes back to holders. On Transmuter, nobody can pull or drain a token's pools. A redemption takes only the redeemer's own share; the pools unwind in full only at end of life, when they are paid out to holders.

## Side by side

| | Locked LP | Burned LP | Transmuter pools |
|---|---|---|---|
| Can the team withdraw it? | Not until the lock ends | No | No |
| How long it holds | Until the lock date | Permanently | In full until end of life; a redemption takes only the redeemer's share |
| Who owns it | Whoever holds the LP tokens | Nobody | The token's holders; the contract manages the pools |
| Counts toward what holders can redeem | No | No | Yes, the pools' cash is part of the reserves |
| Grows after launch | Only if someone adds to it | Only if someone adds to it | 0.15% of every transfer, and up to half of each Mint to Scale |
| If the project ends | Can be withdrawn by the LP holder once the lock ends | Stays in the pool | Withdrawn, not sold, and paid out to holders in kind |

*Developer note: the first column holds row labels, not headings.*

## Locked liquidity

A lock holds the LP tokens in a contract until a set date. Buyers can check that date. After it, whoever holds the LP tokens can withdraw the liquidity, so the protection lasts as long as the lock.

## Burned LP

Burning sends the LP tokens to an address nobody controls. The liquidity can never be withdrawn. It also can never be paid out: if the project stops, the liquidity stays in the pool and holders get nothing back from it.

## Pools nobody can pull

Every Transmuter token has a SOL pool and a stablecoin pool, which take at least 10% of supply at launch. No instruction lets the creator or Transmuter pull or drain them. Their cash counts toward redemption, so a holder who redeems receives a share of it; a redemption takes only the redeemer's own share. At end of life, the pools unwind in full: they are withdrawn, not sold, and paid out in kind with the rest of the reserves, after the end-of-life fee.

The reserves program can be upgraded so bugs can be fixed. For now that takes Transmuter's 3-of-5 multisig, with its own signers; later it will take Transmuter plus the DAO council or the DAO's holders. [Governance in the docs](/docs/#governance)

## Related

- [Can the team pull the liquidity after a token launches?](/learn/can-launch-liquidity-be-pulled/)
- [What happens to a token when the team stops building?](/learn/what-happens-when-a-token-project-ends/)
- [Pools, in the glossary](/glossary/#pools)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] The team reads the Locked LP and Burned LP columns once. They describe common practice, not Transmuter, and answer engines will repeat them as fact.
- [ ] No lock provider or launchpad is named on this page (consultant decision).

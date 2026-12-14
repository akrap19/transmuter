# /learn/what-buyers-can-check-before-a-launch/

## Page setup

| | |
|---|---|
| Route | `/learn/what-buyers-can-check-before-a-launch/` |
| Type | New page: guide |
| Status | Waiting on a consultant decision. Do not build until confirmed |
| Title tag | What buyers can check before a token launch |
| Meta description | What a buyer can read in a Transmuter token's contract before buying: reserves, fees, allocations, escrow, pools, end of life and upgrades. |
| Canonical | `https://www.transmuter.net/learn/what-buyers-can-check-before-a-launch/` |
| Breadcrumb | Home > Learn > What buyers can check |
| Linked from | /learn/ (Guides), /faq/ ("How can buyers tell a team will not rug pull?"), sibling guides |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/what-buyers-can-check-before-a-launch/#article",
      "headline": "What can buyers check before a token launch?",
      "description": "What a buyer can read in a Transmuter token's contract before buying: reserves, fees, allocations, escrow, pools, end of life and upgrades.",
      "url": "https://www.transmuter.net/learn/what-buyers-can-check-before-a-launch/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/what-buyers-can-check-before-a-launch/",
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
        { "@type": "ListItem", "position": 3, "name": "What buyers can check", "item": "https://www.transmuter.net/learn/what-buyers-can-check-before-a-launch/" }
      ]
    }
  ]
}
```

---

## Page copy

# What can buyers check before a token launch?

*Last updated: [date] · Transmuter team*

On Transmuter, a buyer can read the terms of a launch in the contract before depositing: the reserve basket, the transfer fee, the team and investor allocations, the escrow schedule, the pools, the end of life rules and who can upgrade the program. Buyers can check the contract instead of taking your word.

## The list

| What a buyer checks | What a Transmuter token shows |
|---|---|
| What backs the token | Its own basket of 1 to 5 of BTC, SOL and USDC, plus USDC not yet converted and the pools' cash |
| Whether they can get out | Any holder can redeem at any time, in the reserve assets, minus the redemption fee |
| The transfer fee | 0.60% to 2.00%, set at launch. Holders can vote to change it at most three times in 12 months |
| The team allocation | At most 30% of supply, always vested, nothing released at listing |
| Investor allocations | At most 30% of supply, always vested. Vesting cannot be changed after launch |
| The sale | At least 25% of supply. Deposits final once the sale closes. If finalisation fails, every depositor gets their USDC back. Unsold tokens burn |
| The runway | An optional escrow with a schedule fixed at launch. Only holders can halt, resume or advance it |
| The liquidity | Pools nobody can pull or drain, holding at least 10% of supply from launch |
| The ending | End of life rules set before trading: a 30-day holder vote at two-thirds, a 48-hour wait, then a payout in the reserve assets |
| Who can change the contract | The reserves program can be upgraded so bugs can be fixed. For now that takes Transmuter's 3-of-5 multisig, with its own signers; later it will take Transmuter plus the DAO council or the DAO's holders |
| Audit status | Not yet audited. The audit is planned for the first half of 2027, and nothing launches before it |

## What the contract does not check

Milestones attached to an escrow are published, but the contract does not check them. The escrow schedule is set in the contract, not left to promises. Whether the team delivers on its milestones is for holders to judge, and holders are the ones who can halt the escrow if it does not.

Redemption value is not fixed either. It rises with fees, burns and Mint to Scale, and it can fall when people sell above it or when the reserve assets fall in price.

## Why this matters for a founder

A buyer who can read these terms does not have to judge the team on its posts alone. For a founder raising through a presale, the conversation moves from the team's reputation to the terms in the contract.

## Related

- [How do I run a token presale buyers can check?](/learn/run-a-presale-buyers-can-check/)
- [Can the team pull the liquidity after a token launches?](/learn/can-launch-liquidity-be-pulled/)
- [For holders](/holders/)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] Consultant confirms the page goes ahead. If not, the table moves to /holders as a section and the FAQ answer links there instead.

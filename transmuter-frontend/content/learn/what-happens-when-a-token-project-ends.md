# /learn/what-happens-when-a-token-project-ends/

## Page setup

| | |
|---|---|
| Route | `/learn/what-happens-when-a-token-project-ends/` |
| Type | New page: guide |
| Status | Release 1 (single release) |
| Title tag | What happens to a token when the team stops building |
| Meta description | Holders can redeem at any time. If a project fails, a 30-day vote can end it, and the reserves are paid out to holders in the assets. |
| Canonical | `https://www.transmuter.net/learn/what-happens-when-a-token-project-ends/` |
| Breadcrumb | Home > Learn > End of life |
| Linked from | /learn/ (Guides), sibling guides, /holders/ (a link in its end of life section) |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/what-happens-when-a-token-project-ends/#article",
      "headline": "What happens to a token when the team stops building?",
      "description": "Holders can redeem at any time. If a project fails, a 30-day vote can end it, and the reserves are paid out to holders in the assets.",
      "url": "https://www.transmuter.net/learn/what-happens-when-a-token-project-ends/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/what-happens-when-a-token-project-ends/",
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
        { "@type": "ListItem", "position": 3, "name": "End of life", "item": "https://www.transmuter.net/learn/what-happens-when-a-token-project-ends/" }
      ]
    }
  ]
}
```

---

## Page copy

# What happens to a token when the team stops building?

*Last updated: [date] · Transmuter team*

On Transmuter, any holder can redeem at any time for a share of the reserves. If the project fails, end of life can be proposed. A 30-day vote needs two-thirds, with a 10% quorum, followed by a 48-hour wait. Then unvested team tokens burn, unspent escrow returns to holders in USDC, the pools unwind, and the rest is paid out in the reserve assets.

## Before anything ends

A holder does not have to wait for an end of life to get out. Redemption is open on any day, in the assets themselves: a share of each reserve asset, of USDC not yet converted and of the pools' cash, minus the redemption fee.

End of life is for the case where the project itself has stopped.

## What can open end of life

End of life can be proposed after any one of these:
- **Trouble.** The market price has sat near the redemption value for about a month.
- **Dead price reads.** Ten days without a usable price.
- **An escrow halt.** Holders have halted the escrow.
- **Transmuter opens the gate.**

A proposal needs two parties, and one of them must be the creator or a holder with 0.1% of supply.

## The vote

| Step | Rule |
|---|---|
| Vote | 30 days, passes at two-thirds |
| Quorum | 10%. After a vote that fails for lack of quorum, 7%, then 5% |
| Wait | 48 hours after the vote passes |
| Total | About one month from the proposal, up to two months from the first sign of trouble |

The DAO can cancel a passed end of life. Transmuter's 3-of-5 multisig can stop one in the 48 hours before it executes, and can overrule a DAO cancel. It can never start or force one.

## What happens when it executes

1. Unvested team tokens burn. Investor tokens never burn, and unsold sale tokens already burned at finalisation.
2. Unspent escrow is paid to holders in USDC. It is never taxed and not converted into reserve assets.
3. The pools unwind. They are withdrawn, not sold.
4. The end-of-life fee is taken.
5. What is left is paid out to holders in the reserve assets.

The payout is in kind, so holders bear no slippage at end of life.

The end-of-life fee is the highest transfer fee in the 12 months before the vote passed, and redemptions after the vote use the same rate. Every launch feeds the DAO token: 0.10% of every transfer buys it and burns it, and a project that ends sends the rest of its end-of-life fee there.

## If you hold the token

You do not have to wait for an end of life: you can redeem on any day. If one is proposed, holders vote on it. When it executes, you receive your share in the reserve assets, and your share of any unspent escrow in USDC.

## If you are launching

All of these rules are set before trading starts. A founder who launches on Transmuter tells buyers, in the contract, what happens if the project does not work out. Buyers can check the contract instead of taking your word.

## Related

- [How should team tokens vest at a token launch?](/learn/team-token-vesting/)
- [Escrow or vesting: what does each protect?](/learn/escrow-vs-vesting/)
- [What should a token buyer check before buying?](/learn/what-to-check-before-buying-a-token/)
- [For holders](/holders/)
- [End of life, in the docs](/docs/#end-of-life)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] /holders has had its change-list pass (developer list 1.2), since this page links to it.

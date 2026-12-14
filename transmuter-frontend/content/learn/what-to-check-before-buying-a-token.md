# /learn/what-to-check-before-buying-a-token/

## Page setup

| | |
|---|---|
| Route | `/learn/what-to-check-before-buying-a-token/` |
| Type | New page: guide, written for traders |
| Status | This release |
| Title tag | What to check before buying a token |
| Meta description | Before you buy a token, check what backs it, whether you can get out, who holds the supply, where the raise goes and who can change the contract. |
| Canonical | `https://www.transmuter.net/learn/what-to-check-before-buying-a-token/` |
| Breadcrumb | Home > Learn > Before you buy |
| Linked from | /learn/ (card "Buying a token?" and Guides), Learn menu ("Before you buy"), homepage guides row, /faq/ ("How can buyers tell a team will not rug pull?"), sibling guides |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/what-to-check-before-buying-a-token/#article",
      "headline": "What should a token buyer check before buying?",
      "description": "Before you buy a token, check what backs it, whether you can get out, who holds the supply, where the raise goes and who can change the contract.",
      "url": "https://www.transmuter.net/learn/what-to-check-before-buying-a-token/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/what-to-check-before-buying-a-token/",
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
        { "@type": "ListItem", "position": 3, "name": "Before you buy", "item": "https://www.transmuter.net/learn/what-to-check-before-buying-a-token/" }
      ]
    }
  ]
}
```

---

## Page copy

# What should a token buyer check before buying?

*Last updated: [date] · Transmuter team*

Check what the contract says, not what the team posts. Before you buy, look at what backs the token, whether you can get out without selling, how much of the supply the team and investors hold and when they can sell, whether the liquidity can be pulled, and who can change the contract. On a Transmuter token, all of this is set before trading starts.

## The checks

| Check | Why it matters | What a Transmuter token shows |
|---|---|---|
| What backs the token | If nothing does, selling into the market is your only way out | Its own reserves: a basket the creator picks (one to five assets; at launch the choice is BTC, SOL and USDC), plus USDC not yet converted and the pools' cash |
| Whether you can get out without selling | A thin market can leave you holding a token nobody buys | Any holder can redeem at any time, in the reserve assets, minus the redemption fee |
| Who holds the supply, and when they can sell | Allocations released at listing can be sold onto the people who just bought | Team at most 30%, investors at most 30%. Both always vested, nothing released at listing, and no schedule can change after launch |
| Whether the liquidity can be pulled | Pulled liquidity leaves you nothing to sell into | Pools nobody can pull or drain, holding at least 10% of supply from launch. A redemption takes only the redeemer's own share; the pools unwind in full only at end of life |
| Where the raised money goes | Money paid out at once can leave with the team | Escrow first, if the project sets one: it releases on a schedule fixed at launch, at most half at finalisation, and only holders can halt, resume or advance it. Then the pools, then the treasury |
| What trading costs | The fee comes out of every transfer | A transfer fee of 0.60% to 2.00%, set at launch. Holders can vote to change it at most three times in 12 months |
| What happens if the project stops | Without rules set in advance, nothing comes back | End of life: about a month of the price sitting near redemption value, a 30-day holder vote at two-thirds, a 48-hour wait, then a payout in the reserve assets. Unspent escrow is paid to holders in USDC |
| Who can change the contract | Whoever can upgrade the contract can change every line above | The reserves program can be upgraded so bugs can be fixed. For now that takes Transmuter's 3-of-5 multisig, with its own signers; later it will take Transmuter plus the DAO council or the DAO's holders |
| Whether it has been audited | An unaudited contract can hold bugs nobody has found | Not yet. The audit is planned for the first half of 2027, and nothing launches before it |

## If you are buying in a presale

Deposits can be withdrawn at any time until the sale closes, for a small fee. Once the sale closes, deposits are final. If a check fails at finalisation, the launch voids and every depositor gets their USDC back. The same checks apply to every launch, memecoins included.

## What the contract does not check

Milestones attached to an escrow are published, but the contract does not check them. Whether the team delivers is for holders to judge, and holders are the ones who can halt the escrow if it does not.

Redemption value is not fixed either. It is the reserves divided by the tokens that claim them. It rises with fees, burns and Mint to Scale, and it can fall when people sell above it or when the reserve assets fall in price.

## Related

- [Can the team pull the liquidity after a token launches?](/learn/can-launch-liquidity-be-pulled/)
- [What happens to a token when the team stops building?](/learn/what-happens-when-a-token-project-ends/)
- [For holders](/holders/)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] The team reads the "Why it matters" column once. It describes risks in general, not Transmuter, and answer engines will repeat it.
- [ ] Optional: the team adds one line on where in the app a buyer reads these values for a given token. Left out until the team names the screen.

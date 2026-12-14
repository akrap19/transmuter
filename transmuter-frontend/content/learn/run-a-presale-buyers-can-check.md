# /learn/run-a-presale-buyers-can-check/

## Page setup

| | |
|---|---|
| Route | `/learn/run-a-presale-buyers-can-check/` |
| Type | New page: guide |
| Status | Release 1 (single release) |
| Title tag | How to run a token presale buyers can check |
| Meta description | Sale rules set in the contract: USDC deposits, refunds if finalisation fails, unsold tokens burned, and reserves from the first block. |
| Canonical | `https://www.transmuter.net/learn/run-a-presale-buyers-can-check/` |
| Breadcrumb | Home > Learn > Presale |
| Linked from | /learn/ (Guides), /faq/ ("Can I run a presale on Transmuter?"), homepage guides row, sibling guides |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/run-a-presale-buyers-can-check/#article",
      "headline": "How do I run a token presale buyers can check?",
      "description": "Sale rules set in the contract: USDC deposits, refunds if finalisation fails, unsold tokens burned, and reserves from the first block.",
      "url": "https://www.transmuter.net/learn/run-a-presale-buyers-can-check/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/run-a-presale-buyers-can-check/",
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
        { "@type": "ListItem", "position": 3, "name": "Presale", "item": "https://www.transmuter.net/learn/run-a-presale-buyers-can-check/" }
      ]
    }
  ]
}
```

---

## Page copy

# How do I run a token presale buyers can check?

*Last updated: [date] · Transmuter team*

On Transmuter, the rules of the sale sit in the contract before anyone deposits. Buyers deposit USDC, and deposits are final once the sale closes. If a check fails at finalisation, the launch voids and every depositor gets their USDC back. Unsold sale tokens burn, and the token holds its own reserves from the first block.

## What buyers are asked to accept in a presale

A presale asks buyers to send money before the token trades. What happens to that money, how much of the supply the team holds and when it can sell, and whether liquidity stays in place are usually described in a post or a pitch document. Buyers then judge the team rather than the terms.

Transmuter is value recovery infrastructure for tokens on Solana. It puts those terms in the contract, so buyers can check the contract instead of taking your word.

## What you set before the sale opens

- **The reserve basket.** One to five assets; at launch the choice is BTC, SOL and USDC. Three to four are recommended. The token holds its own basket and shares no reserve with any other token.
- **The transfer fee.** Between 0.60% and 2.00% on every transfer.
- **The supply split.** The public sale is at least 25% of supply and the pools at least 10%. The team holds at most 30% and investors at most 30%, and both are always vested.
- **The raise and the escrow.** The total you raise, and how much of it goes to an escrow for development, if you set one.
- **The sale format.** Fixed price or overflow.
- **End of life rules.** Set before trading starts, like everything above.

## Two sale formats

**Fixed price, the default.** Every buyer pays the same price. If the sale does not sell out, the pools pair only the share that sold, and unsold sale tokens and unpaired pool tokens burn.

**Overflow, optional.** Supply is fixed and the price rises with demand. You set a target and a cap. At or above the target, the listing price is the money raised divided by the tokens on sale. Below the target, the launch voids and every depositor gets their USDC back.

## How the sale runs

1. **Deposits.** Buyers deposit USDC during the sale. Deposits can be withdrawn at any time until the sale closes, for a small fee.
2. **Close.** Once the sale closes, deposits are final.
3. **Finalisation.** The contract checks the launch: the pools at least 10% of market cap at listing, the treasury at least 8%, and backing at least 18% combined. If a check fails, the launch voids and every depositor gets their USDC back. The same checks apply to every launch, memecoins included.
4. **Countdown.** A 10-minute public countdown starts.
5. **Launch.** The pools are seeded and claims open in one step. The escrow is funded, and unsold sale tokens burn.

## Where the money goes

The USDC raised is used in this order:
1. The escrow is funded, if you set one.
2. The pools are paired at the sale price.
3. What remains goes to the treasury.

In an overflow sale, the escrow stays at the amount you declared. The money above the target goes to the pools first, then to the treasury.

The treasury's USDC is then converted into the reserve basket in a separate step that anyone can run. Until it is converted, it still counts as reserves.

The escrow releases on its schedule by itself. At most half of it can be released at finalisation. Only holders can halt, resume or advance the schedule, and unspent escrow is paid to holders in USDC if the project reaches end of life.

Milestones attached to an escrow are published, but the contract does not check them. The schedule is set in the contract, not left to promises.

## What buyers can check after launch

- **The treasury.** No instruction lets the creator or Transmuter take it. It moves only by redemption, a holder-voted draw into escrow, or end of life. The one exception: up to 10% of the treasury a year can move into escrow, proposed by the creator, passed by holders and approved by the DAO council or Transmuter. That draw lowers redemption value.
- **The pools.** Nobody can pull or drain them.
- **The vesting.** Team and investor vesting is fixed at launch. Nobody can add or change an entry afterwards.
- **Redemption.** Any holder can redeem their share at any time, in the reserve assets themselves.
- **Upgrades.** The reserves program can be upgraded so bugs can be fixed. For now that takes Transmuter's 3-of-5 multisig, with its own signers; later it will take Transmuter plus the DAO council or the DAO's holders. [Governance in the docs](/docs/#governance)

## What it costs

Launching is free. The transfer fee is 0.60% to 2.00%, and holders can vote to change it at most three times in 12 months. A partner launchpad may add its own fee on top.

## Related

- [How should team tokens vest at a token launch?](/learn/team-token-vesting/)
- [Escrow or vesting: what does each protect?](/learn/escrow-vs-vesting/)
- [Can the team pull the liquidity after a token launches?](/learn/can-launch-liquidity-be-pulled/)
- [What should a token buyer check before buying?](/learn/what-to-check-before-buying-a-token/)
- [The public sale, in the docs](/docs/#the-public-sale)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] Match the figures in "What you set", "Two sale formats", "How the sale runs" and "Where the money goes" word for word against /docs (6 December): 25%, 10%, 8%, 18%, the funding order and the overflow rule. They were read from the live page through a tool that summarises, so the exact wording needs one check.
- [ ] /docs anchor `#the-public-sale` exists.

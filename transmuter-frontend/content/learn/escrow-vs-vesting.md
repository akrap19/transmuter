# /learn/escrow-vs-vesting/

## Page setup

| | |
|---|---|
| Route | `/learn/escrow-vs-vesting/` |
| Type | New page: guide (comparison) |
| Status | Release 1 (single release) |
| Title tag | Escrow or vesting: what each protects at a token launch |
| Meta description | Vesting covers team and investor tokens. Escrow covers the money raised for development. How each works on Transmuter, side by side. |
| Canonical | `https://www.transmuter.net/learn/escrow-vs-vesting/` |
| Breadcrumb | Home > Learn > Escrow or vesting |
| Linked from | /learn/ (Guides), sibling guides |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/escrow-vs-vesting/#article",
      "headline": "Escrow or vesting: what does each protect?",
      "description": "Vesting covers team and investor tokens. Escrow covers the money raised for development. How each works on Transmuter, side by side.",
      "url": "https://www.transmuter.net/learn/escrow-vs-vesting/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/escrow-vs-vesting/",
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
        { "@type": "ListItem", "position": 3, "name": "Escrow or vesting", "item": "https://www.transmuter.net/learn/escrow-vs-vesting/" }
      ]
    }
  ]
}
```

---

## Page copy

# Escrow or vesting: what does each protect?

*Last updated: [date] · Transmuter team*

They protect different things. Vesting covers the tokens held by the team and investors, so they cannot sell at listing. Escrow covers the money raised for development, so it reaches the team on a schedule rather than at once. For funds raised in a token sale, the answer is escrow. On Transmuter, a project can use both.

## Side by side

| | Vesting | Escrow |
|---|---|---|
| Covers | Team and investor tokens | The money raised for development |
| Required | Always, for any team or investor allocation | Optional. A memecoin has none |
| Size | Team at most 30% of supply, investors at most 30% | Set by the project |
| At the start | Nothing released at listing | At most half released at finalisation |
| How it releases | A cliff releases what has built up, then the schedule continues | On its schedule, by itself |
| Who can change it | Nobody. Fixed at launch | Only holders: halt, resume or advance |
| At end of life | Unvested team tokens burn; investor tokens never burn | Unspent escrow is paid to holders in USDC, never taxed |

## Vesting

The team allocation is capped at 30% of supply and investors at 30%, and both are always vested. Vesting starts at sale finalisation, and nothing is released at listing. With a 6-month cliff and 18 months of vesting after it, a quarter of the allocation releases at month 6. Once set at launch, no schedule can be added to or changed. [Full guide](/learn/team-token-vesting/)

## Escrow

Escrow is the runway. It is funded first from the money raised, before the pools and the treasury. It always has a schedule, set at launch, and it releases on that schedule by itself. Holders can halt it, resume it or advance it; nobody else can. If holders halt it, that also opens the gate to an end of life.

Milestones are published with the escrow, but the contract does not check them. The schedule is set in the contract, not left to promises.

One more way money reaches escrow: up to 10% of the treasury a year can move into it. The creator proposes it, holders pass it, and the DAO council or Transmuter approves it. It lowers redemption value, and at most half of what it adds can be released when it executes.

## Which to use

- **A project raising money for development:** both. Vesting for the team's and investors' tokens, escrow for the runway.
- **A project with no team allocation:** escrow only, if it raises for development.
- **A memecoin:** no escrow and no investors.

## Related

- [How do I run a token presale buyers can check?](/learn/run-a-presale-buyers-can-check/)
- [How should team tokens vest at a token launch?](/learn/team-token-vesting/)
- [What happens to a token when the team stops building?](/learn/what-happens-when-a-token-project-ends/)
- [Escrow, in the glossary](/glossary/#escrow)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] Nothing open on this page beyond the preconditions in README.

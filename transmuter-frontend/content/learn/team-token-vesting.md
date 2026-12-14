# /learn/team-token-vesting/

## Page setup

| | |
|---|---|
| Route | `/learn/team-token-vesting/` |
| Type | New page: guide |
| Status | Release 1 (single release) |
| Title tag | How team tokens vest at a token launch |
| Meta description | Team tokens capped at 30%, always vested, nothing released at listing, and burned at end of life if still unvested. |
| Canonical | `https://www.transmuter.net/learn/team-token-vesting/` |
| Breadcrumb | Home > Learn > Team token vesting |
| Linked from | /learn/ (Guides), /faq/ ("Can the team dump their tokens at listing?"), homepage guides row, sibling guides |

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://www.transmuter.net/learn/team-token-vesting/#article",
      "headline": "How should team tokens vest at a token launch?",
      "description": "Team tokens capped at 30%, always vested, nothing released at listing, and burned at end of life if still unvested.",
      "url": "https://www.transmuter.net/learn/team-token-vesting/",
      "mainEntityOfPage": "https://www.transmuter.net/learn/team-token-vesting/",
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
        { "@type": "ListItem", "position": 3, "name": "Team token vesting", "item": "https://www.transmuter.net/learn/team-token-vesting/" }
      ]
    }
  ]
}
```

---

## Page copy

# How should team tokens vest at a token launch?

*Last updated: [date] · Transmuter team*

On Transmuter, the team can hold at most 30% of supply, and those tokens are always vested. Nothing is released at listing. A cliff releases what has built up by then, and vesting continues on the schedule after it. If the project reaches end of life, unvested team tokens burn. Investors can hold up to 30%, also vested, and their tokens never burn.

## The worry at listing

Buyers watch the team's allocation for one reason: a team that can sell on the first day can push the price down on the people who just bought. A vesting schedule answers that worry only if buyers can read it in the contract, and only if nobody can change it later.

## The rules for each allocation

| Allocation | Share of supply | At listing | At end of life |
|---|---|---|---|
| Team | At most 30% | Nothing released; always vested | Unvested tokens burn |
| Investors | At most 30% | Nothing released; always vested | Never burn |
| Public sale | At least 25% | Claimable at launch | Held by buyers |
| Unsold sale tokens | What the sale did not sell | Already burned at finalisation | |

- Vesting starts at sale finalisation.
- Every schedule is fixed at launch. Nobody can add or change an entry afterwards.
- A memecoin has no investor allocation. A project with no team allocation sets none at all.

## A worked example

A team sets a 6-month cliff followed by 18 months of vesting. Nothing is released at listing. At month 6, the cliff releases what has built up: a quarter of the team allocation. The rest releases over the following 18 months.

The [simulator](/simulator/) shows the same schedule with your own inputs.

## Why unvested team tokens burn at end of life

If holders vote a project to end of life, the team allocation that has not vested yet burns before the payout. That leaves fewer tokens claiming the reserves, so the reserves are shared among the holders who remain. A team that stops building cannot keep collecting its allocation from a project it has left.

Investor tokens do not burn. Investors paid for their allocation, and they are paid out with every other holder.

## What vesting does not cover

Vesting covers tokens. It says nothing about the money raised for development. On Transmuter that money can sit in an escrow with its own schedule, which holders can halt. [Escrow or vesting: what does each protect?](/learn/escrow-vs-vesting/)

## Related

- [How do I run a token presale buyers can check?](/learn/run-a-presale-buyers-can-check/)
- [What happens to a token when the team stops building?](/learn/what-happens-when-a-token-project-ends/)
- [Allocations, in the docs](/docs/#launching-a-token)

---

*Contracts are not yet audited. The audit is planned for the first half of 2027, and nothing launches before it. Figures describe the current design and may change before launch.*

---

## Before publishing

- [ ] "Investors paid for their allocation" is the reason given for investor tokens never burning. Confirm the team is happy with that sentence, or cut it and keep only "Investor tokens do not burn."
- [ ] Check "Public sale: at least 25%" and "Vesting starts at sale finalisation" against /docs wording.

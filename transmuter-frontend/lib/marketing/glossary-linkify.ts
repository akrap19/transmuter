import type { FaqGroup } from "@/lib/marketing/faq-data";
import { routes } from "@/lib/routes";

export type GlossaryPhrase = {
  id: string
  phrase: string
}

/** Longer phrases first so "EOL tokens" wins over "EOL token". */
export const glossaryPhrases: GlossaryPhrase[] = [
  { id: "mint-to-scale", phrase: "Mint to Scale" },
  { id: "pro-rata-redemption", phrase: "pro rata redemption" },
  { id: "redemption-value", phrase: "redemption value" },
  { id: "backing-ratio", phrase: "backing ratio" },
  { id: "transfer-fee", phrase: "transfer fee" },
  { id: "reserve-assets", phrase: "reserve assets" },
  { id: "reserve-assets", phrase: "reserve asset" },
  { id: "eol-token", phrase: "EOL tokens" },
  { id: "eol-token", phrase: "EOL token" },
  { id: "dao-token", phrase: "DAO tokens" },
  { id: "dao-token", phrase: "DAO token" },
  { id: "end-of-life", phrase: "end of life" },
  { id: "escrow", phrase: "escrow" },
  { id: "treasury", phrase: "treasury" },
  { id: "pools", phrase: "pools" },
]

export type TextPart = {
  text: string
  href?: string
}

export type LinkedFaqAnswer = {
  text: string
  parts: TextPart[]
}

export type LinkedFaqItem = {
  question: string
  answers: LinkedFaqAnswer[]
}

export type LinkedFaqGroup = {
  id: string
  title: string
  items: LinkedFaqItem[]
}

function isWordChar(char: string | undefined): boolean {
  return Boolean(char && /[A-Za-z0-9]/.test(char))
}

function findPhrase(text: string, phrase: string): number {
  const haystack = text.toLowerCase()
  const needle = phrase.toLowerCase()
  let from = 0

  while (from <= haystack.length - needle.length) {
    const at = haystack.indexOf(needle, from)
    if (at === -1) return -1
    const beforeOk = !isWordChar(text[at - 1])
    const afterOk = !isWordChar(text[at + phrase.length])
    if (beforeOk && afterOk) return at
    from = at + 1
  }

  return -1
}

export function glossaryHref(id: string): string {
  return `${routes.glossary}/#${id}`
}

/** Link the first unused glossary phrase in `text`, then the rest. */
const markdownLinkPattern = /\[([^\]]+)\]\((\/[^)]+)\)/g;

function splitMarkdownPathLinks(text: string, usedIds: Set<string>): TextPart[] {
  const parts: TextPart[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(markdownLinkPattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push(...splitGlossaryLinks(text.slice(lastIndex, index), usedIds));
    }
    parts.push({ text: match[1], href: match[2] });
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(...splitGlossaryLinks(text.slice(lastIndex), usedIds));
  }

  return parts.filter((part) => part.text.length > 0);
}

export function splitGlossaryLinks(text: string, usedIds: Set<string>): TextPart[] {
  if (!text) return []

  let best: { start: number; end: number; id: string } | null = null
  for (const { id, phrase } of glossaryPhrases) {
    if (usedIds.has(id)) continue
    const start = findPhrase(text, phrase)
    if (start === -1) continue
    const end = start + phrase.length
    if (!best || start < best.start || (start === best.start && end > best.end)) {
      best = { start, end, id }
    }
  }

  if (!best) return [{ text }]

  usedIds.add(best.id)
  const href = glossaryHref(best.id)
  return [
    ...splitGlossaryLinks(text.slice(0, best.start), usedIds),
    { text: text.slice(best.start, best.end), href },
    ...splitGlossaryLinks(text.slice(best.end), usedIds),
  ].filter((part) => part.text.length > 0)
}

export function linkFaqGroups(groups: FaqGroup[]): LinkedFaqGroup[] {
  const usedIds = new Set<string>()
  return groups.map((group) => ({
    id: group.id,
    title: group.title,
    items: group.items.map((item) => ({
      question: item.question,
      answers: item.answers.map((text) => ({
        text,
        parts: splitMarkdownPathLinks(text, usedIds),
      })),
    })),
  }))
}

export function linkFaqItems(items: FaqGroup["items"]): LinkedFaqItem[] {
  return linkFaqGroups([{ id: "local", title: "", items }])[0].items
}

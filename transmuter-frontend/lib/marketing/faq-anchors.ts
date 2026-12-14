/** Stable fragment IDs for FAQ questions (hub and in-page links). */
export function faqQuestionId(question: string): string {
  return question
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function faqQuestionHref(question: string): string {
  return `/faq/#${faqQuestionId(question)}`;
}
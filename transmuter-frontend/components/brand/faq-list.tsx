"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { faqQuestionId } from "@/lib/marketing/faq-anchors";
import type { LinkedFaqItem, TextPart } from "@/lib/marketing/glossary-linkify";

type FaqListProps = {
  items: LinkedFaqItem[]
}

export function FaqList({ items }: FaqListProps) {
  const [open, setOpen] = useState<number[]>([0]);

  function toggle(index: number) {
    setOpen((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  }

  return (
    <div className="faq-list" data-faq="">
      {items.map((item, index) => {
        const isOpen = open.includes(index);

        return (
          <article className={cn("faq-item", isOpen && "open")} id={faqQuestionId(item.question)} key={item.question}>
            <h3 className="faq-heading">
              <button
                aria-expanded={isOpen}
                className="faq-question"
                type="button"
                onClick={() => toggle(index)}
              >
                <span>{item.question}</span>
                <i aria-hidden />
              </button>
            </h3>
            {item.answers.map((answer, answerIndex) => (
              <p className={cn("faq-answer", answerIndex > 0 && "faq-answer-extra")} key={answer.text}>
                <FaqAnswer parts={answer.parts} />
              </p>
            ))}
          </article>
        );
      })}
    </div>
  );
}

function FaqAnswer({ parts }: { parts: TextPart[] }) {
  return parts.map((part, index) => {
    if (part.href) {
      return (
        <Link className="glossary-link" href={part.href} key={`${index}-${part.text}`}>
          {part.text}
        </Link>
      );
    }
    return <DocsAwareText key={`${index}-${part.text}`} text={part.text} />;
  });
}

function DocsAwareText({ text }: { text: string }) {
  const parts = text.split(/(\/docs(?:#[\w-]+)?)/g);
  if (parts.length === 1) return text;

  return parts.map((part, index) => {
    if (!part.startsWith("/docs")) return <span key={`${index}-${part}`}>{part}</span>;
    const [path, hash] = part.split("#");
    return (
      <Link href={hash ? `${path}#${hash}` : path} key={`${index}-${part}`}>
        {path}
      </Link>
    );
  });
}

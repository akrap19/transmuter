import type { ReactNode } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

function MarkdownLink({ href, children }: { href?: string; children?: ReactNode }) {
  if (!href) return <span>{children}</span>;
  if (href.startsWith("/")) {
    return (
      <Link className="text-link" href={href}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a className="text-link" href={href} rel={href.startsWith("http") ? "noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return (
    <Link className="text-link" href={href}>
      {children}
    </Link>
  );
}

export function GuideMarkdown({ markdown, className }: { markdown: string; className?: string }) {
  return (
    <div className={cn("guide-prose", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => <MarkdownLink href={href}>{children}</MarkdownLink>,
          table: ({ children }) => (
            <div className="guide-table-wrap">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
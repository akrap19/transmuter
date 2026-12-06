import Link from "next/link";
import { glossaryHref } from "@/lib/marketing/glossary-linkify";

type GlossaryLinkProps = {
  id: string
  children: React.ReactNode
}

export function GlossaryLink({ id, children }: GlossaryLinkProps) {
  return (
    <Link className="glossary-link" href={glossaryHref(id)}>
      {children}
    </Link>
  );
}

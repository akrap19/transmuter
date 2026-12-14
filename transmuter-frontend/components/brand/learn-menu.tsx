"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  learnMenuFooterLinks,
  learnMenuGroups,
  learnMenuHubLink,
} from "@/lib/marketing/nav";
import { isActivePath, routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const isAnchor = (href: string) => href.includes("#");

function isLearnPath(pathname: string) {
  return pathname === routes.learn || pathname.startsWith(`${routes.learn}/`);
}

export function LearnMenu({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const sectionActive =
    isLearnPath(pathname) ||
    learnMenuGroups.some((group) =>
      group.links.some((link) => !isAnchor(link.href) && isActivePath(pathname, link.href)),
    ) ||
    learnMenuFooterLinks.some((link) => isActivePath(pathname, link.href));

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function handleNavigate() {
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div className={cn("learn-dropdown", open && "is-open")} ref={rootRef}>
      <div className="learn-trigger-wrap">
        <Link
          className={cn("learn-trigger learn-trigger-link", sectionActive && "is-current")}
          href={routes.learn}
          onClick={handleNavigate}
        >
          Learn
        </Link>
        <button
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label="Learn menu"
          className="learn-trigger learn-trigger-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
        >
          <ChevronDown aria-hidden className="learn-chevron" size={14} />
        </button>
      </div>
      <div className="learn-menu learn-menu-wide" role="menu">
        <div className="learn-menu-columns">
          {learnMenuGroups.map((group) => (
            <div key={group.label}>
              <p className="learn-menu-group-label">{group.label}</p>
              {group.links.map((link) => {
                const current = !isAnchor(link.href) && isActivePath(pathname, link.href);
                return (
                  <Link
                    className={cn("learn-menu-rich-item", current && "is-current")}
                    href={link.href}
                    key={link.href}
                    role="menuitem"
                    onClick={handleNavigate}
                  >
                    <span>{link.label}</span>
                    <span>{link.hint}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
        <div className="learn-menu-footer">
          {learnMenuFooterLinks.map((link) => (
            <Link href={link.href} key={link.href} onClick={handleNavigate} role="menuitem">
              {link.label}
            </Link>
          ))}
          <Link
            className="learn-menu-everything"
            href={learnMenuHubLink.href}
            onClick={handleNavigate}
            role="menuitem"
          >
            {`${learnMenuHubLink.label} →`}
          </Link>
        </div>
      </div>
    </div>
  );
}
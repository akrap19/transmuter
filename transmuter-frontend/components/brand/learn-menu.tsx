"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

const MOBILE_QUERY = "(max-width: 1180px)";

// Center the panel under the trigger, then slide it just enough to stay on
// screen. It never overflows and never slams against the far left edge.
function placeLearnMenu(root: HTMLDivElement) {
  const menu = root.querySelector<HTMLElement>(".learn-menu");
  if (!menu || window.matchMedia(MOBILE_QUERY).matches) {
    root.style.removeProperty("--learn-menu-nudge");
    return;
  }

  const pad = 16;
  const viewport = window.innerWidth;
  const rootRect = root.getBoundingClientRect();
  const triggerCenter = rootRect.left + rootRect.width / 2;
  const menuWidth = Math.min(menu.offsetWidth, viewport - pad * 2);
  const naturalLeft = triggerCenter - menuWidth / 2;
  const maxLeft = Math.max(pad, viewport - pad - menuWidth);
  const left = Math.min(Math.max(naturalLeft, pad), maxLeft);
  root.style.setProperty("--learn-menu-nudge", `${Math.round(left - naturalLeft)}px`);
}

function isLearnPath(pathname: string) {
  return pathname === routes.learn || pathname.startsWith(`${routes.learn}/`);
}

export function LearnMenu({
  drawerOpen = false,
  onNavigate,
}: {
  drawerOpen?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const sectionActive =
    isLearnPath(pathname) ||
    learnMenuGroups.some((group) =>
      group.links.some((link) => !isAnchor(link.href) && isActivePath(pathname, link.href)),
    ) ||
    learnMenuFooterLinks.some((link) => isActivePath(pathname, link.href));

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const place = () => placeLearnMenu(root);
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open]);

  // Opening the mobile drawer reveals the Learn list and the Learn link together.
  // Closing the drawer resets it. The chevron can still collapse the list.
  useEffect(() => {
    if (!drawerOpen) {
      setOpen(false);
      return;
    }
    if (window.matchMedia(MOBILE_QUERY).matches) setOpen(true);
  }, [drawerOpen]);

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

  // The word "Learn" is always a plain link to the hub (on mobile too). The
  // chevron button is the disclosure that opens/closes the submenu.
  return (
    <div
      className={cn("learn-dropdown", open && "is-open")}
      ref={rootRef}
      onMouseEnter={() => {
        if (rootRef.current) placeLearnMenu(rootRef.current);
      }}
    >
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
          aria-label={open ? "Hide Learn menu" : "Show Learn menu"}
          className="learn-trigger learn-trigger-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
        >
          <ChevronDown aria-hidden className="learn-chevron" size={16} />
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
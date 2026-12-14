"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand/brand-mark";
import { LearnMenu } from "@/components/brand/learn-menu";
import { headerPrimaryLinks, type SiteLink } from "@/lib/marketing/nav";
import { isActivePath, routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

function HeaderLinks({
  links,
  pathname,
  onNavigate,
}: {
  links: SiteLink[];
  pathname: string;
  onNavigate: () => void;
}) {
  return links.map((link) => {
    const current = !link.href.includes("#") && isActivePath(pathname, link.href);

    return (
      <Link className={cn(current && "is-current")} href={link.href} key={link.href} onClick={onNavigate}>
        {link.label}
      </Link>
    );
  });
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);

  if (pathname !== seenPath) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header" data-header="">
      <BrandMark />
      <button
        aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"}
        className="nav-toggle"
        type="button"
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
      </button>
      <nav className={cn("site-nav", open && "open")} data-nav="">
        <HeaderLinks links={headerPrimaryLinks} pathname={pathname} onNavigate={() => setOpen(false)} />
        <LearnMenu drawerOpen={open} onNavigate={() => setOpen(false)} />
        <div className="nav-wallet-slot" id="wallet-slot" />
        <Link className="nav-cta" href={routes.access} onClick={() => setOpen(false)}>
          Beta testing
        </Link>
      </nav>
    </header>
  );
}

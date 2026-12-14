"use client";

import Link from "next/link";
import { Cookie } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import {
  CONSENT_CHANGED,
  OPEN_COOKIE_SETTINGS,
  consentSummary,
  readConsent,
  writeConsent,
  type ConsentChoice,
} from "@/lib/consent/cookies";
import { routes } from "@/lib/routes";
import "./cookie-notice.css";

export function CookieNotice() {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    setChoice(stored);
    setOpen(stored === null);
    setReady(true);

    const sync = () => setChoice(readConsent());
    const show = () => setOpen(true);
    window.addEventListener(CONSENT_CHANGED, sync);
    window.addEventListener(OPEN_COOKIE_SETTINGS, show);
    return () => {
      window.removeEventListener(CONSENT_CHANGED, sync);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, show);
    };
  }, []);

  useEffect(() => {
    if (open) dialogRef.current?.focus();
  }, [open]);

  if (!ready || !open) return null;

  function choose(next: ConsentChoice) {
    writeConsent(next);
    setChoice(next);
    setOpen(false);
  }

  return (
    <div
      aria-describedby={`${titleId}-body`}
      aria-labelledby={titleId}
      className="cookie-notice"
      ref={dialogRef}
      role="dialog"
      tabIndex={-1}
    >
      <div className="cookie-notice-bar">
        <div className="cookie-notice-label" id={titleId}>
          <span aria-hidden className="cookie-notice-icon">
            <Cookie size={22} strokeWidth={2} />
          </span>
          <span>Cookies</span>
        </div>
        <p className="cookie-notice-copy" id={`${titleId}-body`}>
          One cookie remembers this choice. Google Analytics stays off until you allow it.{" "}
          <Link href={routes.cookies}>What we store</Link>.
          {choice ? <span className="cookie-notice-choice"> {consentSummary(choice)}.</span> : null}
        </p>
        <div className="cookie-notice-actions">
          <button className="nav-cta" onClick={() => choose("analytics")} type="button">
            Allow analytics
          </button>
          <button className="cookie-notice-secondary" onClick={() => choose("necessary")} type="button">
            Necessary only
          </button>
        </div>
      </div>
    </div>
  );
}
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
import "./storage-choice.css";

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
      className="storage-choice"
      ref={dialogRef}
      role="dialog"
      tabIndex={-1}
    >
      <div className="storage-choice-bar">
        <div className="storage-choice-label" id={titleId}>
          <span aria-hidden className="storage-choice-icon">
            <Cookie size={22} strokeWidth={2} />
          </span>
          <span>Cookies</span>
        </div>
        <p className="storage-choice-copy" id={`${titleId}-body`}>
          One cookie remembers this choice. Google Analytics stays off until you allow it.{" "}
          <Link href={routes.cookies}>What we store</Link>.
          {choice ? <span className="storage-choice-choice"> {consentSummary(choice)}.</span> : null}
        </p>
        <div className="storage-choice-actions">
          <button className="nav-cta" onClick={() => choose("analytics")} type="button">
            Allow analytics
          </button>
          <button className="storage-choice-secondary" onClick={() => choose("necessary")} type="button">
            Necessary only
          </button>
        </div>
      </div>
    </div>
  );
}
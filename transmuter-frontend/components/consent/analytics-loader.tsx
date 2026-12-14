"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import {
  CONSENT_CHANGED,
  analyticsBootstrapScript,
  clearAnalyticsCookies,
  googleTagId,
  gtagConsentUpdate,
  readConsent,
  type ConsentChoice,
} from "@/lib/consent/cookies";

function applyChoice(choice: ConsentChoice, resume: boolean) {
  const disableKey = `ga-disable-${googleTagId}`;
  if (choice === "necessary") {
    Reflect.set(window, disableKey, true);
    window.gtag?.("consent", "update", gtagConsentUpdate("necessary"));
    clearAnalyticsCookies();
    return;
  }
  Reflect.set(window, disableKey, false);
  window.gtag?.("consent", "update", gtagConsentUpdate("analytics"));
  if (resume) window.gtag?.("event", "page_view");
}

export function AnalyticsLoader() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [armed, setArmed] = useState(false);
  const [ready, setReady] = useState(false);
  const blocked = useRef(false);

  useEffect(() => {
    const sync = () => {
      const next = readConsent();
      setChoice(next);
      if (next === "analytics") setArmed(true);
    };
    sync();
    window.addEventListener(CONSENT_CHANGED, sync);
    return () => window.removeEventListener(CONSENT_CHANGED, sync);
  }, []);

  useEffect(() => {
    if (!ready || !choice || typeof window.gtag !== "function") return;
    const resume = choice === "analytics" && blocked.current;
    if (choice === "necessary") blocked.current = true;
    if (choice === "analytics") blocked.current = false;
    applyChoice(choice, resume);
  }, [choice, ready]);

  if (!armed) return null;

  return (
    <>
      <Script id="google-analytics" onReady={() => setReady(true)} strategy="afterInteractive">
        {analyticsBootstrapScript(googleTagId)}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`} strategy="afterInteractive" />
    </>
  );
}

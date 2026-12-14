"use client";

import { OPEN_COOKIE_SETTINGS } from "@/lib/consent/cookies";
import "./cookie-notice.css";

export function CookieSettingsButton() {
  return (
    <button
      className="cookie-settings-button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
      type="button"
    >
      Cookie settings
    </button>
  );
}

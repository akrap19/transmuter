"use client";

import { OPEN_COOKIE_SETTINGS } from "@/lib/consent/cookies";
import "./storage-choice.css";

export function CookieSettingsButton() {
  return (
    <button
      className="storage-choice-reopen"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
      type="button"
    >
      Cookie settings
    </button>
  );
}

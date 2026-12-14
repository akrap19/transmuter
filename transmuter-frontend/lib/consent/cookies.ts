/** First-party cookie that stores the visitor's analytics choice. */
export const CONSENT_COOKIE = "tm_consent";

/** Six months. After this the notice asks again. */
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

export const CONSENT_CHANGED = "tm-consent-change";
export const OPEN_COOKIE_SETTINGS = "tm-open-cookie-settings";

/** GA4 measurement id. Analytics cookies and the tag use this exact property. */
export const googleTagId = "G-BMKMCMG0SL";

export type ConsentChoice = "analytics" | "necessary";

export type StorageRecord = {
  name: string;
  kind: string;
  purpose: string;
  duration: string;
  party: string;
};

const analyticsCookieSuffix = googleTagId.slice(2);

export const necessaryStorage: StorageRecord[] = [
  {
    name: CONSENT_COOKIE,
    kind: "Cookie",
    purpose: "Remembers whether you allowed Google Analytics or kept the site to necessary storage only.",
    duration: "6 months",
    party: "Transmuter, on this site only. Set when you choose.",
  },
  {
    name: "walletName",
    kind: "Browser storage, not a cookie",
    purpose: "The wallet you connected, so the site can reconnect it. Written only after you connect a wallet.",
    duration: "Until you disconnect the wallet or clear site data",
    party: "Stays in this browser. Not sent to Google.",
  },
  {
    name: "tm-calc-open-panels",
    kind: "Browser storage, not a cookie",
    purpose: "Which advanced panels you opened in the simulator. The page does not use it to recognise you.",
    duration: "Until you clear site data",
    party: "Stays in this browser. Not sent to Transmuter or to Google.",
  },
];

export const analyticsStorage: StorageRecord[] = [
  {
    name: "_ga",
    kind: "Cookie",
    purpose: "Distinguishes browsers so Google Analytics can measure visits.",
    duration: "Up to 2 years (Google Analytics default)",
    party: "Google. Set only after you allow analytics.",
  },
  {
    name: `_ga_${analyticsCookieSuffix}`,
    kind: "Cookie",
    purpose: "Distinguishes sessions for the same visit measurement.",
    duration: "Up to 2 years (Google Analytics default)",
    party: "Google. Set only after you allow analytics.",
  },
];

export function parseConsent(cookieHeader: string): ConsentChoice | null {
  const prefix = `${CONSENT_COOKIE}=`;
  const raw = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix))
    ?.slice(prefix.length);
  if (raw === "analytics" || raw === "necessary") return raw;
  return null;
}

export function consentCookie(choice: ConsentChoice, secure: boolean): string {
  const secureAttr = secure ? "; Secure" : "";
  return `${CONSENT_COOKIE}=${choice}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secureAttr}`;
}

export function isAnalyticsCookieName(name: string): boolean {
  return name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name.startsWith("_gat");
}

export function analyticsCookieNames(cookieHeader: string): string[] {
  return cookieHeader
    .split(";")
    .map((part) => part.trim().split("=")[0] ?? "")
    .filter((name) => name.length > 0 && isAnalyticsCookieName(name));
}

export function expiredCookieAssignments(name: string, hostname: string): string[] {
  const domains = [hostname, `.${hostname}`];
  if (hostname.startsWith("www.")) {
    const root = hostname.slice(4);
    domains.push(root, `.${root}`);
  }
  return [
    `${name}=; Max-Age=0; Path=/`,
    ...domains.map((domain) => `${name}=; Max-Age=0; Path=/; Domain=${domain}`),
  ];
}

export function gtagConsentUpdate(choice: ConsentChoice) {
  return {
    analytics_storage: choice === "analytics" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "denied",
    personalization_storage: "denied",
    security_storage: "granted",
  } as const;
}

/**
 * Queues Google Analytics. Config runs only when the choice cookie is still
 * `analytics` at the moment the script executes. Advertising storage stays denied.
 */
export function analyticsBootstrapScript(id: string): string {
  const granted = JSON.stringify(gtagConsentUpdate("analytics"));
  const denied = JSON.stringify(gtagConsentUpdate("necessary"));
  return `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
var tmChoice=(document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([^;]*)/)||[])[1];
gtag('consent','default',tmChoice==='analytics'?${granted}:${denied});
if(tmChoice==='analytics'){
gtag('js',new Date());
gtag('config',${JSON.stringify(id)});
}`;
}

export function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  return parseConsent(document.cookie);
}

export function writeConsent(choice: ConsentChoice): void {
  const secure = window.location.protocol === "https:";
  document.cookie = consentCookie(choice, secure);
  window.dispatchEvent(new Event(CONSENT_CHANGED));
}

export function clearAnalyticsCookies(): void {
  const names = analyticsCookieNames(document.cookie);
  for (const name of names) {
    for (const assignment of expiredCookieAssignments(name, window.location.hostname)) {
      document.cookie = assignment;
    }
  }
}

export function consentSummary(choice: ConsentChoice): string {
  return choice === "analytics" ? "Analytics allowed" : "Necessary only";
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

import { describe, expect, it } from "vitest";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE_SECONDS,
  analyticsBootstrapScript,
  analyticsCookieNames,
  consentCookie,
  expiredCookieAssignments,
  googleTagId,
  gtagConsentUpdate,
  parseConsent,
} from "@/lib/consent/cookies";

describe("cookie consent", () => {
  it("reads only an explicit analytics or necessary choice", () => {
    expect(parseConsent("")).toBeNull();
    expect(parseConsent("other=1")).toBeNull();
    expect(parseConsent(`${CONSENT_COOKIE}=accepted`)).toBeNull();
    expect(parseConsent(`theme=dark; ${CONSENT_COOKIE}=analytics`)).toBe("analytics");
    expect(parseConsent(`${CONSENT_COOKIE}=necessary; _ga=1`)).toBe("necessary");
  });

  it("stores the choice for six months and marks it Secure only on https", () => {
    expect(consentCookie("necessary", false)).toBe(
      `${CONSENT_COOKIE}=necessary; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax`,
    );
    expect(consentCookie("analytics", true)).toContain("; Secure");
    expect(CONSENT_MAX_AGE_SECONDS).toBe(60 * 60 * 24 * 180);
  });

  it("names the Google Analytics cookies this property sets", () => {
    expect(analyticsCookieNames("_ga=1; tm_consent=analytics; _ga_BMKMCMG0SL=1; _gid=1")).toEqual([
      "_ga",
      "_ga_BMKMCMG0SL",
      "_gid",
    ]);
    expect(expiredCookieAssignments("_ga", "www.transmuter.net")).toEqual([
      "_ga=; Max-Age=0; Path=/",
      "_ga=; Max-Age=0; Path=/; Domain=www.transmuter.net",
      "_ga=; Max-Age=0; Path=/; Domain=.www.transmuter.net",
      "_ga=; Max-Age=0; Path=/; Domain=transmuter.net",
      "_ga=; Max-Age=0; Path=/; Domain=.transmuter.net",
    ]);
  });

  it("configures analytics only while the choice is still allow, and keeps advertising denied", () => {
    const script = analyticsBootstrapScript(googleTagId);
    expect(script.indexOf("gtag('consent','default'")).toBeLessThan(script.indexOf("gtag('config'"));
    expect(script.indexOf("if(tmChoice==='analytics')")).toBeLessThan(script.indexOf("gtag('config'"));
    expect(script).toContain(`"analytics_storage":"granted"`);
    expect(script).toContain(`"analytics_storage":"denied"`);
    expect(script).toContain(`"ad_storage":"denied"`);
    expect(script).toContain(`"ad_user_data":"denied"`);
    expect(script).toContain(`"ad_personalization":"denied"`);
    expect(script).toContain(`gtag('config',"${googleTagId}")`);
    expect(gtagConsentUpdate("necessary").analytics_storage).toBe("denied");
    expect(gtagConsentUpdate("analytics").ad_storage).toBe("denied");
  });
});

import type { Metadata } from "next";
import { StorageList } from "@/components/consent/storage-list";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { analyticsStorage, googleTagId, necessaryStorage } from "@/lib/consent/cookies";
import { routes, teamEmail } from "@/lib/routes";
import { marketingPageGraph } from "@/lib/seo/json-ld";
import { marketingPageMetadata } from "@/lib/seo/page-metadata";
import "./cookies.css";

const title = "Cookies";
const description =
  "What Transmuter stores in the browser: one necessary choice cookie, on-device wallet and simulator storage, and Google Analytics only if you allow it.";

export const metadata: Metadata = marketingPageMetadata({
  path: routes.cookies,
  title,
  description,
});

export default function CookiesPage() {
  return (
    <main>
      <JsonLdScript
        data={marketingPageGraph({
          path: routes.cookies,
          name: title,
          description,
          breadcrumbs: [
            { name: "Transmuter", path: routes.home },
            { name: "Cookies", path: routes.cookies },
          ],
        })}
      />
      <section className="subhero section-shell">
        <p className="eyebrow">COOKIES</p>
        <h1>What this site stores.</h1>
        <p>
          Analytics does not run until you allow it. Necessary only is the same kind of action as Allow analytics: one
          click, stored for six months. This page lists the storage the site actually uses.
        </p>
      </section>
      <section className="content-section section-shell">
        <p className="eyebrow">NECESSARY</p>
        <h2>Stored without a separate opt-in.</h2>
        <p>
          The choice cookie is required to remember that you refused analytics, and to avoid asking on every page. The
          wallet and simulator entries stay on your device. They are not advertising and they are not sent to Google.
        </p>
        <StorageList items={necessaryStorage} />
      </section>
      <section className="content-section section-shell">
        <p className="eyebrow">ANALYTICS</p>
        <h2>Google Analytics, only if you allow it.</h2>
        <p>
          Measurement ID {googleTagId}. The script is loaded from googletagmanager.com only after you choose Allow
          analytics. Until then, no analytics request is sent. Google receives the page address, browser and device
          data, an identifier in the cookies below, and an approximate location derived from your IP address. Google
          Analytics 4 does not store the full IP address. Advertising storage stays off. Google processes this data in
          the United States.
        </p>
        <StorageList items={analyticsStorage} />
      </section>
      <section className="content-section section-shell">
        <p className="eyebrow">YOUR CHOICE</p>
        <h2>Change it whenever you want.</h2>
        <p>
          Cookie settings in the footer opens the same two actions. Choosing Necessary only after a previous allow
          deletes the Google Analytics cookies in this browser and tells the tag to stop analytics storage. Later pages
          do not load the tag again. You can also block cookies in the browser. Blocking the necessary cookie brings
          the notice back on each visit. Questions: {teamEmail}.
        </p>
      </section>
    </main>
  );
}

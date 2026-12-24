"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { getSurveyUrl, RENTAL_SURVEY_ID } from "../lib/rental-inquiry";

const subscribe = () => () => {};
const noUrlOnServer = () => null;

/**
 * The GoHighLevel "CRF Site & Directory Survey". Mirrors GHL's official
 * snippet; form_embed.js resizes the iframe on every step. The survey owns its
 * own consent text and confirmation message.
 *
 * Attribution is only known in the browser, so the iframe mounts after
 * hydration. That way it never loads once without the hidden-field values.
 * Render this only on /find-rentals: every other page links there.
 */
export default function RentalSurvey() {
  const src = useSyncExternalStore(subscribe, getSurveyUrl, noUrlOnServer);

  return (
    <>
      {src ? (
        <iframe
          src={src}
          // The height is a starting point until form_embed.js reports the real one.
          style={{ border: "none", width: "100%", height: "600px" }}
          scrolling="no"
          id={RENTAL_SURVEY_ID}
          title="Equipment rental request survey"
          data-cookie-consent="true"
          data-cookie-consent-provider="auto"
        />
      ) : (
        <div className="flex h-[600px] items-center justify-center text-steel">
          <p>Loading the request form…</p>
        </div>
      )}
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </>
  );
}

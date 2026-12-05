import Script from "next/script";
import { seo } from "@/config/seo";

/**
 * Google Analytics 4 — rendered only when NEXT_PUBLIC_GA_MEASUREMENT_ID (or legacy NEXT_PUBLIC_GA_ID) is a valid G- id.
 * Consent Mode: ad storage / personalisation are always denied. Analytics storage follows
 * NEXT_PUBLIC_ANALYTICS_CONSENT_DEFAULT ("granted" by default; set "denied" if you need opt-in, e.g. for the EEA/UK,
 * and call gtag("consent", "update", { analytics_storage: "granted" }) from your consent banner).
 */
export function Analytics() {
  const id = seo.gaId;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  const analytics = process.env.NEXT_PUBLIC_ANALYTICS_CONSENT_DEFAULT === "denied" ? "denied" : "granted";
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'${analytics}'});gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}</Script>
    </>
  );
}

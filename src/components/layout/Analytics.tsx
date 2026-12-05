import Script from "next/script";
import { siteConfig } from "@/config/site";

/** Google Analytics 4 — only rendered when NEXT_PUBLIC_GA_ID is set. Consider a consent banner where required by law. */
export function Analytics() {
  const id = siteConfig.analyticsId;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}</Script>
    </>
  );
}

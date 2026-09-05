import Script from "next/script";
import { getPublicAnalyticsConfig, preferGtm } from "@/lib/analytics/config";

export function TrackingScripts() {
  const ids = getPublicAnalyticsConfig();

  if (preferGtm(ids)) {
    return (
      <Script id="qcsp-gtm" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':Date.now(),event:'gtm.js'});
        var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
        j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
        f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${ids.gtmId}');
      `}</Script>
    );
  }

  const googleId = ids.ga4Id || ids.googleAdsId;
  return (
    <>
      {googleId ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleId}`} strategy="afterInteractive" />
          <Script id="qcsp-gtag" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            ${ids.ga4Id ? `gtag('config', '${ids.ga4Id}', { send_page_view: false, anonymize_ip: true });` : ""}
            ${ids.googleAdsId ? `gtag('config', '${ids.googleAdsId}', { send_page_view: false });` : ""}
          `}</Script>
        </>
      ) : null}
      {ids.metaPixelId ? (
        <Script id="qcsp-meta" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${ids.metaPixelId}');
        `}</Script>
      ) : null}
    </>
  );
}

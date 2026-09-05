import { getPublicAnalyticsConfig, preferGtm, warnDev } from "./config";
import type { AnalyticsIds } from "./types";

type DataLayerWindow = Window & {
  dataLayer?: object[];
  gtag?: (...args: unknown[]) => void;
};

function win(): DataLayerWindow | null {
  return typeof window === "undefined" ? null : (window as DataLayerWindow);
}

export function ensureDataLayer(): object[] | null {
  const w = win();
  if (!w) return null;
  w.dataLayer = w.dataLayer || [];
  return w.dataLayer;
}

export function pushDataLayer(payload: Record<string, unknown>): boolean {
  const layer = ensureDataLayer();
  if (!layer) return false;
  layer.push(payload);
  return true;
}

function gtag(...args: unknown[]): boolean {
  const w = win();
  if (!w) return false;
  if (typeof w.gtag === "function") {
    w.gtag(...args);
    return true;
  }
  const layer = ensureDataLayer();
  if (!layer) return false;
  layer.push(args);
  return true;
}

export function trackGoogleEvent(
  name: string,
  params: Record<string, unknown>,
  ids: AnalyticsIds = getPublicAnalyticsConfig(),
): boolean {
  if (!ids.gtmId && !ids.ga4Id && !ids.googleAdsId) {
    warnDev(`skip google event "${name}": no GTM/GA4/Ads ID`);
    return false;
  }

  const safeParams = { ...params };
  delete safeParams.email;
  delete safeParams.phone;
  delete safeParams.name;
  delete safeParams.cpf;

  if (preferGtm(ids) || ids.ga4Id || ids.googleAdsId) {
    pushDataLayer({ event: name, ...safeParams });
  }

  if (!preferGtm(ids) && (ids.ga4Id || ids.googleAdsId)) {
    gtag("event", name, safeParams);
  }

  return true;
}

export function trackGoogleAdsConversion(
  label: string,
  params: Record<string, unknown>,
  ids: AnalyticsIds = getPublicAnalyticsConfig(),
): boolean {
  if (!ids.googleAdsId || !label) {
    warnDev("skip Google Ads conversion: missing AW-ID or label");
    return false;
  }
  const sendTo = `${ids.googleAdsId}/${label}`;
  return trackGoogleEvent("conversion", { ...params, send_to: sendTo }, ids);
}

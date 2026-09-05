import type { AnalyticsIds, BookItem } from "./types";

const PLACEHOLDER = /^(your_|xxx|placeholder|changeme|todo|replace)/i;

function readEnv(name: string): string {
  const value = typeof process !== "undefined" ? process.env[name] ?? "" : "";
  return value.trim();
}

function accept(value: string, pattern: RegExp): string {
  if (!value || PLACEHOLDER.test(value)) return "";
  return pattern.test(value) ? value : "";
}

export function getPublicAnalyticsConfig(): AnalyticsIds {
  return {
    gtmId: accept(readEnv("NEXT_PUBLIC_GTM_ID"), /^GTM-[A-Z0-9]+$/i),
    ga4Id: accept(readEnv("NEXT_PUBLIC_GA4_ID"), /^G-[A-Z0-9]+$/i),
    googleAdsId: accept(readEnv("NEXT_PUBLIC_GOOGLE_ADS_ID"), /^AW-\d+$/),
    googleAdsPurchaseLabel: accept(
      readEnv("NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL"),
      /^[A-Za-z0-9_-]{4,40}$/,
    ),
    googleAdsLeadLabel: accept(
      readEnv("NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL"),
      /^[A-Za-z0-9_-]{4,40}$/,
    ),
    metaPixelId: accept(readEnv("NEXT_PUBLIC_META_PIXEL_ID"), /^\d{5,20}$/),
  };
}

export function hasGoogleTag(ids: AnalyticsIds = getPublicAnalyticsConfig()): boolean {
  return Boolean(ids.gtmId || ids.ga4Id || ids.googleAdsId);
}

export function hasMetaPixel(ids: AnalyticsIds = getPublicAnalyticsConfig()): boolean {
  return Boolean(ids.metaPixelId);
}

export function preferGtm(ids: AnalyticsIds = getPublicAnalyticsConfig()): boolean {
  return Boolean(ids.gtmId);
}

export const BOOK_ITEM: BookItem = {
  item_id: "quanto-custa-sua-paz",
  item_name: "Quanto custa sua paz?",
  item_brand: "Valdeir Ribeiro",
  item_category: "book",
};

export const ATTRIBUTION_COOKIE = "qcsp_attr";
export const ATTRIBUTION_STORAGE = "qcsp_attr";
export const ATTRIBUTION_DAYS = 90;

export function isDev(): boolean {
  return process.env.NODE_ENV === "development";
}

export function warnDev(message: string): void {
  if (isDev()) {
    console.warn(`[qcsp-analytics] ${message}`);
  }
}

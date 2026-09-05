export type AttributionTouch = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  fbclid?: string;
};

export type AttributionSnapshot = AttributionTouch & {
  fbp?: string;
  fbc?: string;
};

export type StoredAttribution = {
  first_touch: AttributionSnapshot;
  last_touch: AttributionSnapshot;
  landing_url?: string;
  referrer?: string;
  first_seen_at?: string;
  last_seen_at?: string;
};

export type AnalyticsIds = {
  gtmId: string;
  ga4Id: string;
  googleAdsId: string;
  googleAdsPurchaseLabel: string;
  googleAdsLeadLabel: string;
  metaPixelId: string;
};

export type BookItem = {
  item_id: string;
  item_name: string;
  item_brand: string;
  item_category: string;
};

export type CtaContext = {
  cta: string;
  href?: string;
  page?: string;
};

export type LeadPayload = {
  event_id: string;
  timestamp: string;
  page?: string;
  cta?: string;
  url?: string;
  referrer?: string;
  attribution: StoredAttribution | null;
  fields?: Record<string, string>;
};

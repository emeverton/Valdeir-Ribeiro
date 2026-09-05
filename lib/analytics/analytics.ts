import { attributionForAnalytics, persistAttributionBeforeLeave, readStoredAttribution } from "./attribution";
import { BOOK_ITEM, getPublicAnalyticsConfig } from "./config";
import { createEventId } from "./event-id";
import { ANALYTICS_EVENTS } from "./events";
import { trackGoogleAdsConversion, trackGoogleEvent } from "./google";
import { trackMetaCustom, trackMetaEvent } from "./meta";
import type { CtaContext } from "./types";

function commonParams(extra: Record<string, unknown> = {}): Record<string, unknown> {
  const attribution = attributionForAnalytics(readStoredAttribution());
  return {
    content_name: BOOK_ITEM.item_name,
    content_ids: [BOOK_ITEM.item_id],
    content_type: "product",
    ...attribution,
    ...extra,
  };
}

export function trackPageView(path?: string): void {
  const page = path || (typeof window !== "undefined" ? window.location.pathname : "/");
  const params = commonParams({ page_path: page, page_location: typeof window !== "undefined" ? window.location.href : undefined });
  trackGoogleEvent(ANALYTICS_EVENTS.pageView, params);
  trackMetaEvent("PageView", { content_name: BOOK_ITEM.item_name }, createEventId("view"));
}

export function trackViewContent(): void {
  const eventId = createEventId("view");
  const params = commonParams({
    items: [
      {
        item_id: BOOK_ITEM.item_id,
        item_name: BOOK_ITEM.item_name,
        item_brand: BOOK_ITEM.item_brand,
        item_category: BOOK_ITEM.item_category,
      },
    ],
  });
  trackGoogleEvent(ANALYTICS_EVENTS.viewItem, params);
  trackMetaEvent(ANALYTICS_EVENTS.viewContent, params, eventId);
}

export function trackPurchaseClick(context: CtaContext): string {
  persistAttributionBeforeLeave();
  const eventId = createEventId("purchase");
  const params = commonParams({
    event_id: eventId,
    cta: context.cta,
    outbound_url: context.href,
    page: context.page,
  });
  trackGoogleEvent(ANALYTICS_EVENTS.purchaseClick, params);
  trackMetaCustom(ANALYTICS_EVENTS.purchaseClickMeta, params, eventId);

  const ids = getPublicAnalyticsConfig();
  if (ids.googleAdsId && ids.googleAdsPurchaseLabel) {
    trackGoogleAdsConversion(ids.googleAdsPurchaseLabel, { event_id: eventId, cta: context.cta });
  }

  return eventId;
}

export function trackWhatsAppClick(context: CtaContext): string {
  persistAttributionBeforeLeave();
  const eventId = createEventId("contact");
  const params = commonParams({
    event_id: eventId,
    method: "whatsapp",
    cta: context.cta,
    outbound_url: context.href,
  });
  trackGoogleEvent(ANALYTICS_EVENTS.contact, params);
  trackGoogleEvent(ANALYTICS_EVENTS.whatsappClick, params);
  trackMetaEvent(ANALYTICS_EVENTS.contactMeta, params, eventId);
  return eventId;
}

export function trackOutboundClick(context: CtaContext & { destination: string }): string {
  persistAttributionBeforeLeave();
  const eventId = createEventId("contact");
  const params = commonParams({
    event_id: eventId,
    destination: context.destination,
    cta: context.cta,
    outbound_url: context.href,
  });
  trackGoogleEvent(ANALYTICS_EVENTS.outboundClick, params);
  return eventId;
}

export function trackFormStart(context: CtaContext): void {
  trackGoogleEvent(ANALYTICS_EVENTS.formStart, commonParams({ cta: context.cta, page: context.page }));
}

export function trackFormSubmit(context: CtaContext): void {
  trackGoogleEvent(ANALYTICS_EVENTS.formSubmit, commonParams({ cta: context.cta, page: context.page }));
}

export function trackLead(eventId: string, context: CtaContext = { cta: "lead_form" }): void {
  if (!eventId) return;
  const params = commonParams({
    event_id: eventId,
    cta: context.cta,
    page: context.page,
  });
  trackGoogleEvent(ANALYTICS_EVENTS.generateLead, params);
  trackMetaEvent(ANALYTICS_EVENTS.lead, params, eventId);

  const ids = getPublicAnalyticsConfig();
  if (ids.googleAdsId && ids.googleAdsLeadLabel) {
    trackGoogleAdsConversion(ids.googleAdsLeadLabel, { event_id: eventId });
  }
}

export function trackContact(context: CtaContext): string {
  return trackWhatsAppClick(context);
}

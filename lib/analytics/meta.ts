import { getPublicAnalyticsConfig, preferGtm, warnDev } from "./config";
import { pushDataLayer } from "./google";
import type { AnalyticsIds } from "./types";

type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[] };

type MetaWindow = Window & {
  fbq?: Fbq;
};

function fbq(): Fbq | null {
  if (typeof window === "undefined") return null;
  const fn = (window as MetaWindow).fbq;
  return typeof fn === "function" ? fn : null;
}

function withoutPii(params: Record<string, unknown>): Record<string, unknown> {
  const safeParams = { ...params };
  delete safeParams.email;
  delete safeParams.phone;
  delete safeParams.name;
  delete safeParams.cpf;
  return safeParams;
}

export function trackMetaEvent(
  name: string,
  params: Record<string, unknown>,
  eventId?: string,
  ids: AnalyticsIds = getPublicAnalyticsConfig(),
): boolean {
  const safeParams = withoutPii(params);

  if (preferGtm(ids)) {
    pushDataLayer({ event: name, event_id: eventId, ...safeParams });
    return true;
  }

  if (!ids.metaPixelId) {
    warnDev(`skip meta event "${name}": no Pixel ID`);
    return false;
  }

  const pixel = fbq();
  if (!pixel) {
    warnDev(`skip meta event "${name}": fbq not loaded`);
    return false;
  }

  const options = eventId ? { eventID: eventId } : undefined;
  if (options) pixel("track", name, safeParams, options);
  else pixel("track", name, safeParams);
  return true;
}

export function trackMetaCustom(
  name: string,
  params: Record<string, unknown>,
  eventId?: string,
  ids: AnalyticsIds = getPublicAnalyticsConfig(),
): boolean {
  const safeParams = withoutPii(params);

  if (preferGtm(ids)) {
    pushDataLayer({ event: name, event_id: eventId, ...safeParams });
    return true;
  }

  if (!ids.metaPixelId) {
    warnDev(`skip meta custom "${name}": no Pixel ID`);
    return false;
  }
  const pixel = fbq();
  if (!pixel) return false;
  const options = eventId ? { eventID: eventId } : undefined;
  if (options) pixel("trackCustom", name, safeParams, options);
  else pixel("trackCustom", name, safeParams);
  return true;
}

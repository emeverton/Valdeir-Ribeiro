import { ATTRIBUTION_COOKIE, ATTRIBUTION_DAYS, ATTRIBUTION_STORAGE } from "./config";
import type { AttributionSnapshot, AttributionTouch, StoredAttribution } from "./types";

const TOUCH_KEYS: Array<keyof AttributionTouch> = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
];

export function hasValidOrigin(touch?: AttributionSnapshot | null): boolean {
  if (!touch) return false;
  return Boolean(
    touch.utm_source ||
      touch.gclid ||
      touch.gbraid ||
      touch.wbraid ||
      touch.fbclid,
  );
}

export function pickTouch(params: URLSearchParams): AttributionTouch {
  const touch: AttributionTouch = {};
  TOUCH_KEYS.forEach((key) => {
    const value = params.get(key)?.trim();
    if (value) touch[key] = value.slice(0, 256);
  });
  return touch;
}

export function incomingHasAttribution(touch: AttributionTouch): boolean {
  return hasValidOrigin(touch);
}

function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    if (part.startsWith(`${name}=`)) {
      return decodeURIComponent(part.slice(name.length + 1));
    }
  }
  return "";
}

function writeCookie(name: string, value: string, days: number): void {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60;
  const secure = typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
}

export function readMetaCookies(): { fbp?: string; fbc?: string } {
  const fbp = readCookie("_fbp").trim();
  const fbc = readCookie("_fbc").trim();
  return {
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
  };
}

export function buildFbc(fbclid: string, timestampMs = Date.now()): string {
  return `fb.1.${Math.floor(timestampMs)}.${fbclid}`;
}

function mergeMetaIds(touch: AttributionTouch, existing?: AttributionSnapshot): AttributionSnapshot {
  const cookies = readMetaCookies();
  const snapshot: AttributionSnapshot = { ...existing, ...touch };

  if (cookies.fbp) snapshot.fbp = cookies.fbp;
  else if (existing?.fbp) snapshot.fbp = existing.fbp;

  if (cookies.fbc) {
    snapshot.fbc = cookies.fbc;
  } else if (touch.fbclid && !existing?.fbc && !snapshot.fbc) {
    const fbc = buildFbc(touch.fbclid);
    snapshot.fbc = fbc;
    writeCookie("_fbc", fbc, ATTRIBUTION_DAYS);
  } else if (existing?.fbc) {
    snapshot.fbc = existing.fbc;
  }

  return snapshot;
}

function parseStored(raw: string | null): StoredAttribution | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredAttribution;
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function readStoredAttribution(): StoredAttribution | null {
  if (typeof window === "undefined") return null;
  const fromStorage = parseStored(window.localStorage.getItem(ATTRIBUTION_STORAGE));
  if (fromStorage) return fromStorage;
  return parseStored(readCookie(ATTRIBUTION_COOKIE));
}

function persist(stored: StoredAttribution): void {
  if (typeof window === "undefined") return;
  const payload = JSON.stringify(stored);
  window.localStorage.setItem(ATTRIBUTION_STORAGE, payload);
  writeCookie(ATTRIBUTION_COOKIE, payload, ATTRIBUTION_DAYS);
}

export function mergeAttribution(
  stored: StoredAttribution | null,
  incoming: AttributionTouch,
  context: { landing_url?: string; referrer?: string; now?: string },
): StoredAttribution {
  const now = context.now ?? new Date().toISOString();
  const lastBase = stored?.last_touch;
  const last_touch = incomingHasAttribution(incoming)
    ? mergeMetaIds(incoming, lastBase)
    : mergeMetaIds({}, lastBase);

  const keepFirst = stored && hasValidOrigin(stored.first_touch);
  const first_touch = keepFirst
    ? mergeMetaIds({}, stored.first_touch)
    : incomingHasAttribution(incoming)
      ? last_touch
      : mergeMetaIds({}, stored?.first_touch);

  return {
    first_touch,
    last_touch,
    landing_url: stored?.landing_url || context.landing_url,
    referrer: stored?.referrer || context.referrer,
    first_seen_at: stored?.first_seen_at || now,
    last_seen_at: now,
  };
}

export function captureAttributionFromLocation(
  search = typeof window !== "undefined" ? window.location.search : "",
  href = typeof window !== "undefined" ? window.location.href : "",
  referrer = typeof document !== "undefined" ? document.referrer : "",
): StoredAttribution | null {
  if (typeof window === "undefined") return null;
  const incoming = pickTouch(new URLSearchParams(search.startsWith("?") ? search.slice(1) : search));
  const stored = readStoredAttribution();
  const next = mergeAttribution(stored, incoming, {
    landing_url: href.split("#")[0],
    referrer: referrer || undefined,
  });
  persist(next);
  return next;
}

export function persistAttributionBeforeLeave(): StoredAttribution | null {
  const stored = readStoredAttribution();
  if (!stored) return captureAttributionFromLocation();
  persist({
    ...stored,
    last_touch: mergeMetaIds({}, stored.last_touch),
    last_seen_at: new Date().toISOString(),
  });
  return readStoredAttribution();
}

export function attributionForAnalytics(stored: StoredAttribution | null): Record<string, string> {
  const touch = stored?.last_touch || stored?.first_touch;
  if (!touch) return {};
  const out: Record<string, string> = {};
  const allow: Array<keyof AttributionTouch> = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ];
  allow.forEach((key) => {
    const value = touch[key];
    if (value) out[key] = value;
  });
  return out;
}

export function attributionForCrm(stored: StoredAttribution | null): StoredAttribution | null {
  return stored;
}

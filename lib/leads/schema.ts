import { createEventId } from "@/lib/analytics/event-id";
import type { LeadPayload, StoredAttribution } from "@/lib/analytics/types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD = 200;

function cleanText(value: unknown, max = MAX_FIELD): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function isAttribution(value: unknown): value is StoredAttribution {
  return Boolean(value && typeof value === "object");
}

export type ValidatedLead = LeadPayload & {
  fields: Record<string, string>;
};

export function validateLeadBody(body: unknown): { ok: true; data: ValidatedLead } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "invalid_body" };
  }

  const raw = body as Record<string, unknown>;
  const fieldsRaw = raw.fields && typeof raw.fields === "object" ? (raw.fields as Record<string, unknown>) : raw;
  const fields: Record<string, string> = {};

  const name = cleanText(fieldsRaw.name || raw.name);
  const email = cleanText(fieldsRaw.email || raw.email).toLowerCase();
  const phone = cleanText(fieldsRaw.phone || raw.phone, 32);

  if (name) fields.name = name;
  if (email) {
    if (!EMAIL.test(email)) return { ok: false, error: "invalid_email" };
    fields.email = email;
  }
  if (phone) fields.phone = phone.replace(/[^\d+]/g, "").slice(0, 20);

  if (!fields.email && !fields.phone && !fields.name) {
    return { ok: false, error: "missing_fields" };
  }

  const eventId = cleanText(raw.event_id, 80) || createEventId("lead");
  if (!/^lead_[a-z0-9]+$/i.test(eventId)) {
    return { ok: false, error: "invalid_event_id" };
  }

  return {
    ok: true,
    data: {
      event_id: eventId,
      timestamp: cleanText(raw.timestamp, 40) || new Date().toISOString(),
      page: cleanText(raw.page, 120) || undefined,
      cta: cleanText(raw.cta, 80) || undefined,
      url: cleanText(raw.url, 500) || undefined,
      referrer: cleanText(raw.referrer, 500) || undefined,
      attribution: isAttribution(raw.attribution) ? (raw.attribution as StoredAttribution) : null,
      fields,
    },
  };
}

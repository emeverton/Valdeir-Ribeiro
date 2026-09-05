"use client";

import { createEventId } from "@/lib/analytics/event-id";
import { trackFormSubmit, trackLead } from "@/lib/analytics/analytics";
import { readStoredAttribution } from "@/lib/analytics/attribution";

export type SubmitLeadInput = {
  name?: string;
  email?: string;
  phone?: string;
  page?: string;
  cta?: string;
};

export type SubmitLeadResult =
  | { ok: true; event_id: string }
  | { ok: false; event_id: string; error: string };

const TIMEOUT_MS = 8000;
let inFlight = false;

export async function submitLead(input: SubmitLeadInput): Promise<SubmitLeadResult> {
  if (inFlight) {
    return { ok: false, event_id: "", error: "in_flight" };
  }

  inFlight = true;
  const event_id = createEventId("lead");

  try {
    trackFormSubmit({ cta: input.cta || "lead_form", page: input.page });
  } catch {
    // analytics must never block the CRM attempt
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        event_id,
        timestamp: new Date().toISOString(),
        page: input.page || (typeof window !== "undefined" ? window.location.pathname : "/"),
        cta: input.cta || "lead_form",
        url: typeof window !== "undefined" ? window.location.href : undefined,
        referrer: typeof document !== "undefined" ? document.referrer : undefined,
        attribution: readStoredAttribution(),
        fields: {
          name: input.name || "",
          email: input.email || "",
          phone: input.phone || "",
        },
      }),
    });

    const data = (await response.json()) as { ok?: boolean; event_id?: string; code?: string };
    const confirmedId = data.event_id || event_id;

    if (!response.ok || !data.ok) {
      return { ok: false, event_id: confirmedId, error: data.code || `http_${response.status}` };
    }

    try {
      trackLead(confirmedId, { cta: input.cta || "lead_form", page: input.page });
    } catch {
      // CRM already accepted the lead
    }

    return { ok: true, event_id: confirmedId };
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === "AbortError";
    return { ok: false, event_id, error: aborted ? "timeout" : "network" };
  } finally {
    window.clearTimeout(timer);
    inFlight = false;
  }
}

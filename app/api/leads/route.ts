import { NextResponse } from "next/server";
import { validateLeadBody } from "@/lib/leads/schema";

export const runtime = "nodejs";

const CRM_TIMEOUT_MS = 8000;

function crmConfig(): { url: string; token: string } {
  return {
    url: (process.env.CRM_WEBHOOK_URL || "").trim(),
    token: (process.env.CRM_WEBHOOK_TOKEN || "").trim(),
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "invalid_json" }, { status: 400 });
  }

  const parsed = validateLeadBody(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, code: parsed.error }, { status: 400 });
  }

  const { url, token } = crmConfig();
  if (!url) {
    return NextResponse.json(
      { ok: false, code: "crm_not_configured", event_id: parsed.data.event_id },
      { status: 503 },
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CRM_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(url, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        event_id: parsed.data.event_id,
        timestamp: parsed.data.timestamp,
        page: parsed.data.page,
        cta: parsed.data.cta,
        url: parsed.data.url,
        referrer: parsed.data.referrer,
        attribution: parsed.data.attribution,
        fields: parsed.data.fields,
        source: "valdeir-ribeiro",
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, code: "crm_rejected", event_id: parsed.data.event_id },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, event_id: parsed.data.event_id });
  } catch (error) {
    const aborted = error instanceof Error && error.name === "AbortError";
    return NextResponse.json(
      { ok: false, code: aborted ? "crm_timeout" : "crm_unreachable", event_id: parsed.data.event_id },
      { status: 504 },
    );
  } finally {
    clearTimeout(timer);
  }
}

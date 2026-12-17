import { NextResponse } from "next/server";
import { validateLead } from "@/lib/validation";

// Simulated backend: re-validates on the server, simple rate limit, then "stores" the lead.
// Production: replace the STORE step with a DB / CRM (HubSpot, Sheets) and send Meta CAPI here.
const hits = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_HITS = 5;

const clip = (v: unknown, n = 100) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    return NextResponse.json({ ok: false, message: "Too many attempts. Please try again in a minute." }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid payload." }, { status: 400 });
  }

  // Honeypot filled: fake success so bots do not retry
  if (clip(body.website)) return NextResponse.json({ ok: true, leadId: "ignored" });

  const errors = validateLead(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const lead = {
    id: `lead_${crypto.randomUUID().slice(0, 8)}`,
    receivedAt: new Date().toISOString(),
    name: clip(body.name, 80),
    email: clip(body.email, 120),
    phone: clip(body.phone, 20),
    purpose: clip(body.purpose, 10),
    area: clip(body.area, 20),
    propertyType: clip(body.propertyType, 20),
    budget: clip(body.budget, 30),
    message: clip(body.message, 1000),
    attribution: {
      utm_source: clip(body.utm_source) || "(direct)",
      utm_medium: clip(body.utm_medium) || "(none)",
      utm_campaign: clip(body.utm_campaign) || "(none)",
      page_url: clip(body.page_url, 300),
    },
    event_id: clip(body.event_id, 64),
  };

  // STORE (simulated): server log only. Do not log full PII in production.
  console.log("[lead]", JSON.stringify({ ...lead, email: "***", phone: "***" }));

  return NextResponse.json({ ok: true, leadId: lead.id, attribution: lead.attribution }, { status: 201 });
}

"use client";
import { useEffect, useRef, useState } from "react";
import { validateLead, type FieldErrors, type LeadInput } from "@/lib/validation";
import { track, pixel, readUtm, type Utm } from "@/lib/tracking";
import { waLink } from "@/lib/site";
import { PURPOSES } from "@/lib/options";

const input =
  "block h-12 w-full border border-ink/20 bg-white px-4 font-sans text-sm text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none";
const select = `${input} select-field`;
const label = "mb-1.5 block font-sans text-xs uppercase tracking-[0.1em] text-ink/70";

export default function LeadForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  // UTM values are only needed at submit time, so keep them in a ref (no re-render)
  const utm = useRef<Utm>({ utm_source: "", utm_medium: "", utm_campaign: "" });
  const [started, setStarted] = useState(false);
  const [interest, setInterest] = useState("");

  useEffect(() => {
    utm.current = readUtm();
  }, []);

  // Receive values from the quick search in the hero
  useEffect(() => {
    const fill = (e: Event) => {
      const d = (e as CustomEvent<Record<string, string>>).detail;
      for (const [id, val] of Object.entries(d)) {
        const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null;
        if (el && val) el.value = val;
      }
      const verb = PURPOSES.find((p) => p.value === d.purpose)?.label;
      setInterest([verb, d.propertyType, d.area].filter(Boolean).join(" · "));
    };
    window.addEventListener("lead-prefill", fill);
    return () => window.removeEventListener("lead-prefill", fill);
  }, []);

  function onFocusOnce() {
    if (started) return;
    setStarted(true);
    track("form_start", { form_id: "lead_booking" });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: LeadInput = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      purpose: String(fd.get("purpose") ?? ""),
      area: String(fd.get("area") ?? ""),
      propertyType: String(fd.get("propertyType") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
      ...utm.current,
      event_id: crypto.randomUUID(),
      page_url: window.location.href,
    };

    const errs = validateLead(payload);
    setErrors(errs);
    if (Object.keys(errs).length) {
      track("form_error", { form_id: "lead_booking", fields: Object.keys(errs).join(",") });
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error(data.message || "Could not send your request.");

      // Conversion events: GA4 generate_lead + Meta Lead, same event_id for server-side dedup
      track("generate_lead", {
        form_id: "lead_booking",
        lead_id: data.leadId,
        event_id: payload.event_id,
        purpose: payload.purpose,
        area: payload.area,
        property_type: payload.propertyType,
        utm_source: payload.utm_source,
        utm_medium: payload.utm_medium,
        utm_campaign: payload.utm_campaign,
      });
      pixel("Lead", { content_name: "villa_inquiry" }, payload.event_id);
      setStatus("done");
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="border border-ink/20 bg-white p-6">
        <h3 className="font-serif text-2xl">Thank you, your request has been received.</h3>
        <p className="mt-2 text-ink/80">
          One of our agents will reply by WhatsApp or email within 2 hours (08:00–20:00 Bali time).
        </p>
        <a
          href={waLink("Hello, I just sent a request on your website. Please share properties that suit my needs.")}
          className="mt-4 inline-block underline"
        >
          In a hurry? Chat on WhatsApp
        </a>
      </div>
    );
  }

  const err = (k: keyof LeadInput) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1 text-sm text-red-700">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof LeadInput) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  return (
    <form
      onSubmit={onSubmit}
      onFocus={onFocusOnce}
      noValidate
      className="space-y-3 border border-ink/20 bg-white p-5"
      aria-label="Property enquiry form"
    >
      <h3 className="font-serif text-2xl">Property consultation</h3>

      {/* Filled by the hero search; kept hidden so the form stays short */}
      <input type="hidden" id="area" name="area" />
      <input type="hidden" id="propertyType" name="propertyType" />
      {interest && (
        <p className="font-sans text-xs text-ink/65">
          Your search: <span className="font-semibold text-ink">{interest}</span>
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Name</label>
          <input id="name" name="name" autoComplete="name" className={input} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+62" className={input} {...aria("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={input} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="purpose" className={label}>I want to</label>
          <select id="purpose" name="purpose" defaultValue="" required className={`${select} invalid:text-ink/45`} {...aria("purpose")}>
            <option value="" disabled>Choose…</option>
            {PURPOSES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
          {err("purpose")}
        </div>
      </div>

      <details className="group">
        <summary className="cursor-pointer list-none font-sans [&::-webkit-details-marker]:hidden text-xs uppercase tracking-[0.1em] text-gold-deep">
          + Add a note (optional)
        </summary>
        <label htmlFor="message" className="sr-only">Note</label>
        <textarea id="message" name="message" rows={2} placeholder="Budget, timing, anything we should know" className={`${input} mt-2 h-auto py-3`} {...aria("message")} />
        {err("message")}
      </details>

      {/* Honeypot: disembunyikan dari manusia, bot biasanya mengisinya */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {serverMsg} Please try again or contact us on WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-ink px-4 h-12 font-sans text-sm uppercase tracking-[0.15em] text-white hover:bg-gold hover:text-ink disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send request"}
      </button>
      <p className="font-sans text-[11px] text-ink/55">We only use your details to reply to this request.</p>
    </form>
  );
}

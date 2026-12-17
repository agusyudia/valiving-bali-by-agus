"use client";
import { track, pixel } from "@/lib/tracking";
import { AREAS, TYPES } from "@/lib/options";

const field = "select-field select-field-sm w-full bg-transparent font-sans text-sm text-ink focus:outline-none";
const cap = "block font-sans text-[11px] uppercase tracking-[0.15em] text-ink/60";

// Quick search in the hero: sends no data, only prefills the form below and scrolls to it.
export default function HeroSearch() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const detail = {
      purpose: String(fd.get("purpose") ?? ""),
      area: String(fd.get("area") ?? ""),
      propertyType: String(fd.get("propertyType") ?? ""),
    };
    window.dispatchEvent(new CustomEvent("lead-prefill", { detail }));
    track("cta_click", { cta_type: "booking", cta_location: "hero_search", cta_text: "Find property", ...detail });
    pixel("InitiateCheckout", { content_name: "hero_search" });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("name")?.focus({ preventScroll: true }), 600);
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Quick property search"
      className="grid gap-4 rounded-3xl border border-ink/15 bg-white p-4 shadow-md sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-center lg:rounded-full lg:py-3 lg:pl-8 lg:pr-3"
    >
      <label className="block">
        <span className={cap}>I want to</span>
        <select name="purpose" className={field} defaultValue="buy">
          <option value="buy">Buy</option>
          <option value="rent">Rent long-term</option>
        </select>
      </label>
      <label className="block">
        <span className={cap}>Location</span>
        <select name="area" className={field} defaultValue="">
          <option value="">All areas</option>
          {AREAS.map((a) => <option key={a}>{a}</option>)}
        </select>
      </label>
      <label className="block">
        <span className={cap}>Property type</span>
        <select name="propertyType" className={field} defaultValue="">
          <option value="">All types</option>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <button type="submit" className="rounded-full bg-ink px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-cream hover:bg-gold hover:text-ink sm:col-span-3 lg:col-span-1">
        Search
      </button>
    </form>
  );
}

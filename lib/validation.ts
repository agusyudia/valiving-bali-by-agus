import { PURPOSES, AREAS, TYPES, BUDGETS } from "./options";

// Used by the frontend (inline errors) AND the API route (source of truth).
export type LeadInput = {
  name: string;
  email: string;
  phone: string;
  purpose: string;
  area?: string;
  propertyType?: string;
  budget?: string;
  message?: string;
  website?: string; // honeypot
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  event_id?: string;
  page_url?: string;
};

export type FieldErrors = Partial<Record<keyof LeadInput, string>>;

export function validateLead(v: Partial<Record<keyof LeadInput, unknown>>): FieldErrors {
  const e: FieldErrors = {};
  const s = (k: keyof LeadInput) => (typeof v[k] === "string" ? (v[k] as string).trim() : "");
  const oneOf = (val: string, list: readonly string[]) => val === "" || list.includes(val);

  if (s("name").length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s("email"))) e.email = "Please enter a valid email address.";
  if (!/^\+?[0-9\s-]{8,16}$/.test(s("phone"))) e.phone = "WhatsApp number, 8–16 digits, e.g. +62 812 3456 7890.";
  if (!PURPOSES.some((p) => p.value === s("purpose"))) e.purpose = "Please choose what you need.";
  if (!oneOf(s("area"), AREAS)) e.area = "Unknown area.";
  if (!oneOf(s("propertyType"), TYPES)) e.propertyType = "Unknown property type.";
  if (!oneOf(s("budget"), BUDGETS)) e.budget = "Unknown budget option.";
  if (s("message").length > 1000) e.message = "Maximum 1,000 characters.";
  return e;
}

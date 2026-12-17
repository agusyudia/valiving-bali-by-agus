"use client";
import { track, pixel } from "@/lib/tracking";

type Props = {
  href: string;
  location: string; // hero | header | footer | ...
  kind: "whatsapp" | "booking";
  className?: string;
  children: React.ReactNode;
};

export default function CtaLink({ href, location, kind, className, children }: Props) {
  function onClick() {
    track("cta_click", { cta_type: kind, cta_location: location, cta_text: String(children) });
    // WhatsApp = Contact, enquiry button = InitiateCheckout (adjust to your funnel)
    pixel(kind === "whatsapp" ? "Contact" : "InitiateCheckout", { content_name: location });
  }
  return (
    <a
      href={href}
      onClick={onClick}
      className={className}
      {...(kind === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export const SITE = {
  name: "Valiving Bali",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Replace with the real WhatsApp number (international format, no +)
  whatsapp: process.env.NEXT_PUBLIC_WA_NUMBER ?? "6281234567890",
  email: "hello@example.com",
};

export function waLink(text: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

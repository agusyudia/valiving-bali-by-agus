export const PURPOSES = [
  { value: "buy", label: "Buy a property" },
  { value: "rent", label: "Long-term rental" },
  { value: "sell", label: "Sell / list my property" },
  { value: "manage", label: "Manage my property" },
] as const;

export const AREAS = ["Canggu", "Ubud", "Uluwatu", "Seminyak", "Sanur"] as const;
export const TYPES = ["Villa", "House", "Land", "Apartment", "Commercial"] as const;
export const BUDGETS = [
  "Under IDR 500 million",
  "IDR 500 million – 2 bn",
  "IDR 2 – 5 bn",
  "IDR 5 – 10 bn",
  "Over IDR 10 bn",
] as const;

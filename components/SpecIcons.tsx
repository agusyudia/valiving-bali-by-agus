"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

type Spec = { icon: "bed" | "bath" | "land" | "build"; value: string; label: string };

// Icon chips over the listing photo.
// Desktop: hover or keyboard focus shows the label. Touch: tap a chip to toggle its label,
// tap it again or anywhere else to close.
export default function SpecIcons({ specs }: { specs: Spec[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const root = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (open === null) return;
    const close = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <ul ref={root} className="absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5 sm:gap-2">
      {specs.map((s, i) => (
        <li key={s.icon} className="group relative">
          <button
            type="button"
            aria-label={`${s.value} ${s.label}`}
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            className="flex h-8 items-center gap-1 rounded-full bg-white/95 px-2.5 font-sans text-[11px] font-medium sm:h-9 sm:gap-1.5 sm:px-3 sm:text-xs text-ink shadow-sm hover:bg-white focus-visible:bg-white"
          >
            <Icon name={s.icon} className="h-3.5 w-3.5 text-gold-deep sm:h-4 sm:w-4" />
            {s.value}
          </button>
          <span
            role="tooltip"
            className={`pointer-events-none absolute bottom-full ${i >= 2 ? "right-0" : "left-0"} mb-2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1.5 font-sans text-xs text-white transition-opacity ${
              open === i ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
            }`}
          >
            {s.label}: {s.value}
          </span>
        </li>
      ))}
    </ul>
  );
}

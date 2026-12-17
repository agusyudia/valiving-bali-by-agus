"use client";
import { useEffect, useState } from "react";

const items = [
  ["properties", "Properties"],
  ["services", "Services"],
  ["about", "About"],
  ["faq", "FAQ"],
  ["contact", "Contact"],
] as const;

// Desktop menu. The link of the section currently in view is shown in gold.
export default function NavLinks() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav aria-label="Main menu" className="hidden gap-8 md:flex">
      {items.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "true" : undefined}
          className={`border-b-2 pb-0.5 font-nav text-sm font-medium transition-colors hover:text-gold-deep ${
            active === id ? "border-gold text-gold-deep" : "border-transparent"
          }`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

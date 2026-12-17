const paths = {
  shield: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM9 12l2 2 4-4",
  tag: "M3 12V4h8l10 10-8 8L3 12zM7.5 8h.01",
  headset: "M4 14v-2a8 8 0 0116 0v2M4 14h3v5H5a1 1 0 01-1-1v-4zM20 14h-3v5h2a1 1 0 001-1v-4z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  doc: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  bed: "M3 7v11M3 14h18v4M21 14v-3a3 3 0 00-3-3h-7v6M7 11h.01",
  bath: "M4 12h16v2a4 4 0 01-4 4H8a4 4 0 01-4-4v-2zM6 12V6a2 2 0 013.5-1.3M7 18l-1 2M17 18l1 2",
  land: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  build: "M5 21V6l7-3 7 3v15M9 21v-4h6v4M9 9h.01M12 9h.01M15 9h.01M9 13h.01M12 13h.01M15 13h.01",
  arrow: "M5 12h14M13 6l6 6-6 6",
} as const;

export default function Icon({ name, className = "h-6 w-6" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

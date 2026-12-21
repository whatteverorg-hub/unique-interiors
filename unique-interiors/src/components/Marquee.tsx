const WORDS = [
  "Residential",
  "Modular Kitchens",
  "Bedroom Suites",
  "Living Rooms",
  "Commercial",
  "Offices",
  "Salons & Retail",
  "False Ceiling & Lighting",
];

/** Seamless scrolling discipline strip between hero and studio intro. */
export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="relative overflow-hidden border-y border-gold/20 bg-forest py-5" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className={`whitespace-nowrap font-display text-2xl md:text-[1.75rem] ${i % 2 === 0 ? "italic" : ""} text-ivory/85`}>
              {w}
            </span>
            <span className="mx-8 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/80" />
          </span>
        ))}
      </div>
    </div>
  );
}

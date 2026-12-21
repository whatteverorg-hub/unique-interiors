type KickerProps = { n: string; label: string; dark?: boolean };

/** Editorial section label: number + rule + tracked-out text. */
export default function Kicker({ n, label, dark = false }: KickerProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-display text-sm italic text-gold">{n}</span>
      <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.38em] ${
          dark ? "text-ivory/70" : "text-charcoal/60"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

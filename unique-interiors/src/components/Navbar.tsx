import { useEffect, useState } from "react";
import { BUSINESS, NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "bg-forest-deep/95 py-3 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.6)] backdrop-blur-sm"
            : "bg-transparent py-5 md:py-7"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:px-10">

          {/* Logo */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-baseline gap-2"
            aria-label="Unique Interiors — home"
          >
            <span className="font-display text-2xl leading-none text-ivory sm:text-[1.55rem]">
              Unique
            </span>
            <span className="h-4 w-px rotate-12 bg-gold/70" aria-hidden="true" />
            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-gold sm:text-[10px] sm:tracking-[0.42em]">
              Interiors
            </span>
          </a>

          {/* Desktop navigation — wide screens only */}
          <nav
            className="hidden items-center gap-5 xl:flex 2xl:gap-9"
            aria-label="Primary"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`nav-link whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 2xl:text-[11px] ${
                  active === l.id
                    ? "is-active text-gold"
                    : "text-ivory/80 hover:text-ivory"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Consultation button */}
          <a
            href="#contact"
            className="btn btn-gold btn-sm hidden shrink-0 whitespace-nowrap xl:inline-flex"
          >
            Get a Free Consultation
          </a>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-11 w-11 shrink-0 place-items-center border border-ivory/30 text-ivory transition-colors hover:border-gold xl:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full bg-current transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-all duration-300 ${
                  open ? "bottom-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile and tablet navigation */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-forest-deep xl:hidden ${
          open ? "" : "pointer-events-none"
        }`}
        style={{
          clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transition: "clip-path 0.7s cubic-bezier(0.65, 0, 0.35, 1)",
        }}
        aria-hidden={!open}
      >
        <nav
          className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-7 pt-24"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              className={`flex items-baseline gap-4 py-3 font-display text-3xl text-ivory transition-all duration-500 hover:text-gold sm:text-4xl ${
                open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <span className="font-sans text-xs italic tracking-[0.2em] text-gold/70">
                0{i + 1}
              </span>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="border-t border-ivory/10 px-7 py-6">
          <a
            href={BUSINESS.phoneHref}
            onClick={() => setOpen(false)}
            className="btn btn-gold w-full justify-center"
          >
            {BUSINESS.phoneDisplay}
          </a>
          <p className="mt-4 text-center text-[11px] uppercase tracking-[0.24em] text-ivory/50">
            {BUSINESS.hours}
          </p>
        </div>
      </div>
    </>
  );
}

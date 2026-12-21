import { Star } from "lucide-react";
import { BUSINESS } from "../data/content";
import { IMAGES } from "../data/images";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-deep">
      {/* Immersive backdrop with slow breathing zoom */}
      <img
        src={IMAGES.hero}
        alt="A premium living room designed by Unique Interiors"
        className="hero-zoom absolute inset-0 h-full w-full object-cover"
        fetchpriority="high"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest/45 to-forest-deep/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/75 via-forest-deep/15 to-transparent" aria-hidden="true" />

      {/* Vertical side label */}
      <p
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 rotate-90 text-[10px] uppercase tracking-[0.5em] text-ivory/40 xl:block"
        aria-hidden="true"
      >
        Interior Design — Dindigul
      </p>

      {/* Rotating badge */}
      <div className="absolute bottom-24 right-10 z-10 hidden lg:block" aria-hidden="true">
        <svg viewBox="0 0 120 120" className="badge-spin h-28 w-28">
          <defs>
            <path id="badge-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
          </defs>
          <text className="fill-ivory/60" style={{ fontSize: "9px", letterSpacing: "2.6px" }}>
            <textPath href="#badge-circle">UNIQUE INTERIORS • DINDIGUL • INTERIOR DESIGN •</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 grid place-items-center">
          <span className="h-2 w-2 rotate-45 bg-gold" />
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-32 md:px-10 md:pb-36">
        <div className="hero-fade flex items-center gap-4" style={{ animationDelay: "0.5s" }}>
          <span className="h-px w-12 bg-gold" aria-hidden="true" />
          <p className="text-[11px] uppercase tracking-[0.42em] text-ivory/80">
            Unique Interiors · Dindigul, Tamil Nadu
          </p>
        </div>

        <h1 className="mt-7 font-display text-[clamp(2.7rem,7.4vw,6.4rem)] font-medium leading-[1.04] text-ivory">
          <span className="mask-line">
            <span className="mask-inner" style={{ animationDelay: "0.15s" }}>
              Spaces That <em className="italic text-gold">Inspire.</em>
            </span>
          </span>
          <span className="mask-line">
            <span className="mask-inner" style={{ animationDelay: "0.32s" }}>
              Interiors That <em className="italic text-gold">Define You.</em>
            </span>
          </span>
        </h1>

        <p
          className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg"
          style={{ animationDelay: "0.75s" }}
        >
          Thoughtfully designed interiors. Exceptional craftsmanship. Spaces made uniquely yours.
        </p>

        <div className="hero-fade mt-10 flex flex-wrap gap-4" style={{ animationDelay: "0.95s" }}>
          <a href="#projects" className="btn btn-gold">Explore Our Projects</a>
          <a href="#contact" className="btn btn-outline-light">Start Your Project</a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-ivory/15 bg-forest-deep/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-10">
          <div className="flex items-center gap-3">
            <span className="relative block h-12 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
              <span className="scroll-dot absolute left-0 top-0 h-4 w-px bg-gold" />
            </span>
            <span className="text-[10px] uppercase tracking-[0.42em] text-ivory/60">Scroll</span>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
              ))}
            </span>
            <span className="text-[11px] uppercase tracking-[0.28em] text-ivory/70">
              {BUSINESS.rating} · {BUSINESS.reviews} Google Reviews
            </span>
          </div>

          <p className="hidden text-[11px] uppercase tracking-[0.28em] text-ivory/50 lg:block">
            Railway Station Road · Dindigul
          </p>
        </div>
      </div>
    </section>
  );
}

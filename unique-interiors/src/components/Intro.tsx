import { Star } from "lucide-react";
import { BUSINESS } from "../data/content";
import { IMAGES } from "../data/images";
import Kicker from "./Kicker";
import Reveal from "./Reveal";

const STATS = [
  { v: "5.0", l: "Google Rating" },
  { v: "21", l: "Verified Reviews" },
  { v: "8", l: "Design Disciplines" },
];

export default function Intro() {
  return (
    <section id="about" className="scroll-mt-20 overflow-hidden bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-start gap-16 lg:grid-cols-12">
          {/* Single high-resolution project photograph */}
          <div className="relative lg:col-span-7">
            <Reveal>
              <div className="relative md:pl-6 md:pt-6">
                <div
                  className="absolute left-0 top-0 hidden h-full w-full border border-gold/50 md:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden bg-forest/5">
                  <img
                    src={IMAGES.introMain}
                    alt="A finished salon interior by Unique Interiors"
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-[1.8s] ease-out hover:scale-[1.025]"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                </div>
                <div className="absolute bottom-6 left-5 bg-forest px-4 py-3 text-ivory shadow-xl md:bottom-8 md:left-8">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                    <p className="font-display text-2xl leading-none">{BUSINESS.rating}</p>
                  </div>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.3em] text-ivory/60">
                    {BUSINESS.reviews} Google Reviews
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Copy column */}
          <div className="lg:col-span-5 lg:pt-20">
            <Reveal>
              <Kicker n="01" label="The Studio" />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-7 font-display text-4xl leading-[1.08] text-forest md:text-[3.4rem]">
                Designing Beyond <em className="italic text-gold-deep">Expectations.</em>
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-7 max-w-lg leading-relaxed text-charcoal/70">
                Unique Interiors is a full-service interior design studio based in Dindigul, Tamil
                Nadu. From family homes to salons, shops and offices, we design spaces that are as
                considered in their final details as they are in their first impression.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-5 max-w-lg leading-relaxed text-charcoal/70">
                We take you from the first sketch to the final handover — design, materials,
                fabrication and site execution under one roof — so the room you walk into is
                exactly the one we drew.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <blockquote className="mt-9 border-l-2 border-gold pl-6">
                <p className="font-display text-xl italic leading-snug text-forest md:text-2xl">
                  "We don't decorate rooms. We shape how a space feels, functions and ages."
                </p>
                <cite className="mt-4 block text-[11px] uppercase not-italic tracking-[0.3em] text-charcoal/50">
                  — The Unique Interiors Team
                </cite>
              </blockquote>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-11 grid max-w-md grid-cols-3 divide-x divide-forest/15 border-t border-forest/15 pt-7">
                {STATS.map((s) => (
                  <div key={s.l} className="px-4 first:pl-0">
                    <p className="font-display text-3xl text-forest">{s.v}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-charcoal/50">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

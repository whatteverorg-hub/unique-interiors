import { ExternalLink, Star } from "lucide-react";
import { BUSINESS, TESTIMONIALS } from "../data/content";
import Kicker from "./Kicker";
import Reveal from "./Reveal";

const OFFSETS = ["", "lg:ml-14", "lg:ml-28"];

function Stars() {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-gold text-gold" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-forest py-24 text-ivory md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-12">
        {/* Sticky rating summary */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Kicker n="05" label="Word of Mouth" dark />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-7 font-display text-4xl leading-[1.1] md:text-[3.4rem]">
                Loved by the people who <em className="italic text-gold">live in our work.</em>
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-10 flex items-end gap-5">
                <p className="font-display text-8xl leading-none text-gold">{BUSINESS.rating}</p>
                <div className="pb-2">
                  <div className="flex gap-1" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="mt-3 max-w-[180px] text-sm leading-relaxed text-ivory/60">
                    Based on {BUSINESS.reviews} verified Google reviews.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <a
                href={BUSINESS.googleReviews}
                target="_blank"
                rel="noreferrer"
                className="group mt-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-gold transition-colors hover:text-ivory"
              >
                Read them on Google
                <ExternalLink
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>
        </div>

        {/* Staggered testimonial cards */}
        <div className="lg:col-span-7">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.tag} delay={i * 130} className={`mb-8 last:mb-0 ${OFFSETS[i]}`}>
              <figure className="group relative bg-ivory p-7 shadow-[0_50px_90px_-45px_rgba(0,0,0,0.7)] transition-transform duration-700 hover:-translate-y-1.5 md:p-10">
                <span
                  className="absolute -top-6 left-7 select-none font-display text-[5.5rem] leading-none text-gold"
                  aria-hidden="true"
                >
                  "
                </span>
                <Stars />
                <blockquote className="mt-5 font-display text-xl italic leading-snug text-forest md:text-[1.45rem]">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-forest/10 pt-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center bg-forest font-display text-lg italic text-gold">
                    G
                  </span>
                  <div>
                    <p className="text-sm font-medium text-forest">Verified Google Review</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.26em] text-charcoal/50">{t.tag}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

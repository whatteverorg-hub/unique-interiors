import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../data/content";
import Kicker from "./Kicker";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-ivory pb-32 pt-8 md:pb-44 md:pt-12">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8 md:mb-24">
          <div>
            <Reveal>
              <Kicker n="02" label="What We Craft" />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-7 font-display text-4xl leading-[1.05] text-forest md:text-6xl">
                Eight Disciplines.
                <br className="hidden md:block" /> <em className="italic text-gold-deep">One Standard.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-xs border-l border-gold pl-5 text-sm leading-relaxed text-charcoal/60">
              From a single modular kitchen to a complete commercial fit-out, every service is
              delivered with the same obsession for finish.
            </p>
          </Reveal>
        </div>

        {/* Staggered two-column grid */}
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 120} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <article className="group">
                <div className="relative overflow-hidden bg-forest">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.07]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-forest/25 transition-colors duration-700 group-hover:bg-transparent" aria-hidden="true" />
                  <span className="absolute left-4 top-4 bg-forest/90 px-3 py-1.5 font-display text-sm italic text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-5 pt-6">
                  <div>
                    <h3 className="font-display text-[1.55rem] leading-tight text-forest transition-colors duration-500 group-hover:text-gold-deep md:text-2xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal/60">{s.desc}</p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-5 block h-px w-12 bg-gold/50 transition-all duration-700 group-hover:w-full group-hover:bg-gold" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Gem, HeartHandshake, PenTool, Ruler, Briefcase } from "lucide-react";
import { BUSINESS, WHY_ITEMS } from "../data/content";
import Kicker from "./Kicker";
import Reveal from "./Reveal";

const ICONS = [PenTool, Gem, Ruler, Briefcase, HeartHandshake];

const STATS = [
  { v: BUSINESS.rating, l: "Google Rating" },
  { v: String(BUSINESS.reviews), l: "Verified Reviews" },
  { v: "01", l: "Studio · Dindigul" },
];

export default function WhyUs() {
  return (
    <section id="why" className="scroll-mt-20 bg-ivory py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
        {/* Sticky intro column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Kicker n="04" label="The Unique Standard" />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-7 font-display text-4xl leading-[1.05] text-forest md:text-6xl">
                Every Detail <em className="italic text-gold-deep">Matters.</em>
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-7 max-w-md leading-relaxed text-charcoal/65">
                Behind every five-star review is a long list of quiet decisions — the joint that
                lines up, the light that falls right, the finish that survives a decade. This is how
                we work.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9">
                <a href="#contact" className="btn btn-gold">Get a Free Consultation</a>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-12 flex max-w-md gap-8 border-t border-forest/15 pt-8">
                {STATS.map((s) => (
                  <div key={s.l} className="min-w-0">
                    <p className="font-display text-3xl text-forest">{s.v}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-charcoal/50">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scrolling detail rows */}
        <div className="lg:col-span-7">
          <div>
            {WHY_ITEMS.map((item, i) => {
              const Icon = ICONS[i] ?? PenTool;
              return (
                <Reveal key={item.title} delay={i * 90}>
                  <div className="group flex items-start gap-5 border-t border-forest/15 py-7 transition-all duration-500 hover:pl-4 md:gap-8 md:py-9">
                    <span className="pt-1 font-display text-base italic text-gold/80">0{i + 1}</span>
                    <Icon
                      className="mt-0.5 h-6 w-6 shrink-0 text-gold transition-transform duration-500 group-hover:scale-110"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-xl text-forest md:text-[1.45rem]">{item.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal/60">{item.desc}</p>
                    </div>
                    <span
                      className="ml-auto mt-2 hidden h-px w-10 shrink-0 bg-gold/40 transition-all duration-700 group-hover:w-24 group-hover:bg-gold md:block"
                      aria-hidden="true"
                    />
                  </div>
                </Reveal>
              );
            })}
            <div aria-hidden="true" className="border-t border-forest/15" />
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  PROJECTS,
  PROJECT_FILTERS,
  type Project,
  type ProjectFilter,
} from "../data/content";
import Kicker from "./Kicker";
import Reveal from "./Reveal";

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All Projects");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible =
    filter === "All Projects" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const countFor = (f: ProjectFilter) =>
    f === "All Projects" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;

  /* Lightbox: ESC to close + body scroll lock */
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="projects" className="scroll-mt-20 bg-charcoal py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <Kicker n="03" label="Signature Work" dark />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-7 font-display text-4xl leading-[1.05] text-ivory md:text-6xl">
                Spaces We've <em className="italic text-gold">Brought to Life.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/50">
              A selection of recent work across homes, kitchens, salons and retail spaces in and
              around Dindigul.
            </p>
          </Reveal>
        </div>

        {/* Filter tabs */}
        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4" aria-label="Filter projects">
            {PROJECT_FILTERS.map((f) => {
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={isActive}
                  className={`group relative border-b pb-3 text-[11px] uppercase tracking-[0.26em] transition-colors duration-300 ${
                    isActive
                      ? "border-transparent text-gold"
                      : "border-ivory/15 text-sage hover:text-ivory"
                  }`}
                >
                  {f}
                  <span className="ml-1.5 font-display text-[13px] italic tracking-normal opacity-70">
                    {countFor(f)}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Masonry gallery — re-keys on filter for a staggered re-entry */}
        <div key={filter} className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={i * 80} y={28} className="mb-6 break-inside-avoid">
              <button
                type="button"
                onClick={() => setSelected(p)}
                aria-label={`Open project: ${p.title}`}
                className="group relative block w-full cursor-pointer overflow-hidden text-left"
              >
                <div className={`relative w-full overflow-hidden bg-forest-deep ${p.aspect}`}>
                  <img
                    src={p.img}
                    alt={`${p.title} — ${p.category} interior in ${p.location}`}
                    className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.06]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <p className="text-[10px] uppercase tracking-[0.34em] text-gold">{p.category}</p>
                    <h3 className="mt-2 font-display text-xl text-ivory md:text-2xl">{p.title}</h3>
                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="pt-2 text-xs text-ivory/60">{p.location}</p>
                      </div>
                    </div>
                    <div className="-translate-x-2 flex items-center gap-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                      <span className="text-[10px] uppercase tracking-[0.32em] text-ivory/85">
                        View Project
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[90] overflow-y-auto bg-forest-deep/95 p-4 backdrop-blur-sm md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="mx-auto flex min-h-full max-w-4xl flex-col justify-center">
            <div
              className="lightbox-in relative overflow-hidden bg-charcoal shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.img} alt={selected.title} className="max-h-[60vh] w-full object-cover" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project view"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center border border-ivory/30 bg-forest-deep/70 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.34em] text-gold">
                    {selected.category} — {selected.location}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-ivory md:text-3xl">{selected.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/70">{selected.blurb}</p>
                </div>
                <a href="#contact" onClick={() => setSelected(null)} className="btn btn-gold btn-sm shrink-0">
                  Start Yours
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

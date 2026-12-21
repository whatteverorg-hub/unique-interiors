import { MessageCircle } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-deep pt-20 text-ivory/60">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" className="flex items-baseline gap-2.5">
              <span className="font-display text-3xl text-ivory">Unique</span>
              <span className="h-5 w-px rotate-12 bg-gold/70" aria-hidden="true" />
              <span className="text-[10px] uppercase tracking-[0.42em] text-gold">Interiors</span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/55">
              A full-service interior design studio in Dindigul, Tamil Nadu — crafting residential,
              kitchen, commercial and retail spaces with exceptional attention to detail.
            </p>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold btn-sm mt-8"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.34em] text-gold/90">Explore</p>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-sm text-ivory/60 transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.34em] text-gold/90">Studio Info</p>
            <address className="mt-6 text-sm leading-relaxed text-ivory/60 not-italic">
              {BUSINESS.address}
              <br />
              <br />
              <a href={BUSINESS.phoneHref} className="hover:text-gold">
                {BUSINESS.phoneDisplay}
              </a>
              <br />
              {BUSINESS.hours}
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-ivory/10 py-8 text-[11px] uppercase tracking-[0.2em] md:flex-row">
          <p>© {year} Unique Interiors. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

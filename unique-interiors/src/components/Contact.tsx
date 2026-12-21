import { useState, type ChangeEvent, type FormEvent } from "react";
import { ChevronDown, Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { BUSINESS, SERVICES } from "../data/content";
import Kicker from "./Kicker";
import Reveal from "./Reveal";

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Something else"];

const inputCls =
  "mt-2 w-full border-b border-charcoal/25 bg-transparent py-3 text-[15px] text-forest outline-none transition-colors placeholder:text-charcoal/30 focus:border-gold";
const labelCls = "text-[10px] uppercase tracking-[0.26em] text-charcoal/55";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  /* Honest hand-off: the form opens WhatsApp with the details pre-filled. */
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    const lines = [
      "Hello Unique Interiors,",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service required: ${form.service || "General consultation"}`,
      form.message ? `Message: ${form.message}` : "",
    ].filter(Boolean);
    window.open(
      `${BUSINESS.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-ivory py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
        {/* Info column */}
        <div>
          <Reveal>
            <Kicker n="06" label="Start the Conversation" />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-7 font-display text-4xl leading-[1.08] text-forest md:text-[3.4rem]">
              Let's Create Something <em className="italic text-gold-deep">Beautiful.</em>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-md leading-relaxed text-charcoal/65">
              Tell us about your space — a home, a kitchen, a shop or a salon — and we'll walk you
              through design, materials and timeline in a free consultation.
            </p>
          </Reveal>

          <div className="mt-10 max-w-md space-y-4">
            <Reveal delay={200}>
              <a
                href={BUSINESS.phoneHref}
                className="group flex items-center gap-5 border border-forest/15 p-5 transition-all duration-500 hover:border-gold hover:shadow-[0_20px_40px_-25px_rgba(16,40,32,0.5)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 text-gold">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-charcoal/50">
                    Call the Studio
                  </span>
                  <span className="mt-1 block font-display text-xl text-forest transition-colors group-hover:text-gold-deep">
                    {BUSINESS.phoneDisplay}
                  </span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={260}>
              <a
                href={BUSINESS.mapsDirections}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-5 border border-forest/15 p-5 transition-all duration-500 hover:border-gold hover:shadow-[0_20px_40px_-25px_rgba(16,40,32,0.5)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 text-gold">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-charcoal/50">
                    Visit Us
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-forest/90">{BUSINESS.address}</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={320}>
              <div className="flex items-center gap-5 border border-forest/15 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 text-gold">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-charcoal/50">
                    Studio Hours
                  </span>
                  <span className="mt-1 block text-sm text-forest/90">{BUSINESS.hours}</span>
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={380}>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={BUSINESS.phoneHref} className="btn btn-gold">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Click to Call
              </a>
              <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" className="btn btn-forest">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
              <a href={BUSINESS.mapsDirections} target="_blank" rel="noreferrer" className="btn btn-outline">
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Directions
              </a>
            </div>
          </Reveal>
        </div>

        {/* Form column */}
        <Reveal delay={200} y={40}>
          <form
            onSubmit={onSubmit}
            className="relative border-t-2 border-gold bg-white p-7 shadow-[0_60px_120px_-60px_rgba(16,40,32,0.45)] md:p-10"
          >
            <p className="text-[10px] uppercase tracking-[0.34em] text-charcoal/50">
              Free Consultation Form
            </p>
            <h3 className="mt-3 font-display text-2xl text-forest">Tell us about your space.</h3>

            <div className="mt-8 grid gap-7 sm:grid-cols-2">
              <label className="block">
                <span className={labelCls}>Your Name *</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={onChange}
                  placeholder="Full name"
                  className={inputCls}
                />
              </label>
              <label className="block">
                <span className={labelCls}>Phone *</span>
                <input
                  type="tel"
                  name="phone"
                  required
                  pattern="[0-9+() -]{7,15}"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="+91 90000 00000"
                  className={inputCls}
                />
              </label>
            </div>

            <label className="mt-7 block">
              <span className={labelCls}>Service Required</span>
              <div className="relative">
                <select
                  name="service"
                  value={form.service}
                  onChange={onChange}
                  className={`${inputCls} appearance-none pr-8`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-gold"
                  aria-hidden="true"
                />
              </div>
            </label>

            <label className="mt-7 block">
              <span className={labelCls}>Message</span>
              <textarea
                name="message"
                rows={3}
                value={form.message}
                onChange={onChange}
                placeholder="Tell us about the space, the mood you want, the timeline..."
                className={`${inputCls} resize-none`}
              />
            </label>

            <button type="submit" className="btn btn-gold mt-9 w-full">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send via WhatsApp
            </button>
            <p className="mt-4 text-center text-xs leading-relaxed text-charcoal/50" aria-live="polite">
              {sent
                ? "WhatsApp is opening with your details — hit send there to reach us instantly."
                : "Your details open directly in our WhatsApp — nothing is stored or emailed."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

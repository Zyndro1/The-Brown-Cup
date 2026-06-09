import {
  WA_LINK,
  PHONE,
  PHONE_TEL,
  EMAIL,
  ADDRESS,
  MAPS_URL,
  ZOMATO,
  SWIGGY,
} from "./common";
import { WhatsAppIcon } from "./Waves";

const HOURS = [
  { day: "Monday – Friday", time: "8:00 AM – 10:00 PM" },
  { day: "Saturday – Sunday", time: "8:00 AM – 11:00 PM" },
];

export default function Location() {
  return (
    <section id="findus" className="relative bg-linen py-20 md:py-28 px-6 noise-bg">
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center reveal">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-gold">
            Find Us
          </p>
          <h2
            className="mt-4 font-[family-name:var(--font-display)] font-bold text-espresso leading-[1.05]"
            style={{ fontSize: "clamp(36px, 4vw, 60px)" }}
          >
            We're Right{" "}
            <span className="italic text-gold">Around the Corner</span>
          </h2>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          {/* Left — info */}
          <div className="reveal bg-card rounded-3xl p-7 md:p-10 border border-warm-border shadow-[0_8px_32px_-18px_rgba(44,26,14,0.25)]">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-3"
            >
              <span className="text-2xl" aria-hidden="true">📍</span>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-muted">
                  Address
                </p>
                <p className="mt-1 font-semibold text-espresso text-lg leading-snug group-hover:text-gold transition-colors">
                  {ADDRESS}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm text-gold font-semibold">
                  Open in Google Maps <span aria-hidden="true">↗</span>
                </span>
              </div>
            </a>

            {/* Hours */}
            <div className="mt-8 flex items-start gap-3">
              <span className="text-2xl" aria-hidden="true">🕐</span>
              <div className="flex-1">
                <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-muted">
                  Hours
                </p>
                <ul className="mt-2 divide-y divide-warm-border rounded-xl overflow-hidden border border-warm-border">
                  {HOURS.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between px-4 py-3 bg-cream/40"
                    >
                      <span className="font-medium text-espresso text-sm">{h.day}</span>
                      <span className="font-[family-name:var(--font-mono)] text-espresso text-sm">
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact row */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={PHONE_TEL}
                className="flex items-start gap-3 p-4 rounded-2xl bg-cream/60 border border-warm-border hover:bg-cream transition-colors"
              >
                <span className="text-xl" aria-hidden="true">📞</span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted">
                    Call
                  </p>
                  <p className="font-semibold text-espresso">{PHONE}</p>
                </div>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-start gap-3 p-4 rounded-2xl bg-cream/60 border border-warm-border hover:bg-cream transition-colors"
              >
                <span className="text-xl" aria-hidden="true">📧</span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted">
                    Email
                  </p>
                  <p className="font-semibold text-espresso break-all">{EMAIL}</p>
                </div>
              </a>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-3 bg-whatsapp hover:brightness-110 text-white font-semibold px-6 py-4 rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Reserve on WhatsApp
            </a>

            {/* Delivery row */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted">
                Also on:
              </span>
              <a
                href={ZOMATO}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-espresso text-cream text-sm font-semibold px-4 py-2 rounded-full hover:bg-deep-brown transition-colors"
              >
                🍽️ Zomato · Order Now
              </a>
              <a
                href={SWIGGY}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-espresso text-cream text-sm font-semibold px-4 py-2 rounded-full hover:bg-deep-brown transition-colors"
              >
                🛵 Swiggy · Order Now
              </a>
            </div>

            <p className="mt-5 text-xs text-muted">
              🅿 Free parking available on-site.
            </p>
          </div>

          {/* Right — map */}
          <div className="reveal relative rounded-3xl overflow-hidden border border-warm-border shadow-[0_8px_32px_-18px_rgba(44,26,14,0.25)] min-h-[380px] md:min-h-[520px]">
            <iframe
              title="The Brown Cup Cafe on Google Maps"
              className="warm-map w-full h-full absolute inset-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Indiranagar+Bengaluru&output=embed"
            />
            {/* Fallback styled map card */}
            <div className="absolute inset-0 grad-coffee flex items-center justify-center">
              <div className="text-center px-8">
                <div className="text-7xl mb-4">📍</div>
                <p className="font-[family-name:var(--font-display)] italic text-cream text-2xl">
                  Indiranagar, Bengaluru
                </p>
                <p className="mt-3 text-cream/70 max-w-sm mx-auto">
                  100 Feet Road · 5 minutes from Indiranagar Metro Station
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 bg-gold hover:bg-amber text-espresso font-semibold px-5 py-3 rounded-full"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

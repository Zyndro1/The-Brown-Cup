import { WA_LINK, ZOMATO } from "./common";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full flex flex-col md:flex-row">
      {/* Left — dark espresso */}
      <div className="relative md:w-[55%] min-h-[60vh] md:min-h-screen bg-espresso text-cream overflow-hidden flex items-center">
        {/* Coffee ring watermarks */}
        <div
          className="coffee-ring"
          style={{ width: 520, height: 520, top: "-8%", right: "-12%" }}
        />
        <div
          className="coffee-ring"
          style={{ width: 320, height: 320, bottom: "-6%", left: "-6%" }}
        />
        <div
          className="coffee-ring"
          style={{ width: 180, height: 180, top: "38%", left: "18%" }}
        />

        <div className="relative z-10 w-full max-w-2xl mx-auto px-6 md:px-12 py-24 md:py-0">
          <p
            className="stagger text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-cream/70"
            style={{ animationDelay: "0.1s" }}
          >
            ☕ Est. 2015 · Handcrafted with love
          </p>

          <h1
            className="stagger mt-6 md:mt-10 font-[family-name:var(--font-display)] italic font-bold leading-[1.02] text-cream"
            style={{
              fontSize: "clamp(52px, 7vw, 96px)",
              animationDelay: "0.25s",
            }}
          >
            A Cup Above{" "}
            <span className="block text-gold">The Rest.</span>
          </h1>

          <p
            className="stagger mt-6 md:mt-8 text-base md:text-lg text-cream/70 max-w-lg leading-relaxed"
            style={{ animationDelay: "0.4s" }}
          >
            Artisan coffee, chef-made food, and warm vibes — all day, every day.
          </p>

          <div
            className="stagger mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
            style={{ animationDelay: "0.55s" }}
          >
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-amber text-espresso font-semibold px-6 py-3.5 rounded-full transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              View Menu
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-cream/60 text-cream hover:bg-cream hover:text-espresso font-semibold px-6 py-3.5 rounded-full transition-all"
            >
              Reserve Table
            </a>
            <a
              href={ZOMATO}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-cream/60 text-cream hover:bg-cream hover:text-espresso font-semibold px-6 py-3.5 rounded-full transition-all"
            >
              Order Online
              <span className="text-[11px] tracking-wider opacity-80">
                Zomato · Swiggy
              </span>
            </a>
          </div>

          {/* Rating badge */}
          <div
            className="stagger mt-10 md:mt-14 inline-flex items-center gap-2 bg-cream/10 border border-cream/15 rounded-full px-4 py-2"
            style={{ animationDelay: "0.7s" }}
          >
            <span className="text-gold" aria-hidden="true">
              ⭐
            </span>
            <span className="text-sm font-medium text-cream">
              4.8 on Google · 500+ Reviews
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-arrow absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/60 text-xs hidden md:flex flex-col items-center gap-2">
          <span className="tracking-[0.3em] uppercase text-[10px]">Scroll</span>
          <span className="block w-[1px] h-10 bg-cream/40" />
        </div>
      </div>

      {/* Right — image */}
      <div className="relative md:w-[45%] min-h-[40vh] md:min-h-screen overflow-hidden grad-warm">
        {/* Decorative steam */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-[180px] md:text-[260px] leading-none drop-shadow-2xl">
              ☕
            </div>
            <p className="mt-4 font-[family-name:var(--font-display)] italic text-cream/90 text-xl md:text-2xl">
              Handcrafted daily
            </p>
          </div>
        </div>

        {/* Overlay grain */}
        <div className="absolute inset-0 opacity-30 mix-blend-overlay"
             style={{
               backgroundImage:
                 "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15), transparent 40%), radial-gradient(circle at 70% 70%, rgba(0,0,0,0.25), transparent 45%)",
             }}
        />

        {/* Bottom tag */}
        <div className="absolute bottom-6 right-6 bg-card/95 backdrop-blur rounded-full px-4 py-2 text-xs font-semibold text-espresso shadow-lg">
          Open 7 days · 8am onwards
        </div>
      </div>
    </section>
  );
}

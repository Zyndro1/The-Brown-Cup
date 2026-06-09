const TESTIMONIALS = [
  {
    source: "Google",
    name: "Ananya & Rohan",
    label: "Dine-in Guests",
    quote:
      "Easily our favourite cafe in Indiranagar. The cold brew is addictive and the avocado toast is the best we've had in the city.",
  },
  {
    source: "Zomato",
    name: "Karthik M.",
    label: "Regular Customer",
    quote:
      "I work from here most mornings. Great coffee, fast Wi-Fi, and a warm, quiet vibe. The staff remember my order now.",
  },
  {
    source: "Google",
    name: "Priya S.",
    label: "Dine-in Guest",
    quote:
      "The tiramisu is unreal. Perfectly balanced espresso, not too sweet. We come back every weekend just for it.",
  },
];

function Stars() {
  return (
    <span className="text-gold text-sm tracking-tight" aria-label="5 out of 5 stars">
      ★★★★★
    </span>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="relative bg-cream py-20 md:py-28 px-6 noise-bg">
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center reveal">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-gold">
            What People Say
          </p>
          <h2
            className="mt-4 font-[family-name:var(--font-display)] font-bold text-espresso leading-[1.05]"
            style={{ fontSize: "clamp(36px, 4vw, 60px)" }}
          >
            Words From Our{" "}
            <span className="italic text-gold">Happy Guests</span>
          </h2>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.name}
              className="reveal relative bg-card rounded-2xl p-7 md:p-8 border-l-[3px] border-gold shadow-[0_8px_24px_-16px_rgba(44,26,14,0.25)] border border-warm-border"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted">
                  {t.source}
                </span>
                <Stars />
              </div>

              <p className="mt-5 font-[family-name:var(--font-display)] italic text-espresso text-lg md:text-xl leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-6 pt-5 border-t border-warm-border">
                <p className="font-semibold text-espresso">{t.name}</p>
                <p className="text-sm text-muted">{t.label}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Google rating badge */}
        <div className="mt-14 text-center reveal">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-5 bg-card border border-warm-border rounded-full px-5 py-3 shadow-sm">
            <span className="inline-flex items-center gap-2">
              <span className="text-gold text-base">⭐</span>
              <span className="font-semibold text-espresso">4.8</span>
              <span className="text-muted text-sm">· 500+ Google Reviews</span>
            </span>
            <span className="hidden sm:block w-px h-5 bg-warm-border" />
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-gold hover:text-amber inline-flex items-center gap-1"
            >
              Read All Reviews <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

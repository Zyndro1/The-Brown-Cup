const FEATURES = [
  {
    icon: "🫘",
    title: "Handcrafted Coffee",
    desc: "Single-origin Arabica beans, roasted small-batch and brewed fresh every single cup.",
  },
  {
    icon: "👨‍🍳",
    title: "Chef-Curated Menu",
    desc: "Seasonal ingredients, made-from-scratch sauces, and honest recipes you can taste.",
  },
  {
    icon: "🛵",
    title: "Dine-in, Takeaway & Delivery",
    desc: "Stay a while, grab-and-go, or let us come to you via Zomato and Swiggy.",
  },
  {
    icon: "🌿",
    title: "Cozy Ambiance",
    desc: "Warm lighting, soft music, quiet corners — perfect for work, dates, or a slow afternoon.",
  },
];

export default function Features() {
  return (
    <section className="relative bg-linen py-20 md:py-28 px-6 noise-bg">
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center reveal">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-gold">
            The Brown Cup Experience
          </p>
          <h2
            className="mt-4 font-[family-name:var(--font-display)] font-bold text-espresso leading-[1.05]"
            style={{ fontSize: "clamp(36px, 4vw, 60px)" }}
          >
            More Than Just{" "}
            <span className="italic text-gold">Good Coffee</span>
          </h2>
          <p className="mt-5 text-muted max-w-xl mx-auto leading-relaxed">
            Four little reasons people keep coming back — beyond the coffee itself.
          </p>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              className="reveal lift relative bg-card rounded-2xl p-7 md:p-9 border border-warm-border shadow-[0_8px_24px_-16px_rgba(44,26,14,0.25)] overflow-hidden group"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Left accent border on hover */}
              <span className="absolute left-0 top-6 bottom-6 w-[3px] bg-gold scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300" />

              <div className="flex items-start gap-5">
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-linen flex items-center justify-center text-3xl">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-semibold text-espresso">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-muted leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

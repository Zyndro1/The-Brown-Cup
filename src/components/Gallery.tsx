import { WaveTop, WaveBottom } from "./Waves";
import { INSTAGRAM } from "./common";

const TILES = [
  { caption: "Our signature cold brew", emoji: "🧊", grad: "grad-coffee", span: 2 },
  { caption: "Hand-poured daily", emoji: "☕", grad: "grad-latte", span: 1 },
  { caption: "Chef's morning specials", emoji: "🍳", grad: "grad-food", span: 1 },
  { caption: "A quiet corner", emoji: "🪴", grad: "grad-warm", span: 2 },
  { caption: "Dessert dreams", emoji: "🍰", grad: "grad-dessert", span: 1 },
  { caption: "Golden hour at the cafe", emoji: "🌇", grad: "grad-latte", span: 1 },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-espresso">
      <div className="-mb-1">
        <WaveTop fill="#F5E6C8" />
      </div>

      <div className="relative py-20 md:py-28 px-6">
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center reveal">
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-gold">
              Inside The Brown Cup
            </p>
            <h2
              className="mt-4 font-[family-name:var(--font-display)] italic font-semibold text-cream leading-[1.05]"
              style={{ fontSize: "clamp(36px, 4vw, 60px)" }}
            >
              Come for the coffee,{" "}
              <span className="block text-gold">stay for the vibe.</span>
            </h2>
          </div>

          {/* Masonry grid */}
          <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 auto-rows-[160px] md:auto-rows-[200px]">
            {TILES.map((t, i) => (
              <figure
                key={t.caption}
                className={`reveal relative group rounded-2xl overflow-hidden ${t.grad} shadow-xl cursor-pointer`}
                style={{ gridRow: `span ${t.span}`, transitionDelay: `${i * 50}ms` }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-6xl md:text-7xl opacity-80 group-hover:scale-110 transition-transform duration-700">
                  {t.emoji}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Hover overlay */}
                <figcaption className="absolute inset-0 bg-cream/95 flex flex-col items-center justify-center text-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-4xl mb-3">{t.emoji}</span>
                  <p className="font-[family-name:var(--font-display)] italic text-espresso text-lg md:text-xl font-semibold">
                    {t.caption}
                  </p>
                  <span className="mt-3 text-[11px] tracking-[0.25em] uppercase text-gold font-semibold">
                    @thebrowncup
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Instagram CTA */}
          <div className="mt-14 text-center reveal">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border border-cream/40 text-cream hover:bg-cream hover:text-espresso font-semibold px-6 py-3.5 rounded-full transition-all"
            >
              <span aria-hidden="true">📸</span>
              Follow us @thebrowncup
            </a>
          </div>
        </div>
      </div>

      <div className="-mt-1">
        <WaveBottom fill="#FAF3E0" />
      </div>
    </section>
  );
}

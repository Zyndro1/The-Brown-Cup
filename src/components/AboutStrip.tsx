import { WaveTop, WaveBottom } from "./Waves";

export default function AboutStrip() {
  return (
    <section id="about" className="relative bg-espresso">
      <div className="-mb-1">
        <WaveTop fill="#FAF3E0" />
      </div>

      <div className="relative py-20 md:py-28 px-6 text-center reveal">
        <div className="max-w-5xl mx-auto">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-gold mb-6">
            Our Story
          </p>
          <h2
            className="font-[family-name:var(--font-display)] italic font-semibold text-cream leading-tight"
            style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
          >
            &ldquo;Freshly brewed. Lovingly made.{" "}
            <span className="text-gold">Always worth it.</span>&rdquo;
          </h2>

          <div className="mt-10 md:mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-cream/90 text-sm md:text-base">
            <span>
              Since <span className="text-gold font-semibold">2015</span>
            </span>
            <span className="text-gold/60 hidden sm:inline">·</span>
            <span>
              <span className="text-gold font-semibold">100%</span> Arabica Beans
            </span>
            <span className="text-gold/60 hidden sm:inline">·</span>
            <span>
              Chef-<span className="text-gold font-semibold">Curated</span> Menu
            </span>
            <span className="text-gold/60 hidden sm:inline">·</span>
            <span>
              Open <span className="text-gold font-semibold">7 Days</span>
            </span>
          </div>
        </div>
      </div>

      <div className="-mt-1">
        <WaveBottom fill="#FAF3E0" />
      </div>
    </section>
  );
}

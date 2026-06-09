import { WA_LINK, PHONE_TEL, ZOMATO, ADDRESS } from "./common";
import { WhatsAppIcon } from "./Waves";

export default function CtaBanner() {
  return (
    <section className="relative bg-espresso py-20 md:py-28 px-6 overflow-hidden">
      {/* Decorative coffee rings */}
      <div
        className="coffee-ring"
        style={{ width: 420, height: 420, top: "-10%", left: "-8%" }}
      />
      <div
        className="coffee-ring"
        style={{ width: 320, height: 320, bottom: "-10%", right: "-6%" }}
      />

      <div className="relative max-w-4xl mx-auto text-center reveal">
        <div className="text-6xl md:text-7xl mb-4" aria-hidden="true">
          ☕
        </div>
        <h2
          className="font-[family-name:var(--font-display)] italic font-semibold text-cream leading-[1.03]"
          style={{ fontSize: "clamp(40px, 5vw, 72px)" }}
        >
          Your Table is{" "}
          <span className="block text-gold">Waiting.</span>
        </h2>
        <p className="mt-6 text-cream/70 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Walk in anytime or reserve ahead. We love having you.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href={PHONE_TEL}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-cream/60 text-cream hover:bg-cream hover:text-espresso font-semibold px-6 py-3.5 rounded-full transition-all"
          >
            📞 Call to Reserve
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-whatsapp hover:brightness-110 text-white font-semibold px-6 py-3.5 rounded-full transition-all shadow-lg"
          >
            <WhatsAppIcon className="w-5 h-5" />
            WhatsApp Us
          </a>
          <a
            href={ZOMATO}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-cream/60 text-cream hover:bg-cream hover:text-espresso font-semibold px-6 py-3.5 rounded-full transition-all"
          >
            🛵 Order on Zomato
          </a>
        </div>

        <p className="mt-10 text-cream/50 text-sm leading-relaxed">
          {ADDRESS} · Open 8am – late, 7 days a week.
        </p>
      </div>
    </section>
  );
}

import { useState } from "react";
import { WA_LINK } from "./common";
import { WhatsAppIcon } from "./Waves";

export default function WhatsAppButton() {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-[9999]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Tooltip */}
      <div
        className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap transition-all duration-200 pointer-events-none ${
          hover ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
        }`}
      >
        <div className="bg-card text-espresso text-xs md:text-sm font-semibold px-3.5 py-2 rounded-full shadow-lg border border-warm-border">
          Reserve or Order on WhatsApp
        </div>
      </div>

      <a
        href={WA_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="Reserve or Order on WhatsApp"
        className="wa-pulse relative flex items-center justify-center w-[52px] h-[52px] md:w-14 md:h-14 rounded-full bg-whatsapp text-white shadow-xl hover:scale-110 transition-transform"
      >
        <WhatsAppIcon className="w-7 h-7 md:w-8 md:h-8" />
      </a>
    </div>
  );
}

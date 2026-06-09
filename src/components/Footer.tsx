import { WaveTop } from "./Waves";
import {
  WA_LINK,
  PHONE,
  PHONE_TEL,
  EMAIL,
  ADDRESS,
  INSTAGRAM,
} from "./common";

const QUICK = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Reserve", href: WA_LINK, external: true },
  { label: "Order Online", href: "https://www.zomato.com/", external: true },
];

const SOCIALS = [
  { label: "Instagram", href: INSTAGRAM, icon: "📸" },
  { label: "Facebook", href: "https://facebook.com", icon: "👍" },
  { label: "YouTube", href: "https://youtube.com", icon: "▶" },
  { label: "WhatsApp", href: WA_LINK, icon: "💬", external: true },
];

export default function Footer() {
  return (
    <footer className="relative bg-espresso text-cream">
      <div className="-mb-1">
        <WaveTop fill="#F5E6C8" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-3xl" aria-hidden="true">☕</span>
              <span className="font-[family-name:var(--font-display)] italic text-2xl font-semibold">
                The Brown Cup
              </span>
            </div>
            <p className="mt-5 text-cream/70 leading-relaxed max-w-sm">
              Where every cup tells a story. Handcrafted coffee, chef-made food & warm vibes — all day, every day.
            </p>
            <p className="mt-4 font-[family-name:var(--font-display)] italic text-gold">
              Serving warmth since 2015.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-gold">
              Quick Links
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-y-3 gap-x-4">
              {QUICK.map((q) => (
                <li key={q.label}>
                  <a
                    href={q.href}
                    target={q.external ? "_blank" : undefined}
                    rel={q.external ? "noreferrer" : undefined}
                    className="text-cream/80 hover:text-gold transition-colors text-sm"
                  >
                    {q.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-gold">
              Contact
            </p>
            <ul className="mt-5 space-y-4 text-sm text-cream/80">
              <li className="leading-relaxed">
                📍 {ADDRESS}
              </li>
              <li>
                <a href={PHONE_TEL} className="hover:text-gold transition-colors">
                  📞 {PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-gold transition-colors break-all">
                  📧 {EMAIL}
                </a>
              </li>
              <li className="text-cream/60 text-xs">
                Open Mon–Fri · 8am – 10pm · Sat–Sun · 8am – 11pm
              </li>
            </ul>
          </div>
        </div>

        {/* Socials */}
        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-11 h-11 rounded-full border border-cream/25 text-cream/90 hover:bg-gold hover:text-espresso hover:border-gold transition-colors flex items-center justify-center text-base"
              >
                <span aria-hidden="true">{s.icon}</span>
              </a>
            ))}
          </div>

          <p className="text-xs text-cream/50 text-center md:text-right">
            Follow us for new menu drops, seasonal specials & cafe vibes.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <span>© {new Date().getFullYear()} The Brown Cup Cafe. All rights reserved.</span>
          <span className="font-[family-name:var(--font-display)] italic">
            Made with ☕ & ❤️ in India
          </span>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import { WA_LINK, cn } from "./common";

const LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Find Us", href: "#findus" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-card/90 backdrop-blur-md shadow-[0_4px_24px_-12px_rgba(44,26,14,0.25)] border-b border-warm-border"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 group"
            aria-label="The Brown Cup Cafe home"
          >
            <span className="text-2xl md:text-3xl leading-none" aria-hidden="true">
              ☕
            </span>
            <span
              className={cn(
                "font-[family-name:var(--font-display)] italic text-lg md:text-xl font-semibold tracking-tight transition-colors",
                scrolled ? "text-espresso" : "text-espresso"
              )}
            >
              The Brown Cup
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-espresso/80 hover:text-gold transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gold group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gold hover:bg-amber text-espresso font-semibold text-sm px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              Reserve a Table
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-card border border-warm-border"
          >
            <div className="relative w-5 h-4">
              <span
                className={cn(
                  "absolute left-0 w-5 h-[2px] bg-espresso transition-all",
                  open ? "top-1/2 rotate-45" : "top-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 w-5 h-[2px] bg-espresso transition-all",
                  open ? "opacity-0" : "opacity-100"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 w-5 h-[2px] bg-espresso transition-all",
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                )}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden transition-all duration-500",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        style={{ backgroundColor: "#FAF3E0" }}
      >
        <div className="h-full w-full flex flex-col items-center justify-center gap-8 px-8">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                animation: open ? `fadeSlideUp 0.5s ease ${0.1 + i * 0.08}s forwards` : "none",
                opacity: open ? 1 : 0,
              }}
              className="font-[family-name:var(--font-display)] italic text-3xl md:text-4xl text-espresso hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            style={{
              animation: open ? `fadeSlideUp 0.5s ease 0.6s forwards` : "none",
              opacity: open ? 1 : 0,
            }}
            className="mt-4 inline-flex items-center gap-2 bg-gold hover:bg-amber text-espresso font-semibold px-7 py-3.5 rounded-full"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </>
  );
}

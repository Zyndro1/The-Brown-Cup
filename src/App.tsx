import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import AboutStrip from "./components/AboutStrip";
import Menu from "./components/Menu";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Location from "./components/Location";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [, setReady] = useState(false);

  // Scroll reveal using IntersectionObserver
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    setReady(true);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-cream text-espresso overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <AboutStrip />
        <Menu />
        <Features />
        <Gallery />
        <Testimonials />
        <Location />
        <CtaBanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

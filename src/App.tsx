import { useEffect, useState } from "react";
import { AmbientBackground } from "./components/AmbientBackground";
import { AIBuddy } from "./components/AIBuddy";
import { Certificates } from "./components/Certificates";
import { Closing } from "./components/Closing";
import { Contact } from "./components/Contact";
import { CursorGlow } from "./components/CursorGlow";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

const SLIDES = [
  { id: "hero", label: "Hero" },
  { id: "work", label: "Projects 1" },
  { id: "work-2", label: "Projects 2" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
  { id: "closing", label: "Closing" },
];

export default function App() {
  const [activeSlide, setActiveSlide] = useState("hero");
  const [buddyOpen, setBuddyOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            setActiveSlide(entry.target.id);
          }
        }
      },
      { threshold: 0.5 }
    );

    for (const slide of SLIDES) {
      const el = document.getElementById(slide.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (document.activeElement as HTMLElement | null)?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        document.body.style.overflow === "hidden"
      ) {
        return;
      }

      const idx = SLIDES.findIndex((s) => s.id === activeSlide);
      let next = -1;
      if (e.key === "PageDown" || e.key === "ArrowDown") {
        next = Math.min((idx === -1 ? 0 : idx) + 1, SLIDES.length - 1);
      } else if (e.key === "PageUp" || e.key === "ArrowUp") {
        next = Math.max((idx === -1 ? 0 : idx) - 1, 0);
      }

      if (next !== -1 && next !== idx) {
        e.preventDefault();
        document.getElementById(SLIDES[next].id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSlide]);

  const scrollToSlide = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-[#F5F2ED] selection:bg-[#8B0D1A] selection:text-[#F5F2ED]">
      <CursorGlow />
      <AmbientBackground />
      <Navbar onOpenBuddy={() => setBuddyOpen(true)} />

      {/* Right-center slide navigation dots */}
      <nav
        aria-label="Slide navigation"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3"
      >
        {SLIDES.map((slide) => {
          const isCurrent = activeSlide === slide.id;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollToSlide(slide.id)}
              aria-label={`Go to ${slide.label} section`}
              aria-current={isCurrent ? "true" : undefined}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] ${
                isCurrent
                  ? "bg-[#8B0D1A] scale-125 shadow-[0_0_10px_rgba(139,13,26,0.8)]"
                  : "bg-[#F5F2ED]/25 hover:bg-[#F5F2ED]/60"
              }`}
            />
          );
        })}
      </nav>

      <main>
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <Experience />
        <Certificates />
        <Contact />
        <Closing />
      </main>

      <AIBuddy open={buddyOpen} onToggle={setBuddyOpen} />
    </div>
  );
}

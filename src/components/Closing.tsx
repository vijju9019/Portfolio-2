import { useEffect, useRef, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";

export const Closing = () => {
  const { closing, urls } = portfolioData;
  const sectionRef = useRef<HTMLElement>(null);
  const isActive = useSlideActive(sectionRef);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const socials = [
    {
      label: "LinkedIn",
      href: urls.linkedin,
      icon: <Linkedin className="w-5 h-5" />,
      external: true,
    },
    {
      label: "GitHub",
      href: urls.github,
      icon: <Github className="w-5 h-5" />,
      external: true,
    },
    {
      label: "Email",
      href: "mailto:" + urls.email,
      icon: <Mail className="w-5 h-5" />,
      external: false,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <section
      id="closing"
      ref={sectionRef}
      data-slide=""
      data-active={isActive}
      className="slide-section relative z-20 w-full px-6 sm:px-8 lg:px-12 py-12 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center justify-between min-h-[70dvh] relative">
        <div
          data-reveal=""
          style={{
            "--i": 0,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(139, 13, 26, 0.35) 0%, rgba(139, 13, 26, 0.12) 45%, transparent 72%)",
          } as React.CSSProperties}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] max-w-[100vw] h-[420px]"
        />

        <div aria-hidden="true" className="h-4" />

        <div className="relative z-10 flex flex-col items-center text-center w-full my-auto">
          <div className="relative flex items-center justify-center w-full">
            <span
              data-reveal=""
              style={{ "--i": 0 } as React.CSSProperties}
              aria-hidden="true"
              className="pointer-events-none select-none absolute font-display font-black uppercase tracking-tight text-[#8B0D1A]/20 leading-[0.9]"
            >
              <span className="block md:inline" style={{ fontSize: "clamp(3rem, 8.6vw, 8.2rem)" }}>
                VIJAY{" "}
              </span>
              <span className="block md:inline" style={{ fontSize: "clamp(3rem, 8.6vw, 8.2rem)" }}>
                PURANDARE
              </span>
            </span>

            <h2
              data-reveal=""
              style={{ "--i": 1, fontSize: "clamp(2.75rem, 8vw, 7.5rem)" } as React.CSSProperties}
              className="relative font-display font-black uppercase tracking-tight text-[#F5F2ED] leading-[0.92]"
            >
              <span className="block md:inline">VIJAY </span>
              <span className="block md:inline">PURANDARE</span>
            </h2>
          </div>

          <div
            data-reveal-line=""
            className="mt-5 mb-8 w-[120px] h-[2px] rounded-full"
            style={{ background: "linear-gradient(90deg, #8B0D1A 0%, #E03A4E 100%)" }}
          />

          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8">
            {socials.map((s, idx) => (
              <div
                key={s.label}
                data-reveal=""
                style={{ "--i": 3 + idx } as React.CSSProperties}
                className="relative group"
              >
                <a
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#F5F2ED]/15 bg-[#111]/80 text-[#F5F2ED] flex items-center justify-center transition-all duration-300 hover:border-[#8B0D1A] hover:-translate-y-1 hover:shadow-[0_0_18px_rgba(139,13,26,0.55)]"
                >
                  {s.icon}
                </a>
                <span
                  role="tooltip"
                  className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#141414] border border-[#F5F2ED]/15 font-mono text-[10px] uppercase tracking-wider text-[#F5F2ED] whitespace-nowrap"
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <p
            data-reveal=""
            style={{ "--i": 7 } as React.CSSProperties}
            className="font-serif italic text-[20px] sm:text-[22px] text-[#F5F2ED]/90 mb-3 max-w-xl"
          >
            “{closing.headline}”
          </p>

          <p
            data-reveal=""
            style={{ "--i": 8 } as React.CSSProperties}
            className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5F2ED]/55 mb-8"
          >
            {closing.subline}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            data-reveal=""
            style={{ "--i": 9 } as React.CSSProperties}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F5F2ED]/15 hover:border-[#8B0D1A] bg-[#111]/80 text-[#F5F2ED]/85 hover:text-[#F5F2ED] font-mono text-[11px] uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#E03A4E]" />
            Back to Top
          </button>
        </div>

        <footer className="relative z-10 w-full pt-8 mt-6 border-t border-[#F5F2ED]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#F5F2ED]/45">
          <span>© {year} {closing.name}. All rights reserved.</span>
          <span>Bengaluru, Karnataka, India</span>
        </footer>
      </div>
    </section>
  );
};

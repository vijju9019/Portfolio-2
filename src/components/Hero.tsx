import { useEffect, useRef, useState } from "react";
import { ArrowDown, FileText, Github, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { useTypewriter } from "../hooks/useTypewriter";

const LinkedInIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

interface PillarProps {
  pillar: { title: string; descriptions: string[] };
  staggerMs: number;
  isPaused: boolean;
  reducedMotion: boolean;
}

const EditorialPillar = ({ pillar, staggerMs, isPaused, reducedMotion }: PillarProps) => {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"visible" | "exiting" | "entering">("visible");

  useEffect(() => {
    if (reducedMotion) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        if (!isPaused) {
          setPhase("exiting");
          setTimeout(() => {
            setIndex((i) => (i + 1) % pillar.descriptions.length);
            setPhase("entering");
            requestAnimationFrame(() => {
              requestAnimationFrame(() => setPhase("visible"));
            });
          }, 280);
        }
      }, 5000);
    }, staggerMs);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [pillar.descriptions.length, isPaused, reducedMotion, staggerMs]);

  const textClass = (() => {
    if (reducedMotion) return "opacity-60 translate-y-0";
    switch (phase) {
      case "exiting":
        return "opacity-0 -translate-y-2 transition-all duration-300 ease-in";
      case "entering":
        return "opacity-0 translate-y-2";
      case "visible":
      default:
        return "opacity-60 translate-y-0 transition-all duration-300 ease-out";
    }
  })();

  return (
    <div className="group flex flex-col text-left">
      <div className="flex items-start gap-2 mb-1">
        <span className="text-[#8B0D1A] font-bold text-base leading-none mt-0.5">+</span>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#F5F2ED] group-hover:text-[#8B0D1A] transition-colors">
          {pillar.title}
        </span>
      </div>
      <div className="h-[38px] pl-4 relative overflow-hidden flex items-start">
        <p className={`text-[11px] text-[#F5F2ED] leading-snug transform will-change-transform ${textClass}`}>
          {pillar.descriptions[reducedMotion ? 0 : index]}
        </p>
      </div>
    </div>
  );
};

export const Hero = () => {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const { display, showCaret } = useTypewriter(
    portfolioData.personal.typewriterRoles,
    reducedMotion
  );

  const sectionRef = useRef<HTMLElement>(null);
  const isActive = useSlideActive(sectionRef);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-slide=""
      data-active={isActive}
      className="slide-section relative min-h-[100dvh] w-full flex flex-col justify-between pt-20 pb-10 px-6 sm:px-8 lg:px-12 overflow-hidden bg-[#0B0B0B]"
    >
      {/* Giant watermark name behind portrait */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden -translate-y-[36px]"
        aria-hidden="true"
      >
        <span
          className="hidden md:block font-display font-black tracking-tighter text-[26vw] leading-none uppercase"
          style={{
            letterSpacing: "-0.04em",
            transform: "translateY(10%) scaleY(1.42)",
            transformOrigin: "center center",
            background:
              "linear-gradient(to bottom, rgba(139, 13, 26, 0.85) 0%, rgba(139, 13, 26, 0.65) 45%, rgba(139, 13, 26, 0.12) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {portfolioData.personal.firstName}
        </span>
        <div
          className="md:hidden flex flex-col items-center justify-center font-display font-black tracking-tighter text-[36vw] leading-[0.8] uppercase translate-y-4"
          style={{
            transform: "scaleY(1.3)",
            background:
              "linear-gradient(to bottom, rgba(139, 13, 26, 0.85) 0%, rgba(139, 13, 26, 0.50) 50%, rgba(139, 13, 26, 0.12) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          <span>VIJ</span>
          <span>AY</span>
        </div>
      </div>

      {/* Left gradient scrim */}
      <div
        className="absolute inset-y-0 left-0 w-[55%] pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to right, rgba(11, 11, 11, 0.65) 0%, rgba(11, 11, 11, 0.88) 40%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Main 3-column hero content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end my-auto min-h-[calc(100vh-170px)]">
        {/* Left column */}
        <div className="lg:col-span-5 flex flex-col justify-center text-left order-2 lg:order-1 pt-4 lg:pt-0 pb-6 lg:pb-10 z-20">
          <div data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="mb-1">
            <span className="font-script text-3xl sm:text-4xl lg:text-5xl text-[#8B0D1A] tracking-wide inline-block">
              Hello, I'm
            </span>
          </div>

          <h1
            data-reveal=""
            style={{ "--i": 2 } as React.CSSProperties}
            className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase text-[#F5F2ED] leading-[0.92] mb-3"
          >
            {portfolioData.personal.firstName}
            <span className="block text-[#F5F2ED]/90">
              {portfolioData.personal.lastName}
            </span>
          </h1>

          <div className="h-8 flex items-center gap-2 mb-6" aria-label={`Role: ${display}`}>
            <span className="w-2 h-2 rounded-full bg-[#C8192D] flex-shrink-0 shadow-[0_0_8px_#C8192D]" />
            <span className="font-mono text-sm sm:text-base text-[#C8192D] tracking-wider uppercase font-bold whitespace-nowrap overflow-hidden">
              {display}
              <span
                className="inline-block w-[2px] h-[1.1em] align-middle ml-[2px] bg-[#C8192D]"
                style={{ opacity: showCaret ? 1 : 0 }}
              />
            </span>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-[#F5F2ED]/85 font-normal leading-relaxed max-w-md mb-6">
            {portfolioData.personal.pitch}
          </p>

          <div className="flex items-center gap-2 text-xs font-mono text-[#F5F2ED]/70 mb-8 uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-[#C8192D]" />
            <span>{portfolioData.personal.locationShort}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="px-7 py-3.5 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] text-xs font-mono tracking-widest uppercase font-semibold transition-all duration-300 shadow-[0_4px_25px_rgba(139,13,26,0.35)] hover:shadow-[0_6px_30px_rgba(139,13,26,0.55)] hover:-translate-y-0.5 cursor-pointer"
            >
              View My Work
            </a>
            <a
              href={portfolioData.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F2ED]/25 hover:border-[#F5F2ED] text-[#F5F2ED] text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-[#F5F2ED]/5"
            >
              <FileText className="w-3.5 h-3.5 text-[#C8192D]" />
              <span>Resume</span>
            </a>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href={portfolioData.urls.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-[#F5F2ED]/15 hover:border-[#8B0D1A] flex items-center justify-center text-[#F5F2ED]/70 hover:text-[#F5F2ED] hover:bg-[#8B0D1A]/10 transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.urls.github}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-[#F5F2ED]/15 hover:border-[#8B0D1A] flex items-center justify-center text-[#F5F2ED]/70 hover:text-[#F5F2ED] hover:bg-[#8B0D1A]/10 transition-all"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Center column: portrait with crimson radial backlight */}
        <div className="lg:col-span-4 relative flex items-end justify-center order-1 lg:order-2 select-none z-20 h-full">
          <div className="relative w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[480px] flex items-end justify-center">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[350px] rounded-full pointer-events-none -z-10"
              style={{
                background:
                  "radial-gradient(circle, rgba(168, 17, 31, 0.28) 0%, rgba(168, 17, 31, 0.1) 50%, transparent 70%)",
              }}
            />
            {!imgFailed ? (
              <div className="relative w-[300px] sm:w-[340px] lg:w-[380px] h-[400px] sm:h-[450px] lg:h-[510px] rounded-t-full overflow-hidden border border-[#8B0D1A]/40 shadow-[0_0_50px_rgba(139,13,26,0.35),0_25px_50px_rgba(0,0,0,0.95)] bg-[#0B0B0B]">
                <img
                  src={portfolioData.personal.photo.src}
                  alt={portfolioData.personal.photo.alt}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-[50%_20%]"
                  style={{
                    filter: "grayscale(1) contrast(1.18) brightness(0.98)",
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 35%, rgba(168,17,31,0.10) 0%, rgba(11,11,11,0.28) 60%, rgba(11,11,11,0.85) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/80 to-transparent pointer-events-none" />
              </div>
            ) : (
              /* Clean editorial monogram frame when no cutout portrait has been added yet */
              <div
                data-reveal=""
                style={{ "--i": 3 } as React.CSSProperties}
                className="relative w-[290px] sm:w-[330px] lg:w-[350px] h-[380px] sm:h-[430px] lg:h-[460px] rounded-t-full border border-[#8B0D1A]/40 bg-gradient-to-b from-[#171717]/90 via-[#111]/95 to-[#0B0B0B] flex flex-col items-center justify-center overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_45px_rgba(139,13,26,0.22)] mb-4"
              >
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 50% 35%, rgba(200,25,45,0.55) 0%, transparent 65%)",
                  }}
                />
                <div className="relative z-10 w-28 h-28 rounded-full border border-[#8B0D1A]/50 bg-[#0B0B0B]/80 flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(139,13,26,0.4)]">
                  <span className="font-display font-black text-5xl tracking-wider text-[#F5F2ED]">
                    VP
                  </span>
                </div>
                <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.25em] text-[#E03A4E] mb-1">
                  PORTRAIT SLOT
                </span>
                <span className="relative z-10 font-mono text-[10px] text-[#F5F2ED]/45 text-center px-6 leading-relaxed">
                  Add cutout photo at public/assets/vijay-cutout.png
                </span>
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0B0B] to-transparent pointer-events-none" />
              </div>
            )}
          </div>
        </div>

        {/* Right column: Philosophy + rotating editorial pillars */}
        <div
          className="lg:col-span-3 hidden lg:flex flex-col justify-center order-3 pl-4 pb-10 z-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            data-reveal=""
            style={{ "--i": 9 } as React.CSSProperties}
            className="p-4 rounded-xl border border-[#F5F2ED]/10 bg-[#121212]/70 backdrop-blur-sm mb-6"
          >
            <div className="flex items-center gap-2 text-[#8B0D1A] mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] font-mono tracking-widest uppercase">
                Philosophy
              </span>
            </div>
            <p className="text-xs text-[#F5F2ED]/90 font-medium leading-relaxed">
              {portfolioData.personal.philosophy}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {portfolioData.editorialPillars.map((pillar, i) => (
              <div key={pillar.title} data-reveal="" style={{ "--i": 10 + i } as React.CSSProperties}>
                <EditorialPillar
                  pillar={pillar}
                  staggerMs={i * 1500}
                  isPaused={paused}
                  reducedMotion={reducedMotion}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-5 flex items-center justify-between border-t border-[#F5F2ED]/10 text-xs font-mono text-[#F5F2ED]/50">
        <div className="flex items-center gap-6">
          <span>Cambridge Institute of Technology · B.E. CSE '28 (CGPA 7.1)</span>
          <span className="hidden sm:inline text-[#8B0D1A]">•</span>
          <span className="hidden sm:inline">Bengaluru, Karnataka, India</span>
        </div>
        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center gap-2 text-[#F5F2ED]/70 hover:text-[#8B0D1A] transition-colors cursor-pointer group"
        >
          <span className="uppercase tracking-widest text-[11px]">Explore Selected Works</span>
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform text-[#8B0D1A]" />
        </a>
      </div>
    </section>
  );
};

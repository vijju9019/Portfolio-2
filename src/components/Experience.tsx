import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { portfolioData, type ExperienceEntry } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { SectionHeader } from "./SectionHeader";

export const Experience = () => {
  const entries = portfolioData.experience;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isActive = useSlideActive(sectionRef);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selected, setSelected] = useState<ExperienceEntry | null>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <section
        id="experience"
        ref={sectionRef}
        data-slide=""
        data-active={isActive}
        className="slide-section relative z-20 w-full pt-20 pb-8 px-6 sm:px-8 lg:px-12 bg-transparent"
      >
        <div className="max-w-7xl mx-auto w-full">
          <SectionHeader
            label="04. BACKGROUND & FOCUS"
            title="EXPERIENCE"
            caption="Current role & prior internships"
          />

          <div ref={trackRef}>
            {/* Desktop horizontal alternating timeline */}
            <div className="hidden lg:block relative">
              <div
                aria-hidden="true"
                className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[2px] bg-[#F5F2ED]/10 overflow-hidden"
              >
                <div
                  className="w-full h-full bg-[#8B0D1A] origin-left"
                  style={{
                    transform: inView || reducedMotion ? "scaleX(1)" : "scaleX(0)",
                    animation:
                      inView && !reducedMotion
                        ? "expLineDraw 1.4s cubic-bezier(0.22, 1, 0.36, 1) both"
                        : "none",
                    boxShadow: "0 0 12px rgba(139, 13, 26, 0.6)",
                  }}
                />
              </div>

              <div className="grid grid-cols-4 gap-5 items-stretch">
                {entries.map((entry, idx) => {
                  const isAbove = idx % 2 === 1;
                  const isLast = idx === entries.length - 1;
                  const cardDelay = 0.5 + idx * 0.45;
                  const nodeDelay = Math.max(0, cardDelay - 0.25);
                  const connDelay = Math.max(0, cardDelay - 0.12);

                  const card = (
                    <button
                      type="button"
                      onClick={() => setSelected(entry)}
                      aria-label={`View details for ${entry.role}`}
                      className="w-full h-[230px] text-left rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-5 flex flex-col justify-between transition-all duration-300 hover:border-[#8B0D1A] hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] cursor-pointer"
                      style={{
                        opacity: inView || reducedMotion ? 1 : 0,
                        animation:
                          inView && !reducedMotion
                            ? `${isAbove ? "expCardFromAbove" : "expCardFromBelow"} 500ms ease ${cardDelay}s both`
                            : "none",
                      }}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border border-[#F5F2ED]/15 text-[#E03A4E]">
                            {entry.type}
                          </span>
                          {isLast && (
                            <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#8B0D1A] text-[#F5F2ED]">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-black text-xl xl:text-2xl uppercase tracking-tight text-[#F5F2ED] leading-tight">
                          {entry.role}
                        </h3>
                        <p className="font-mono text-xs text-[#F5F2ED]/70 mt-1 mb-3">
                          {entry.company}
                        </p>
                        <p className="font-sans text-xs text-[#F5F2ED]/85 leading-relaxed line-clamp-3">
                          {entry.bullets[0]}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {entry.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/85"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  );

                  return (
                    <div key={entry.id} className="grid grid-rows-[250px_28px_250px] items-center">
                      <div className="h-full flex flex-col justify-end items-center pb-0">
                        {isAbove ? (
                          <>
                            {card}
                            <div
                              aria-hidden="true"
                              className="w-[2px] h-5 bg-[#8B0D1A]/70 origin-bottom"
                              style={{
                                transform: inView || reducedMotion ? "scaleY(1)" : "scaleY(0)",
                                animation:
                                  inView && !reducedMotion
                                    ? `expConnGrow 300ms ease ${connDelay}s both`
                                    : "none",
                              }}
                            />
                          </>
                        ) : (
                          <span
                            className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] pb-3"
                            style={{
                              opacity: inView || reducedMotion ? 1 : 0,
                              animation:
                                inView && !reducedMotion
                                  ? `expFadeIn 400ms ease ${nodeDelay}s both`
                                  : "none",
                            }}
                          >
                            {entry.dates}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-center">
                        <div
                          aria-hidden="true"
                          className="relative z-10 w-3.5 h-3.5 rounded-full bg-[#8B0D1A] border-2 border-[#0B0B0B]"
                          style={{
                            boxShadow: "0 0 14px rgba(139, 13, 26, 0.85)",
                            transform: inView || reducedMotion ? "scale(1)" : "scale(0)",
                            animation:
                              inView && !reducedMotion
                                ? `expNodePop 400ms cubic-bezier(0.34, 1.56, 0.64, 1) ${nodeDelay}s both`
                                : "none",
                          }}
                        />
                      </div>

                      <div className="h-full flex flex-col justify-start items-center pt-0">
                        {isAbove ? (
                          <span
                            className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] pt-3"
                            style={{
                              opacity: inView || reducedMotion ? 1 : 0,
                              animation:
                                inView && !reducedMotion
                                  ? `expFadeIn 400ms ease ${nodeDelay}s both`
                                  : "none",
                            }}
                          >
                            {entry.dates}
                          </span>
                        ) : (
                          <>
                            <div
                              aria-hidden="true"
                              className="w-[2px] h-5 bg-[#8B0D1A]/70 origin-top"
                              style={{
                                transform: inView || reducedMotion ? "scaleY(1)" : "scaleY(0)",
                                animation:
                                  inView && !reducedMotion
                                    ? `expConnGrow 300ms ease ${connDelay}s both`
                                    : "none",
                              }}
                            />
                            {card}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile stacked cards */}
            <div className="lg:hidden space-y-4">
              {entries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSelected(entry)}
                  className="w-full text-left rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-5 hover:border-[#8B0D1A] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border border-[#F5F2ED]/15 text-[#E03A4E]">
                      {entry.type}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED]/60">
                      {entry.dates}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl uppercase text-[#F5F2ED]">
                    {entry.role}
                  </h3>
                  <p className="font-mono text-xs text-[#F5F2ED]/70 mt-1 mb-3">
                    {entry.company}
                  </p>
                  <p className="text-xs text-[#F5F2ED]/80 leading-relaxed mb-3">
                    {entry.bullets[0]}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {selected &&
        createPortal(
          <div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative w-full max-w-xl rounded-2xl border border-[#8B0D1A]/50 bg-[#121212] p-7 shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 p-2 rounded-full bg-[#1C1C1C] hover:bg-[#8B0D1A] text-[#F5F2ED] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="inline-block font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded border border-[#8B0D1A]/50 text-[#E03A4E] mb-3">
                {selected.type} · {selected.dates}
              </span>
              <h3 className="font-display font-black text-3xl uppercase text-[#F5F2ED] mb-1">
                {selected.role}
              </h3>
              <p className="font-mono text-xs text-[#F5F2ED]/65 mb-5">{selected.company}</p>
              <ul className="space-y-3 mb-6">
                {selected.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#F5F2ED]/85 leading-relaxed">
                    <span className="text-[#8B0D1A] font-bold">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80 bg-[#0B0B0B]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

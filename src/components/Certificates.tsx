import { useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { SectionHeader } from "./SectionHeader";

export const Certificates = () => {
  const certs = portfolioData.certificates;
  const totalPages = certs.length;
  const [page, setPage] = useState(0); // 0 = closed cover, 1..totalPages = open cert spread
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isActive = useSlideActive(sectionRef);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const isOpen = page > 0;
  const activeCert = isOpen ? certs[page - 1] : certs[0];
  const transitionStyle = reducedMotion
    ? "none"
    : "transform 900ms cubic-bezier(.645,.045,.355,1)";

  const openBook = () => setPage(1);
  const prevPage = () => setPage((p) => Math.max(0, p - 1));
  const nextPage = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <section
      id="certificates"
      ref={sectionRef}
      data-slide=""
      data-active={isActive}
      className="slide-section relative z-20 w-full py-10 px-6 sm:px-8 lg:px-12 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative">
        <SectionHeader
          label="05. CREDENTIALS"
          title="CERTIFICATES"
          caption="Click the book to open verified certifications"
          className="mb-6 pb-3"
        />

        {/* Atmospheric glow behind book */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] max-w-[100vw] h-[540px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 55%, rgba(168,17,31,0.28) 0%, rgba(139,13,26,0.12) 35%, transparent 70%)",
          }}
        />

        {/* Desktop 3D Book */}
        <div data-reveal="" style={{ "--i": 6 } as React.CSSProperties} className="hidden md:flex w-full justify-center">
          <div
            className="relative w-full max-w-[980px] h-[440px] lg:h-[470px] flex items-center justify-center"
            style={{
              perspective: "2000px",
              animation: !isOpen && !reducedMotion ? "certBookFloat 6s ease-in-out infinite" : "none",
            }}
          >
            {/* Floor shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-[82%] h-px bg-[#F5F2ED]/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 w-[74%] h-12 rounded-full blur-2xl"
              style={{ background: "rgba(0,0,0,0.7)" }}
            />

            <div
              className="relative w-full h-full"
              style={{
                transformStyle: "preserve-3d",
                transform: isOpen ? "translateX(0%)" : "translateX(-25%)",
                transition: transitionStyle,
              }}
            >
              {/* Stacked paper edges when open */}
              {isOpen && (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 -left-[6px] w-[6px] rounded-l-sm"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(to right, #E8E2D6 0px, #E8E2D6 2px, #CFC7B6 2px, #CFC7B6 4px)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 -right-[6px] w-[6px] rounded-r-sm"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(to right, #E8E2D6 0px, #E8E2D6 2px, #CFC7B6 2px, #CFC7B6 4px)",
                    }}
                  />
                </>
              )}

              {/* Left open page (inside left spread) */}
              <div
                className={`absolute top-0 left-0 w-1/2 h-full rounded-l-xl bg-[#F5F2ED] text-[#141414] border border-[#C9A96A]/40 p-8 lg:p-10 flex flex-col justify-between transition-opacity duration-500 ${
                  isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
                style={{
                  boxShadow: "inset -18px 0 30px rgba(0,0,0,0.14), 0 30px 70px rgba(0,0,0,0.65)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#141414]/15">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#8B0D1A] font-semibold">
                      {activeCert.accentLabel}
                    </span>
                    <ShieldCheck className="w-5 h-5 text-[#8B0D1A]" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#141414]/60 block mb-2">
                    Issued by {activeCert.issuer}
                  </span>
                  <h3 className="font-display font-black text-3xl lg:text-4xl uppercase tracking-tight text-[#0B0B0B] leading-[1.02] mb-4">
                    {activeCert.title}
                  </h3>
                  <p className="text-sm text-[#141414]/75 leading-relaxed">
                    {activeCert.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#141414]/10">
                  {activeCert.covers.map((c) => (
                    <span
                      key={c}
                      className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#8B0D1A]/10 border border-[#8B0D1A]/30 text-[#8B0D1A] font-semibold"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right open page (inside right spread) */}
              <div
                className="absolute top-0 right-0 w-1/2 h-full rounded-r-xl border border-[#C9A96A]/25 overflow-hidden"
                style={{
                  zIndex: 0,
                  background: isOpen
                    ? "linear-gradient(145deg, #F5F2ED 0%, #EAE4D8 100%)"
                    : "linear-gradient(145deg, #A8111F 0%, #8B0D1A 45%, #5E0912 100%)",
                  boxShadow: "0 40px 80px rgba(0,0,0,0.7), 0 30px 120px rgba(139,13,26,0.45)",
                }}
              >
                {isOpen && (
                  <div className="w-full h-full p-8 lg:p-10 flex flex-col justify-between text-[#141414]">
                    <div className="border-2 border-[#C9A96A]/70 rounded-lg p-6 h-full flex flex-col items-center justify-center text-center relative bg-[#FBF9F5]/80">
                      <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#8B0D1A]" />
                      <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#8B0D1A]" />
                      <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#8B0D1A]" />
                      <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#8B0D1A]" />

                      <Award className="w-12 h-12 text-[#8B0D1A] mb-3" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#8B0D1A] font-semibold mb-2">
                        VERIFIED CREDENTIAL
                      </span>
                      <div className="w-12 h-px bg-[#C9A96A] mb-3" />
                      <p className="font-script text-3xl text-[#141414] mb-2">
                        {portfolioData.personal.fullName}
                      </p>
                      <p className="font-display font-black text-xl uppercase text-[#8B0D1A] leading-tight max-w-xs mb-3">
                        {activeCert.title}
                      </p>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#141414]/60">
                        {activeCert.issuer}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-2">
                      <button
                        type="button"
                        onClick={prevPage}
                        className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#141414]/70 hover:text-[#8B0D1A] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        {page === 1 ? "Close" : "Prev"}
                      </button>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#141414]/50">
                        {page} / {totalPages}
                      </span>
                      <button
                        type="button"
                        onClick={nextPage}
                        disabled={page >= totalPages}
                        className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#141414]/70 hover:text-[#8B0D1A] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                      >
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Front Leather Cover (flips open!) */}
              <div
                className="absolute top-0 right-0 w-1/2 h-full"
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transform: isOpen ? "rotateY(-180deg)" : "rotateY(0deg)",
                  transition: transitionStyle,
                  zIndex: isOpen ? 1 : 5,
                  pointerEvents: isOpen ? "none" : "auto",
                }}
              >
                <button
                  type="button"
                  onClick={openBook}
                  aria-label="Open Certificates Book"
                  className="absolute inset-0 w-full h-full rounded-r-xl flex flex-col items-center justify-center p-10 text-center cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] overflow-hidden"
                  style={{
                    backfaceVisibility: "hidden",
                    background: "linear-gradient(145deg, #A8111F 0%, #8B0D1A 45%, #5E0912 100%)",
                    animation: !isOpen && !reducedMotion ? "certGoldPulse 3.5s ease-in-out infinite" : "none",
                  }}
                >
                  {/* Linen noise */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.12] grain-overlay"
                  />
                  {/* Spine ribs */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-5 rounded-l-sm flex flex-col justify-between py-12"
                    style={{
                      background: "linear-gradient(90deg, #7A0F1B 0%, #A8111F 45%, #8B0D1A 100%)",
                      borderLeft: "1px solid rgba(216,188,126,0.6)",
                      boxShadow:
                        "inset 2px 0 0 rgba(255,255,255,0.22), inset -6px 0 10px rgba(0,0,0,0.35), -4px 0 18px rgba(216,188,126,0.18)",
                    }}
                  >
                    <span className="w-full h-[2px] bg-[#D8BC7E]/90" />
                    <span className="w-full h-[2px] bg-[#D8BC7E]/90" />
                    <span className="w-full h-[2px] bg-[#D8BC7E]/90" />
                  </div>
                  {/* Gold embossed border + corner brackets */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[18px] left-[28px] border border-[#C9A96A]/55 rounded-sm"
                  >
                    <div className="absolute inset-[4px] border border-[#C9A96A]/30" />
                    <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#C9A96A]" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-[#C9A96A]" />
                    <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-[#C9A96A]" />
                    <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#C9A96A]" />
                  </div>

                  <span className="relative z-10 font-mono text-xs uppercase tracking-[0.25em] text-[#F5F2ED]/85 mb-4">
                    {portfolioData.personal.fullName}
                  </span>
                  <div className="relative z-10 w-14 h-[1px] bg-[#C9A96A]/70 mb-5" />
                  <h3
                    className="relative z-10 font-display font-black text-4xl lg:text-5xl uppercase tracking-tight text-[#D8BC7E]"
                    style={{ textShadow: "0 1px 0 rgba(0,0,0,0.5)" }}
                  >
                    CERTIFICATES
                  </h3>
                  <div className="relative z-10 w-14 h-[1px] bg-[#C9A96A]/70 mt-5 mb-6" />
                  <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5F2ED]/75 group-hover:text-[#F5F2ED] transition-colors">
                    {totalPages} Verified Credentials · Click to Open →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile certificate cards */}
        <div className="md:hidden grid grid-cols-1 gap-4">
          {certs.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl border border-[#C9A96A]/35 bg-gradient-to-br from-[#190C0E] via-[#121212] to-[#0B0B0B] p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#D8BC7E]">
                  {cert.accentLabel}
                </span>
                <Award className="w-4 h-4 text-[#D8BC7E]" />
              </div>
              <h3 className="font-display font-black text-2xl uppercase text-[#F5F2ED] leading-tight mb-1">
                {cert.title}
              </h3>
              <p className="font-mono text-xs text-[#E03A4E] mb-3">{cert.issuer}</p>
              <p className="text-xs text-[#F5F2ED]/75 leading-relaxed mb-4">
                {cert.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {cert.covers.map((c) => (
                  <span
                    key={c}
                    className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

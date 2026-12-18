import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, ShieldCheck, X } from "lucide-react";
import { portfolioData, type CertificateEntry } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { SectionHeader } from "./SectionHeader";

const InfosysCertificatePreview = ({ cert }: { cert: CertificateEntry }) => (
  <div className="w-full h-full bg-white text-[#141414] flex flex-col justify-between p-5 rounded-lg border-2 border-[#C9A96A]/65 shadow-[0_12px_28px_rgba(0,0,0,0.28)] relative overflow-hidden">
    <div className="text-center pt-1">
      <div className="font-sans font-bold text-2xl text-[#007CC3] leading-none">Infosys<sup className="text-[10px]">®</sup></div>
      <div className="font-sans text-[9px] text-[#007CC3]/80 tracking-wide">Navigate your next</div>
    </div>

    <div className="flex items-center justify-center gap-2 my-2">
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#007CC3]/45" />
      <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#007CC3] uppercase whitespace-nowrap">
        Course Completion Certificate
      </span>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#007CC3]/45" />
    </div>

    <div className="text-center my-auto px-2">
      <p className="font-sans text-[10px] text-[#334155] mb-1">The certificate is awarded to</p>
      <p className="font-sans font-extrabold text-xl text-[#007CC3] mb-1.5">Vijaykumar Purandare</p>
      <p className="font-sans text-[10px] text-[#334155] mb-1">for successfully completing the course</p>
      <p className="font-sans font-bold text-[14px] text-[#0B0B0B] leading-snug mb-1.5">{cert.title}</p>
      <p className="font-sans text-[10px] text-[#334155] mb-2">on {cert.date}</p>
      <div className="inline-flex items-center gap-1.5 text-sm font-bold mb-1">
        <span className="text-[#007CC3]">Infosys</span>
        <span className="text-[#94A3B8]">|</span>
        <span className="text-[#E06D3E]">Springboard</span>
      </div>
      <p className="font-sans italic text-[10px] text-[#E06D3E]">Congratulations! You make us proud!</p>
    </div>

    <div className="flex items-end justify-between gap-2 pt-2 border-t border-[#E2E8F0] text-[8.5px]">
      <div className="text-left">
        <span className="text-[#64748B] block">Issued on: {cert.date}</span>
        {cert.verifyUrl && (
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#007CC3] font-semibold hover:underline"
          >
            verify.onwingspan.com
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        )}
      </div>
      <div className="text-right">
        <p className="font-sans font-bold text-[#0F172A] leading-tight">{cert.signatoryName}</p>
        <p className="font-sans text-[7.5px] text-[#475569] leading-tight">SVP &amp; Head, ETA · Infosys Ltd</p>
      </div>
    </div>
  </div>
);

export const Certificates = () => {
  const certs = portfolioData.certificates;
  const totalPages = certs.length;
  const [page, setPage] = useState(0);
  const [zoomed, setZoomed] = useState<CertificateEntry | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isActive = useSlideActive(sectionRef);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!zoomed) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomed]);

  const isOpen = page > 0;
  const activeCert = isOpen ? certs[page - 1] : certs[0];
  const transitionStyle = reducedMotion
    ? "none"
    : "transform 900ms cubic-bezier(.645,.045,.355,1)";

  const openBook = () => setPage(1);
  const prevPage = () => setPage((p) => Math.max(0, p - 1));
  const nextPage = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <>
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
            caption="Click the book to view verified certificate"
            className="mb-6 pb-3"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] max-w-[100vw] h-[540px]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 55%, rgba(168,17,31,0.28) 0%, rgba(139,13,26,0.12) 35%, transparent 70%)",
            }}
          />

          {/* Desktop 3D Leather-Bound Book */}
          <div data-reveal="" style={{ "--i": 6 } as React.CSSProperties} className="hidden md:flex w-full justify-center">
            <div
              className="relative w-full max-w-[980px] h-[450px] lg:h-[480px] flex items-center justify-center"
              style={{
                perspective: "2000px",
                animation: !isOpen && !reducedMotion ? "certBookFloat 6s ease-in-out infinite" : "none",
              }}
            >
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

                {/* Left open page: real certificate details */}
                <div
                  className={`absolute top-0 left-0 w-1/2 h-full rounded-l-xl bg-[#F5F2ED] text-[#141414] border border-[#C9A96A]/40 p-8 lg:p-9 flex flex-col justify-between transition-opacity duration-500 ${
                    isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                  }`}
                  style={{
                    boxShadow: "inset -18px 0 30px rgba(0,0,0,0.14), 0 30px 70px rgba(0,0,0,0.65)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#141414]/15">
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
                    <p className="text-sm text-[#141414]/75 leading-relaxed mb-5">
                      {activeCert.description}
                    </p>
                    <div className="grid grid-cols-2 gap-3 mb-5 p-3.5 rounded-xl bg-[#EBE5D8] border border-[#C9A96A]/40 font-mono text-[11px]">
                      {activeCert.date && (
                        <div>
                          <span className="text-[#141414]/55 uppercase block text-[9px] tracking-widest">Date</span>
                          <span className="font-semibold text-[#0B0B0B]">{activeCert.date}</span>
                        </div>
                      )}
                      {activeCert.credentialId && (
                        <div>
                          <span className="text-[#141414]/55 uppercase block text-[9px] tracking-widest">Cert ID</span>
                          <span className="font-semibold text-[#8B0D1A]">{activeCert.credentialId}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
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

                  <div className="flex items-center justify-between pt-4 border-t border-[#141414]/10">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#141414]/55">
                      {activeCert.signatoryName ? `${activeCert.signatoryName} · ${activeCert.signatoryTitle || ""}` : activeCert.issuer}
                    </span>
                    {activeCert.image ? (
                      <button
                        type="button"
                        onClick={() => setZoomed(activeCert)}
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-[#8B0D1A] hover:underline cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Full View
                      </button>
                    ) : activeCert.verifyUrl ? (
                      <a
                        href={activeCert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-[#8B0D1A] hover:underline"
                      >
                        Verify
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Right open page: real uploaded certificate image */}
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
                    <div className="w-full h-full p-5 flex flex-col justify-between text-[#141414]">
                      {activeCert.image ? (
                        <button
                          type="button"
                          onClick={() => setZoomed(activeCert)}
                          className="relative flex-1 min-h-0 rounded-lg overflow-hidden border-2 border-[#C9A96A]/65 bg-white shadow-[0_12px_28px_rgba(0,0,0,0.28)] cursor-zoom-in group flex items-center justify-center p-2"
                          aria-label={`View full size certificate: ${activeCert.title}`}
                        >
                          <img
                            src={activeCert.image}
                            alt={activeCert.title}
                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0B0B0B]/80 text-[#F5F2ED] font-mono text-[10px] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-3 h-3" />
                            Zoom
                          </span>
                        </button>
                      ) : (
                        <div className="flex-1 min-h-0">
                          <InfosysCertificatePreview cert={activeCert} />
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-3 mt-1">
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

                {/* Front Leather Cover */}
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
                      {totalPages} Verified {totalPages === 1 ? "Certificate" : "Certificates"} · Click to Open →
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile certificate card */}
          <div className="md:hidden grid grid-cols-1 gap-5">
            {certs.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl border border-[#C9A96A]/35 bg-[#121212] p-4 overflow-hidden"
              >
                {cert.image ? (
                  <button
                    type="button"
                    onClick={() => setZoomed(cert)}
                    className="w-full rounded-xl overflow-hidden border border-[#F5F2ED]/10 bg-white mb-4 cursor-zoom-in"
                  >
                    <img src={cert.image} alt={cert.title} className="w-full h-auto object-contain" />
                  </button>
                ) : (
                  <div className="mb-4 h-[260px]">
                    <InfosysCertificatePreview cert={cert} />
                  </div>
                )}
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] block mb-1">
                  {cert.issuer}
                </span>
                <h3 className="font-display font-black text-2xl uppercase text-[#F5F2ED] leading-tight mb-2">
                  {cert.title}
                </h3>
                <p className="text-xs text-[#F5F2ED]/75 leading-relaxed mb-3">
                  {cert.description}
                </p>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] text-[#F5F2ED]/70">
                  {cert.date && <span>Date: <strong className="text-[#F5F2ED]">{cert.date}</strong></span>}
                  {cert.credentialId && <span>ID: <strong className="text-[#D8BC7E]">{cert.credentialId}</strong></span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-resolution lightbox modal */}
      {zoomed &&
        createPortal(
          <div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md animate-fadeIn"
            onClick={() => setZoomed(null)}
          >
            <div
              className="relative max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close certificate preview"
                className="absolute -top-3 -right-3 sm:top-2 sm:right-2 z-10 p-2 rounded-full bg-[#1C1C1C] hover:bg-[#8B0D1A] text-[#F5F2ED] border border-[#F5F2ED]/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={zoomed.image}
                alt={zoomed.title}
                className="w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-[#C9A96A]/40 bg-white"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

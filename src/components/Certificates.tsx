import { useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, ShieldCheck, Trophy } from "lucide-react";
import { portfolioData, type CertificateEntry } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { SectionHeader } from "./SectionHeader";

function getIssuerTheme(issuer: string) {
  const s = issuer.toLowerCase();
  if (s.includes("aws") || s.includes("amazon web")) {
    return { code: "AWS", accent: "#C47D18", bg: "#232F3E", ring: "#FF9900", label: "Amazon Web Services" };
  }
  if (s.includes("ibm")) {
    return { code: "IBM", accent: "#0F62FE", bg: "#0B2545", ring: "#4589FF", label: "IBM SkillsBuild" };
  }
  if (s.includes("cisco")) {
    return { code: "CISCO", accent: "#049FD9", bg: "#062B3A", ring: "#00BCEB", label: "Cisco Networking Academy" };
  }
  if (s.includes("infosys")) {
    return { code: "INFY", accent: "#007CC3", bg: "#0B2540", ring: "#3FA9F5", label: "Infosys Springboard" };
  }
  return { code: "HONOR", accent: "#8B0D1A", bg: "#3B0A10", ring: "#C9A96A", label: "Hackathons & DSA" };
}

const RealisticCertificateCard = ({ cert, compact = false }: { cert: CertificateEntry; compact?: boolean }) => {
  const theme = getIssuerTheme(cert.issuer);
  const isAchievement = cert.category === "ACHIEVEMENT";

  return (
    <div
      className={`relative rounded-lg border-2 border-[#C9A96A]/85 bg-gradient-to-br from-[#FFFDF8] via-[#FAF6EE] to-[#F1EADB] text-[#141414] overflow-hidden flex flex-col justify-between shadow-[inset_0_0_24px_rgba(201,169,106,0.22)] ${
        compact ? "p-5" : "p-6 h-full"
      }`}
    >
      {/* Inner double ornamental border */}
      <div className="pointer-events-none absolute inset-[6px] border border-[#C9A96A]/65 rounded-[5px]" />
      <div className="pointer-events-none absolute inset-[9px] border border-dashed border-[#C9A96A]/45 rounded-[3px]" />

      {/* Gold corner ornaments */}
      <span className="pointer-events-none absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#8B0D1A]" />
      <span className="pointer-events-none absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-[#8B0D1A]" />
      <span className="pointer-events-none absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-[#8B0D1A]" />
      <span className="pointer-events-none absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#8B0D1A]" />

      {/* Subtle watermark behind certificate text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.045] select-none"
      >
        <span className="font-display font-black text-7xl tracking-[0.2em] uppercase -rotate-12 text-[#8B0D1A]">
          {isAchievement ? "HONOR" : "CERTIFIED"}
        </span>
      </div>

      {/* Top Header Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-2 border-b border-[#C9A96A]/45">
        <div
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-mono font-bold tracking-widest text-white shadow-sm"
          style={{ backgroundColor: theme.bg, borderBottom: `2px solid ${theme.ring}` }}
        >
          {isAchievement ? <Trophy className="w-3 h-3 text-[#D8BC7E]" /> : <ShieldCheck className="w-3 h-3 text-[#D8BC7E]" />}
          <span>{theme.code}</span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8B0D1A] font-semibold">
          {isAchievement ? "Certificate of Achievement" : "Certificate of Completion"}
        </span>
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto py-3 px-2">
        <p className="font-serif italic text-[11px] text-[#3A3228]/80 mb-1">
          This is to proudly certify that
        </p>
        <p className={`font-script text-[#0B0B0B] leading-none mb-1.5 ${compact ? "text-3xl" : "text-4xl"}`}>
          {portfolioData.personal.fullName}
        </p>
        <div className="w-36 h-[1px] bg-gradient-to-r from-transparent via-[#C9A96A] to-transparent mb-2.5" />

        <p className="font-serif italic text-[10.5px] text-[#3A3228]/75 mb-1.5">
          {isAchievement
            ? "has earned distinguished recognition in"
            : "has successfully completed the credential"}
        </p>

        <h4
          className={`font-display font-black uppercase tracking-tight text-[#8B0D1A] leading-[1.03] max-w-[300px] mb-2 ${
            compact ? "text-xl" : "text-2xl"
          }`}
        >
          {cert.title}
        </h4>

        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2A241D]/75 font-semibold">
          {cert.issuer}
        </p>
      </div>

      {/* Bottom Signature + Embossed Gold Seal */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-2 border-t border-[#C9A96A]/45">
        <div className="text-left">
          <p className="font-script text-base text-[#1E1A16] leading-none mb-0.5">
            {theme.code} Academy
          </p>
          <div className="w-24 h-[1px] bg-[#1E1A16]/45 mb-0.5" />
          <span className="font-mono text-[8px] uppercase tracking-widest text-[#3A3228]/70 block">
            Issuing Organization
          </span>
        </div>

        {/* Embossed gold rosette seal */}
        <div className="relative flex items-center justify-center shrink-0">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center border-2 border-[#FFF8E6] shadow-[0_3px_10px_rgba(139,13,26,0.35)]"
            style={{
              background: "radial-gradient(circle at 35% 30%, #F2D89B 0%, #C9A96A 55%, #8D6A2F 100%)",
            }}
          >
            <div className="w-8 h-8 rounded-full border border-dashed border-[#5A3F13]/70 flex items-center justify-center">
              <Award className="w-4 h-4 text-[#4A0810]" />
            </div>
          </div>
        </div>

        <div className="text-right">
          <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#8B0D1A] leading-none mb-1">
            {cert.category}
          </p>
          <div className="w-24 h-[1px] bg-[#1E1A16]/45 mb-0.5 ml-auto" />
          <span className="font-mono text-[8px] uppercase tracking-widest text-[#3A3228]/70 block">
            Verified Record
          </span>
        </div>
      </div>
    </div>
  );
};

export const Certificates = () => {
  const certs = portfolioData.certificates;
  const totalPages = certs.length;
  const [page, setPage] = useState(0);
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

              {/* Left open page */}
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

                {/* Quick page jump dots */}
                <div className="flex items-center justify-between pt-4 border-t border-[#141414]/10">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#141414]/50">
                    Quick Jump
                  </span>
                  <div className="flex items-center gap-1.5">
                    {certs.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setPage(idx + 1)}
                        aria-label={`View ${c.title}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          page === idx + 1 ? "w-6 bg-[#8B0D1A]" : "w-2 bg-[#141414]/20 hover:bg-[#8B0D1A]/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right open page: realistic framed certificate */}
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
                  <div className="w-full h-full p-5 lg:p-6 flex flex-col justify-between text-[#141414]">
                    <div className="flex-1 min-h-0">
                      <RealisticCertificateCard cert={activeCert} />
                    </div>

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
                    {totalPages} Verified Credentials · Click to Open →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile realistic certificate cards */}
        <div className="md:hidden grid grid-cols-1 gap-4">
          {certs.map((cert) => (
            <RealisticCertificateCard key={cert.id} cert={cert} compact />
          ))}
        </div>
      </div>
    </section>
  );
};

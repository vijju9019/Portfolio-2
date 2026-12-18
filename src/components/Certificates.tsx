import { useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, Cloud, Code2, Cpu, ShieldCheck, Trophy } from "lucide-react";
import { portfolioData, type CertificateEntry } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { SectionHeader } from "./SectionHeader";

const CameraPhotoFrame = ({
  tilt,
  children,
}: {
  tilt: string;
  children: React.ReactNode;
}) => (
  <div
    className="relative w-full h-full rounded-md p-2.5 flex items-center justify-center overflow-hidden"
    style={{
      background: "radial-gradient(circle at 22% 18%, #2a2421 0%, #171412 58%, #0f0d0c 100%)",
      boxShadow: "inset 0 2px 14px rgba(0,0,0,0.65)",
    }}
  >
    {/* Subtle desk grain light */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-20"
      style={{
        background:
          "linear-gradient(125deg, rgba(255,244,225,0.22) 0%, transparent 42%, rgba(0,0,0,0.4) 100%)",
      }}
    />
    {/* Tilted physical document with realistic shadow + soft phone-camera glare */}
    <div
      className="relative w-full h-full transition-transform duration-500 hover:rotate-0 hover:scale-[1.015]"
      style={{
        transform: `rotate(${tilt})`,
        boxShadow: "0 14px 28px rgba(0,0,0,0.65), 0 3px 8px rgba(0,0,0,0.45)",
      }}
    >
      {children}
      {/* Soft angled window-light sheen across the paper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(112deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 32%, transparent 55%, rgba(0,0,0,0.09) 100%)",
        }}
      />
    </div>
  </div>
);

const AwsCloudCert = ({ cert }: { cert: CertificateEntry }) => (
  <div className="w-full h-full bg-[#F8FAFC] text-[#111827] flex flex-col justify-between overflow-hidden relative">
    {/* Dark Navy Top Banner */}
    <div className="bg-[#232F3E] text-white px-5 py-3.5 flex items-center justify-between border-b-4 border-[#FF9900]">
      <div className="flex items-center gap-2">
        <Cloud className="w-5 h-5 text-[#FF9900]" />
        <span className="font-sans font-bold text-sm tracking-tight">aws</span>
        <span className="text-[10px] font-mono text-white/70 ml-1">training &amp; certification</span>
      </div>
      <span className="text-[9px] font-mono uppercase tracking-widest bg-[#FF9900]/20 text-[#FFB84D] px-2 py-0.5 rounded">
        Foundational
      </span>
    </div>
    {/* Body */}
    <div className="px-5 py-4 flex-1 flex flex-col justify-center">
      <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#64748B] font-semibold mb-1">
        AWS Certification
      </p>
      <p className="font-sans font-extrabold text-2xl sm:text-[26px] text-[#0F172A] leading-tight mb-2">
        {portfolioData.personal.fullName}
      </p>
      <p className="font-sans text-[11px] text-[#475569] mb-1">
        Has successfully met the requirements for
      </p>
      <p className="font-sans font-bold text-lg text-[#C47D18] leading-snug">
        {cert.title}
      </p>
    </div>
    {/* Bottom Ribbon */}
    <div className="px-5 py-2.5 bg-[#EEF2F6] border-t border-[#CBD5E1] flex items-center justify-between">
      <span className="font-mono text-[9px] uppercase tracking-wider text-[#334155]">
        Amazon Web Services
      </span>
      <span className="w-7 h-7 rounded-full bg-[#232F3E] border-2 border-[#FF9900] flex items-center justify-center">
        <Award className="w-3.5 h-3.5 text-[#FF9900]" />
      </span>
    </div>
  </div>
);

const AwsMlCert = ({ cert }: { cert: CertificateEntry }) => (
  <div className="w-full h-full bg-[#FFFFFF] text-[#111] flex overflow-hidden relative border border-[#E2E8F0]">
    {/* Vertical Left Indigo Accent */}
    <div className="w-4 h-full bg-gradient-to-b from-[#232F3E] via-[#4338CA] to-[#FF9900] shrink-0" />
    <div className="flex-1 p-5 flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#4338CA] font-bold block">
            AWS Skill Builder
          </span>
          <span className="font-sans text-[10px] text-[#64748B]">Digital Credential</span>
        </div>
        <Cpu className="w-6 h-6 text-[#4338CA]" />
      </div>

      <div className="my-auto py-2">
        <p className="font-serif text-[11px] italic text-[#475569] mb-1">Presented to</p>
        <p className="font-sans font-black text-2xl text-[#1E1B4B] tracking-tight mb-2">
          {portfolioData.personal.fullName}
        </p>
        <div className="w-12 h-[3px] bg-[#FF9900] mb-2" />
        <p className="font-sans font-bold text-[15px] text-[#312E81] leading-snug">
          {cert.title}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
        <span className="font-sans text-[10px] font-semibold text-[#1E293B]">Amazon Web Services</span>
        <span className="font-mono text-[8.5px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4338CA] font-bold">
          Verified
        </span>
      </div>
    </div>
  </div>
);

const InfosysCert = ({ cert }: { cert: CertificateEntry }) => (
  <div className="w-full h-full bg-[#FBFCFE] text-[#0F172A] flex flex-col justify-between p-5 relative overflow-hidden border border-[#BFDBFE]">
    {/* Corner geometric wave */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#007CC3]/15"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-12 -left-10 w-36 h-36 rounded-full bg-[#007CC3]/12"
    />

    <div className="relative z-10 flex items-center justify-between">
      <div>
        <span className="font-sans font-black text-base text-[#007CC3] tracking-tight">Infosys</span>
        <span className="font-sans text-xs text-[#475569] ml-1.5 font-medium">Springboard</span>
      </div>
      <span className="font-mono text-[9px] uppercase tracking-widest text-[#007CC3] border border-[#007CC3]/40 px-2 py-0.5 rounded">
        Course Completion
      </span>
    </div>

    <div className="relative z-10 text-center my-auto px-2">
      <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#64748B] mb-2">
        Certificate of Completion
      </p>
      <p className="font-serif italic text-3xl text-[#0C4A6E] leading-none mb-2">
        {portfolioData.personal.fullName}
      </p>
      <p className="font-sans text-[11px] text-[#334155] mb-1.5">
        has successfully completed the course
      </p>
      <p className="font-sans font-bold text-lg text-[#007CC3] leading-snug">
        {cert.title}
      </p>
    </div>

    <div className="relative z-10 flex items-end justify-between pt-2 border-t border-[#CBD5E1]">
      <span className="font-sans text-[10px] text-[#475569] font-medium">Infosys Springboard</span>
      <div className="w-8 h-8 rounded-full bg-[#007CC3] text-white flex items-center justify-center shadow">
        <ShieldCheck className="w-4 h-4" />
      </div>
    </div>
  </div>
);

const IbmCert = ({ cert }: { cert: CertificateEntry }) => (
  <div className="w-full h-full bg-white text-[#161616] flex flex-col justify-between p-5 relative overflow-hidden">
    {/* Iconic minimal IBM 8-bar top rule */}
    <div className="flex flex-col gap-[2px] mb-2">
      <div className="h-[2px] w-full bg-[#0F62FE]" />
      <div className="h-[1px] w-3/4 bg-[#0F62FE]/60" />
    </div>

    <div className="flex items-start justify-between">
      <span className="font-mono font-black text-2xl tracking-[0.14em] text-[#0F62FE] leading-none">
        IBM
      </span>
      <Code2 className="w-5 h-5 text-[#161616]/70" />
    </div>

    <div className="my-auto py-2">
      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#525252] mb-1.5">
        SkillsBuild Credential
      </p>
      <p className="font-sans font-bold text-[19px] text-[#161616] leading-tight mb-2">
        {cert.title}
      </p>
      <p className="font-sans text-[11px] text-[#525252] mb-0.5">Awarded to</p>
      <p className="font-sans font-semibold text-base text-[#0F62FE]">
        {portfolioData.personal.fullName}
      </p>
    </div>

    <div className="flex items-center justify-between pt-2 border-t border-[#E0E0E0]">
      <span className="font-mono text-[9px] uppercase tracking-widest text-[#525252]">
        Issued by IBM
      </span>
      <span className="inline-block w-14 h-[6px] bg-gradient-to-r from-[#0F62FE] to-[#002D9C]" />
    </div>
  </div>
);

const CiscoCert = ({ cert }: { cert: CertificateEntry }) => (
  <div className="w-full h-full bg-[#F4FAFC] text-[#0B2B36] flex flex-col justify-between p-4 relative overflow-hidden border-[3px] border-[#049FD9]">
    <div className="pointer-events-none absolute inset-[5px] border border-[#049FD9]/40" />

    <div className="relative z-10 text-center pt-1">
      <span className="font-mono font-black text-sm tracking-[0.26em] text-[#049FD9] block">
        CISCO
      </span>
      <span className="font-sans text-[9.5px] uppercase tracking-[0.2em] text-[#0B2B36]/65 font-semibold">
        Networking Academy
      </span>
    </div>

    <div className="relative z-10 text-center my-auto px-2">
      <p className="font-serif italic text-[11px] text-[#0B2B36]/70 mb-1">
        Certificate of Course Completion
      </p>
      <p className="font-sans font-extrabold text-2xl text-[#062B3A] leading-tight mb-2">
        {portfolioData.personal.fullName}
      </p>
      <div className="w-24 h-[2px] bg-[#049FD9] mx-auto mb-2" />
      <p className="font-sans font-bold text-[15px] text-[#0369A1] leading-snug">
        {cert.title}
      </p>
    </div>

    <div className="relative z-10 flex items-center justify-between px-1 pb-1">
      <span className="font-mono text-[8.5px] uppercase tracking-widest text-[#0B2B36]/65">
        Verified Record
      </span>
      <span className="px-2.5 py-0.5 rounded-full bg-[#049FD9] text-white font-mono text-[8.5px] uppercase tracking-widest font-bold">
        Completed
      </span>
    </div>
  </div>
);

const HonorPlaque = ({ cert }: { cert: CertificateEntry }) => (
  <div className="w-full h-full bg-gradient-to-br from-[#2B090E] via-[#1B070A] to-[#0E0405] text-[#F5F2ED] flex flex-col justify-between p-5 relative overflow-hidden border-2 border-[#C9A96A]">
    <div className="pointer-events-none absolute inset-[6px] border border-[#C9A96A]/45" />
    <div className="relative z-10 flex items-center justify-between">
      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#D8BC7E] font-bold">
        Recognition &amp; Honors
      </span>
      <Trophy className="w-5 h-5 text-[#D8BC7E]" />
    </div>

    <div className="relative z-10 text-center my-auto px-1">
      <p className="font-script text-3xl text-[#F5F2ED] leading-none mb-1.5">
        {portfolioData.personal.fullName}
      </p>
      <div className="w-28 h-[1px] bg-[#C9A96A]/70 mx-auto mb-2.5" />
      <p className="font-display font-black text-2xl uppercase tracking-tight text-[#D8BC7E] leading-none mb-2.5">
        {cert.title}
      </p>
      <p className="font-mono text-[9.5px] text-[#F5F2ED]/80 leading-relaxed">
        Top Team · Amazon Hackathon 6.0 2025<br />
        Top 10 Finalist · ProtoVision Ignite 2024<br />
        Snapdragon AI Lab · 100+ DSA Solved
      </p>
    </div>

    <div className="relative z-10 flex items-center justify-center pt-1">
      <span className="font-mono text-[8.5px] uppercase tracking-[0.25em] text-[#C9A96A]/85">
        Verified Milestones
      </span>
    </div>
  </div>
);

const UniqueCertificateView = ({ cert }: { cert: CertificateEntry }) => {
  switch (cert.id) {
    case "aws-cp":
      return (
        <CameraPhotoFrame tilt="-1.2deg">
          <AwsCloudCert cert={cert} />
        </CameraPhotoFrame>
      );
    case "aws-ml-ai":
      return (
        <CameraPhotoFrame tilt="1.0deg">
          <AwsMlCert cert={cert} />
        </CameraPhotoFrame>
      );
    case "infosys-ml":
      return (
        <CameraPhotoFrame tilt="-0.8deg">
          <InfosysCert cert={cert} />
        </CameraPhotoFrame>
      );
    case "ibm-fullstack":
      return (
        <CameraPhotoFrame tilt="1.3deg">
          <IbmCert cert={cert} />
        </CameraPhotoFrame>
      );
    case "cisco-datascience":
      return (
        <CameraPhotoFrame tilt="-1.1deg">
          <CiscoCert cert={cert} />
        </CameraPhotoFrame>
      );
    default:
      return (
        <CameraPhotoFrame tilt="0.7deg">
          <HonorPlaque cert={cert} />
        </CameraPhotoFrame>
      );
  }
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
          caption="Click the book to open distinct issuer credentials"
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

        {/* Desktop 3D Book */}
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

              {/* Right open page: unique camera-framed certificate per issuer */}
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
                    <div className="flex-1 min-h-0">
                      <UniqueCertificateView cert={activeCert} />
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

        {/* Mobile unique certificate photo cards */}
        <div className="md:hidden grid grid-cols-1 gap-5">
          {certs.map((cert) => (
            <div key={cert.id} className="h-[290px]">
              <UniqueCertificateView cert={cert} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

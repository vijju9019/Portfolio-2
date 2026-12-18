import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { portfolioData, type JourneyEntry } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { SectionHeader } from "./SectionHeader";

const JourneyModal = ({
  entries,
  activeIndex,
  onChangeIndex,
  onClose,
}: {
  entries: JourneyEntry[];
  activeIndex: number;
  onChangeIndex: (i: number) => void;
  onClose: () => void;
}) => {
  const entry = entries[activeIndex];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < entries.length - 1;

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-start justify-center px-4 pt-8 pb-8 overflow-y-auto animate-fadeIn"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        ref={dialogRef}
        className="relative w-full bg-[#101010] border border-[#F5F2ED]/10 rounded-2xl p-8 flex flex-col gap-6 my-auto"
        style={{ maxWidth: "min(640px, calc(100vw - 32px))" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/60 hover:border-[#8B0D1A] hover:text-[#F5F2ED] transition-colors cursor-pointer"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED] bg-[#8B0D1A] px-3 py-1 rounded-full">
            {entry.year}
          </span>
        </div>

        <h2
          id={titleId}
          className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#F5F2ED] leading-tight"
        >
          {entry.title}
        </h2>

        {entry.institution && (
          <p className="font-mono text-sm text-[#F5F2ED]/70 -mt-4">{entry.institution}</p>
        )}

        {entry.tag && (
          <span className="inline-block w-fit font-mono text-[11px] uppercase tracking-widest border border-[#8B0D1A] text-[#E03A4E] px-3 py-1 rounded-full -mt-2">
            {entry.tag}
          </span>
        )}

        <p className="text-sm sm:text-[15px] text-[#F5F2ED]/85 leading-relaxed">
          {entry.summary}
        </p>

        <div className="flex flex-col gap-3 border-t border-[#F5F2ED]/10 pt-5">
          {entry.facts.map((fact, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <span className="font-mono text-[11px] text-[#8B0D1A] font-semibold pt-px flex-shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-sm text-[#F5F2ED]/80 leading-relaxed">{fact}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#F5F2ED]/10">
          <button
            onClick={() => hasPrev && onChangeIndex(activeIndex - 1)}
            disabled={!hasPrev}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F5F2ED]/60 hover:text-[#F5F2ED] disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            ← Prev
          </button>
          <span className="font-mono text-[11px] text-[#F5F2ED]/40 uppercase tracking-widest">
            {activeIndex + 1} / {entries.length}
          </span>
          <button
            onClick={() => hasNext && onChangeIndex(activeIndex + 1)}
            disabled={!hasNext}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F5F2ED]/60 hover:text-[#F5F2ED] disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Next →
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

function buildSplinePath(width: number, height: number, count: number) {
  const stepX = (width - 144) / Math.max(1, count - 1);
  const midY = height / 2;
  const amp = height * 0.22;
  const points = Array.from({ length: count }, (_, i) => ({
    x: 72 + i * stepX,
    y: midY + (i % 2 === 0 ? -amp : amp),
  }));

  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    pathD += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }

  return { pathD, points };
}

export const Journey = () => {
  const entries = portfolioData.journey;
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeNode, setActiveNode] = useState(0);
  const [paused, setPaused] = useState(false);
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isActive = useSlideActive(sectionRef);

  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [dims, setDims] = useState({ width: 960, height: 180 });
  const [pathLen, setPathLen] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const measure = useCallback(() => {
    if (!trackRef.current) return;
    const { width } = trackRef.current.getBoundingClientRect();
    if (width > 0) setDims({ width, height: 180 });
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (pathRef.current) setPathLen(pathRef.current.getTotalLength());
  }, [dims]);

  useEffect(() => {
    if (!inView || drawn) return;
    if (reducedMotion) {
      setDrawn(true);
      return;
    }
    const start = performance.now();
    const dur = 1600;
    const animate = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (pathRef.current && pathLen > 0) {
        pathRef.current.style.strokeDashoffset = String(pathLen * (1 - eased));
      }
      if (p < 1) requestAnimationFrame(animate);
      else setDrawn(true);
    };
    if (pathLen > 0) requestAnimationFrame(animate);
  }, [inView, pathLen, drawn, reducedMotion]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const t = setInterval(() => setActiveNode((n) => (n + 1) % entries.length), 4000);
    return () => clearInterval(t);
  }, [paused, reducedMotion, entries.length]);

  const { pathD, points } = buildSplinePath(dims.width, dims.height, entries.length);
  const activeEntry = entries[activeNode];

  return (
    <>
      <section
        id="journey"
        ref={sectionRef}
        data-slide=""
        data-active={isActive}
        className="slide-section relative z-20 w-full py-10 px-6 sm:px-8 lg:px-12 bg-transparent"
      >
        <div className="max-w-7xl mx-auto w-full">
          <SectionHeader
            label="03. EDUCATION & JOURNEY"
            title="JOURNEY"
            caption="Cambridge Institute of Technology · 2025 – 2028"
          />

          <div
            data-reveal=""
            style={{ "--i": 4 } as React.CSSProperties}
            className="hidden md:block relative rounded-2xl border border-[#F5F2ED]/10 bg-[#111]/80 p-6 lg:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)] mb-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div ref={trackRef} className="relative w-full h-[180px]">
              <svg width={dims.width} height={dims.height} className="overflow-visible">
                <path d={pathD} fill="none" stroke="rgba(245,242,237,0.1)" strokeWidth="2" />
                <path
                  ref={pathRef}
                  d={pathD}
                  fill="none"
                  stroke="#8B0D1A"
                  strokeWidth="2.5"
                  strokeDasharray={pathLen || undefined}
                  strokeDashoffset={drawn ? 0 : pathLen || undefined}
                  style={{ filter: "drop-shadow(0 0 8px rgba(139,13,26,0.75))" }}
                />
              </svg>

              {points.map((pt, i) => {
                const entry = entries[i];
                const isCurrent = i === activeNode;
                return (
                  <button
                    key={entry.year + i}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveNode(i);
                      setModalIdx(i);
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer focus:outline-none"
                    style={{ left: pt.x, top: pt.y }}
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-widest mb-2 transition-colors ${
                        isCurrent ? "text-[#E03A4E] font-bold" : "text-[#F5F2ED]/60"
                      }`}
                    >
                      {entry.year}
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full border-2 border-[#0B0B0B] transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#E03A4E] scale-125 shadow-[0_0_18px_rgba(224,58,78,0.9)]"
                          : "bg-[#8B0D1A] group-hover:scale-125"
                      }`}
                    />
                    <span className="mt-2 font-mono text-[10px] text-[#F5F2ED]/75 whitespace-nowrap max-w-[140px] truncate">
                      {entry.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-5 border-t border-[#F5F2ED]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED] bg-[#8B0D1A] px-2.5 py-0.5 rounded-full">
                    {activeEntry.year}
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase text-[#F5F2ED]">
                    {activeEntry.title}
                  </h3>
                </div>
                <p className="text-sm text-[#F5F2ED]/75 max-w-2xl">{activeEntry.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalIdx(activeNode)}
                className="shrink-0 px-5 py-2.5 rounded-full border border-[#8B0D1A]/60 hover:bg-[#8B0D1A]/20 text-xs font-mono uppercase tracking-widest text-[#F5F2ED] transition-colors cursor-pointer"
              >
                Inspect Milestone →
              </button>
            </div>
          </div>

          <div className="md:hidden space-y-3">
            {entries.map((entry, idx) => (
              <button
                key={entry.year + idx}
                type="button"
                onClick={() => setModalIdx(idx)}
                className="w-full text-left rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-5 hover:border-[#8B0D1A] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED] bg-[#8B0D1A] px-2.5 py-0.5 rounded-full">
                    {entry.year}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E]">
                    DETAILS →
                  </span>
                </div>
                <h3 className="font-display font-black text-2xl uppercase text-[#F5F2ED] mb-1">
                  {entry.title}
                </h3>
                <p className="text-xs text-[#F5F2ED]/70 leading-relaxed">{entry.summary}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {modalIdx !== null && (
        <JourneyModal
          entries={entries}
          activeIndex={modalIdx}
          onChangeIndex={(i) => {
            setModalIdx(i);
            setActiveNode(i);
          }}
          onClose={() => setModalIdx(null)}
        />
      )}
    </>
  );
};

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  GitCompare,
  Globe,
  Layers,
  Layout,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { SectionHeader } from "./SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  Python: Terminal,
  "Problem Solving": Code2,
  Algorithms: Cpu,
  "Full-Stack Web": Layers,
  "Interactive UI": Layout,
  "Web Engineering": Globe,
  "Data Science": Database,
  "Machine Learning": Brain,
  "Artificial Intelligence": Sparkles,
  "Big-O Complexity": BarChart3,
  Benchmarking: Activity,
  "Algorithm Comparison": GitCompare,
};

const flatSkills = portfolioData.skillGroups.flatMap((g) =>
  g.skills.map((s) => ({ ...s, category: g.category }))
);

const AnimatedCounter = ({
  target,
  suffix,
  isDecimal,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  isDecimal: boolean;
  reducedMotion: boolean;
}) => {
  const [value, setValue] = useState(reducedMotion ? target : 0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const dur = 1100;
        const frame = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(isDecimal ? Number((target * eased).toFixed(2)) : Math.round(target * eased));
          if (p < 1) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, isDecimal, reducedMotion]);

  return (
    <span
      ref={ref}
      className="font-display font-black text-4xl sm:text-5xl text-[#F5F2ED] leading-none mb-2 block"
    >
      {value}
      {suffix}
    </span>
  );
};

const SkillsArc = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [radius, setRadius] = useState(260);
  const touchStartX = useRef<number | null>(null);
  const total = flatSkills.length;

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 480) setRadius(135);
      else if (w < 768) setRadius(180);
      else setRadius(270);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const t = setInterval(() => {
      setActiveIdx((i) => (i + 1) % total);
    }, 5000);
    return () => clearInterval(t);
  }, [paused, reducedMotion, total]);

  const isCompact = radius < 200;
  const orbSize = isCompact ? 50 : 68;
  const width = radius * 2 + (isCompact ? 60 : 160);
  const arcCenterY = radius + (isCompact ? 34 : 44);
  const innerRadius = isCompact ? radius * 0.62 : radius * 0.68;
  const centerCardTop = arcCenterY - innerRadius + (isCompact ? 14 : 24);
  const height = arcCenterY + (isCompact ? 80 : 66);

  const activeSkill = flatSkills[activeIdx] || flatSkills[0];
  const ActiveIcon = iconMap[activeSkill.name] || Code2;

  const selectCategory = (cat: string) => {
    const idx = flatSkills.findIndex((s) => s.category === cat);
    if (idx !== -1) setActiveIdx(idx);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setActiveIdx((i) => (i + 1) % total);
        if (e.key === "ArrowLeft") setActiveIdx((i) => (i - 1 + total) % total);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 35) {
          setActiveIdx((i) => (delta < 0 ? (i + 1) % total : (i - 1 + total) % total));
        }
        touchStartX.current = null;
      }}
      tabIndex={0}
      aria-label="Interactive Skills Arc"
      className="outline-none focus:ring-1 focus:ring-[#8B0D1A]/50 rounded-3xl"
      style={{ position: "relative", margin: "0 auto", maxWidth: width, userSelect: "none" }}
    >
      <style>{`
        @keyframes arcBob {
          0%, 100% { transform: translateY(-4px); }
          50% { transform: translateY(4px); }
        }
        @keyframes centerFade {
          0% { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .arc-orb {
          position: absolute;
          border-radius: 50%;
          cursor: pointer;
          border: 1px solid rgba(224, 58, 78, 0.45);
          padding: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background:
            repeating-conic-gradient(from 20deg, rgba(245, 242, 237, 0.04) 0 30deg, rgba(11, 11, 11, 0.08) 30deg 60deg),
            radial-gradient(circle at 30% 25%, #3a1216 0%, #1a0a0c 55%, #0B0B0B 100%);
          box-shadow: 0 0 18px rgba(139, 13, 26, 0.45), inset 0 0 12px rgba(139, 13, 26, 0.5);
          transition: left 900ms cubic-bezier(0.25, 1, 0.5, 1),
                      top 900ms cubic-bezier(0.25, 1, 0.5, 1),
                      width 400ms ease,
                      height 400ms ease,
                      box-shadow 400ms ease,
                      border-color 300ms ease,
                      opacity 300ms ease;
        }
        .arc-orb:hover {
          border-color: rgba(224, 58, 78, 0.85);
          box-shadow: 0 0 28px rgba(224, 58, 78, 0.65), inset 0 0 12px rgba(139, 13, 26, 0.6);
        }
        .arc-orb:hover .orb-inner {
          transform: translateY(-4px);
        }
        .arc-orb.active {
          background:
            repeating-conic-gradient(from 20deg, rgba(245, 242, 237, 0.06) 0 30deg, rgba(11, 11, 11, 0.08) 30deg 60deg),
            radial-gradient(circle at 30% 25%, #8B0D1A 0%, #3a0a10 70%, #1a0a0c 100%);
          border-color: rgba(224, 58, 78, 0.85);
          box-shadow: 0 0 40px rgba(224, 58, 78, 0.6), inset 0 0 14px rgba(224, 58, 78, 0.4);
          outline: 1.5px solid rgba(245, 242, 237, 0.7);
          outline-offset: 2px;
        }
        .orb-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          animation: arcBob 8s ease-in-out infinite;
          transition: transform 300ms ease;
        }
        .arc-tab {
          border: 1px solid rgba(245, 242, 237, 0.15);
          background: transparent;
          color: rgba(245, 242, 237, 0.75);
          padding: 7px 14px;
          border-radius: 9999px;
          font: 600 11px ui-monospace, monospace;
          letter-spacing: 0.08em;
          cursor: pointer;
          white-space: nowrap;
          transition: all 300ms ease;
        }
        .arc-tab:hover {
          border-color: rgba(224, 58, 78, 0.5);
          color: #F5F2ED;
        }
        .arc-tab.active {
          border-color: #8B0D1A;
          background: rgba(139, 13, 26, 0.22);
          color: #F5F2ED;
          box-shadow: 0 0 16px rgba(139, 13, 26, 0.35);
        }
        @media (prefers-reduced-motion: reduce) {
          .orb-inner { animation: none !important; }
          .arc-orb { transition: none !important; }
        }
      `}</style>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "50%",
          top: arcCenterY - radius * 0.45,
          transform: "translate(-50%, -50%)",
          width: Math.min(width, 780),
          height: radius * 1.1,
          background: "radial-gradient(ellipse at center, rgba(139, 13, 26, 0.18) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", height, width, margin: "0 auto", maxWidth: "100%", overflow: "hidden" }}>
        <svg
          width={width}
          height={arcCenterY + 40}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1, maxWidth: "100%" }}
          viewBox={`0 0 ${width} ${arcCenterY + 40}`}
        >
          <path
            d={`M ${width / 2 - radius} ${arcCenterY} A ${radius} ${radius} 0 0 1 ${width / 2 + radius} ${arcCenterY}`}
            fill="none"
            stroke="rgba(245, 242, 237, 0.10)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d={`M ${width / 2 - innerRadius} ${arcCenterY} A ${innerRadius} ${innerRadius} 0 0 1 ${width / 2 + innerRadius} ${arcCenterY}`}
            fill="none"
            stroke="rgba(245, 242, 237, 0.08)"
            strokeWidth="1"
          />
        </svg>

        {flatSkills.map((skill, idx) => {
          const rawDiff = ((idx - activeIdx) % total + total) % total;
          const diff = rawDiff > total / 2 ? rawDiff - total : rawDiff;
          const maxVisible = isCompact ? 2 : 4;
          const isVisible = Math.abs(diff) <= maxVisible;
          const angleDeg = 90 - diff * (isCompact ? 34 : 18);
          const rad = (angleDeg * Math.PI) / 180;
          const x = width / 2 + Math.cos(rad) * radius;
          const y = arcCenterY - Math.sin(rad) * radius;
          const isCurrent = diff === 0;
          const size = isCurrent ? Math.round(orbSize * 1.28) : orbSize;
          const Icon = iconMap[skill.name] || Code2;

          return (
            <button
              key={skill.name}
              type="button"
              aria-label={`${skill.name} (${skill.category})`}
              className={`arc-orb ${isCurrent ? "active" : ""}`}
              onClick={() => setActiveIdx(idx)}
              style={{
                left: `calc(${(x / width) * 100}% - ${size / 2}px)`,
                top: y - size / 2,
                width: size,
                height: size,
                opacity: isVisible ? 1 : 0,
                pointerEvents: isVisible ? "auto" : "none",
                zIndex: isCurrent ? 20 : 10 - Math.abs(diff),
              }}
            >
              <div className="orb-inner" style={{ animationDelay: `${(idx % 7) * 0.35}s` }}>
                <Icon
                  size={Math.round(size * 0.44)}
                  style={{
                    color: "#F5F2ED",
                    filter: isCurrent ? "drop-shadow(0 0 6px rgba(245, 242, 237, 0.6))" : "none",
                  }}
                />
              </div>
              <span
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  marginTop: 6,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  font: isCompact ? "700 9px ui-monospace, monospace" : "700 10px ui-monospace, monospace",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: isCurrent ? "#F5F2ED" : "rgba(245, 242, 237, 0.78)",
                  opacity: Math.abs(diff) <= (isCompact ? 2 : 3) ? (isCurrent ? 1 : 0.8) : 0,
                  pointerEvents: "none",
                }}
              >
                {skill.label}
              </span>
            </button>
          );
        })}

        <div
          style={{
            position: "absolute",
            left: "50%",
            top: centerCardTop,
            transform: "translateX(-50%)",
            textAlign: "center",
            width: Math.min(420, width - 48),
            zIndex: 15,
            pointerEvents: "none",
          }}
        >
          <div
            key={activeSkill.name}
            style={{
              animation: "centerFade 400ms ease-out both",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E03A4E] mb-2">
              {activeSkill.category}
            </span>
            <div className="flex items-center gap-2.5 mb-2">
              <ActiveIcon className="w-5 h-5 text-[#8B0D1A]" />
              <h3 className="font-display font-black text-3xl sm:text-4xl uppercase text-[#F5F2ED] leading-none">
                {activeSkill.name}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#F5F2ED]/70 leading-relaxed max-w-xs">
              {activeSkill.description}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
        {portfolioData.skillGroups.map((g) => (
          <button
            key={g.category}
            type="button"
            onClick={() => selectCategory(g.category)}
            className={`arc-tab ${activeSkill.category === g.category ? "active" : ""}`}
          >
            {g.category}
          </button>
        ))}
      </div>
    </div>
  );
};

export const Skills = () => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isActive = useSlideActive(sectionRef);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      data-slide=""
      data-active={isActive}
      className="slide-section relative z-20 w-full py-6 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        <SectionHeader
          label="02. SKILLS"
          title="SKILLS"
          caption="FOCUS AREAS & ENGINEERING CAPABILITIES"
          className="mb-4 pb-3"
        />

        <div data-reveal="" style={{ "--i": 4 } as React.CSSProperties} className="w-full mb-5">
          <SkillsArc reducedMotion={reducedMotion} />
        </div>

        <div
          data-reveal=""
          style={{ "--i": 5 } as React.CSSProperties}
          className="rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-4 transition-all duration-300 hover:border-[#8B0D1A] hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <div className="mb-3 pb-2 border-b border-[#F5F2ED]/10 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
              KEY MILESTONES
            </span>
            <span className="font-mono text-xs text-[#F5F2ED]/50 uppercase tracking-wider">
              HIGHLIGHT METRICS
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {portfolioData.statTiles.map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-xl bg-[#0B0B0B]/70 border border-[#F5F2ED]/10 flex flex-col justify-between"
              >
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                  reducedMotion={reducedMotion}
                />
                <span className="font-mono text-xs uppercase tracking-wider text-[#F5F2ED]/70 leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

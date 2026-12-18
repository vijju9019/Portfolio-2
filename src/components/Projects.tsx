import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Container,
  Github,
  Globe,
  Layers,
  Terminal,
  X,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";

const ProjectVisual = ({ id, compact = false }: { id: string; compact?: boolean }) => {
  const heightClass = compact ? "h-40 lg:h-44" : "min-h-[260px]";

  if (id === "cloudbase-ide") {
    return (
      <div
        className={`relative rounded-xl overflow-hidden border border-[#F5F2ED]/10 group-hover:border-[#8B0D1A]/50 transition-colors bg-[#0B0B0B] p-5 flex flex-col justify-between ${heightClass}`}
      >
        <div className="flex items-center justify-between pb-2.5 border-b border-[#F5F2ED]/10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8B0D1A]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F5F2ED]/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F5F2ED]/20" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E]">
            DOCKER · OLLAMA · MONACO
          </span>
        </div>
        <div className="font-mono text-[11px] leading-relaxed text-[#F5F2ED]/75 space-y-1.5 my-3">
          <p><span className="text-[#E03A4E]">$</span> docker sandbox spawn --lang=python,node,go</p>
          <p className="text-[#F5F2ED]/50">[StorageGuardian] Zip-Slip & symlink checks: OK</p>
          <p className="text-[#F5F2ED]/50">[Ollama] qwen2.5-coder ready (offline)</p>
          <p><span className="text-[#8B0D1A]">●</span> xterm.js + Socket.IO + SQLite WAL active</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-[#F5F2ED]/10 bg-[#121212] p-2 flex items-center gap-1.5">
            <Container className="w-3.5 h-3.5 text-[#E03A4E] shrink-0" />
            <span className="font-mono text-[9px] uppercase text-[#F5F2ED]/75">6 Runtimes</span>
          </div>
          <div className="rounded-lg border border-[#F5F2ED]/10 bg-[#121212] p-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#E03A4E] shrink-0" />
            <span className="font-mono text-[9px] uppercase text-[#F5F2ED]/75">WebSockets</span>
          </div>
          <div className="rounded-lg border border-[#F5F2ED]/10 bg-[#121212] p-2 flex items-center gap-1.5">
            <Bot className="w-3.5 h-3.5 text-[#E03A4E] shrink-0" />
            <span className="font-mono text-[9px] uppercase text-[#F5F2ED]/75">Local AI</span>
          </div>
        </div>
      </div>
    );
  }

  const icon =
    id === "gworkspace" ? (
      <Layers className="w-8 h-8 text-[#E03A4E]" />
    ) : id === "minddesk-ai" ? (
      <Bot className="w-8 h-8 text-[#E03A4E]" />
    ) : id === "ominiai" ? (
      <Globe className="w-8 h-8 text-[#E03A4E]" />
    ) : (
      <BarChart3 className="w-8 h-8 text-[#E03A4E]" />
    );

  const badge =
    id === "gworkspace"
      ? "ELECTRON · SUPABASE"
      : id === "minddesk-ai"
      ? "ONNX · DIRECTML"
      : id === "ominiai"
      ? "MANIFEST V3 · CHROME"
      : "19 ALGORITHMS · BIG-O";

  return (
    <div
      className={`relative rounded-xl overflow-hidden border border-[#F5F2ED]/10 bg-[#0B0B0B] flex flex-col items-center justify-center p-5 text-center ${heightClass}`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(139,13,26,0.28) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 w-14 h-14 rounded-2xl border border-[#8B0D1A]/50 bg-[#121212] flex items-center justify-center mb-3 shadow-[0_0_24px_rgba(139,13,26,0.35)]">
        {icon}
      </div>
      <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E03A4E]">
        {badge}
      </span>
    </div>
  );
};

export const Projects = () => {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const flagship = portfolioData.projects[0];
  const rest = portfolioData.projects.slice(1);

  const s1Ref = useRef<HTMLElement>(null);
  const s2Ref = useRef<HTMLElement>(null);
    const a1 = useSlideActive(s1Ref);
  const a2 = useSlideActive(s2Ref);
  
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

  const renderCard = (proj: ProjectItem, idx: number) => (
    <div
      key={proj.id}
      data-reveal=""
      style={{ "--i": idx + 1 } as React.CSSProperties}
      onClick={() => setSelected(proj)}
      className="group relative rounded-2xl border border-[#F5F2ED]/10 bg-[#121212]/80 hover:border-[#8B0D1A] transition-all duration-500 hover:-translate-y-1.5 p-5 sm:p-6 flex flex-col justify-between cursor-pointer overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_40px_rgba(139,13,26,0.2)]"
    >
      <div>
        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-[#F5F2ED]/10">
          <span className="font-display font-black text-2xl sm:text-3xl text-[#8B0D1A]">
            {proj.number}
          </span>
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#F5F2ED]/50 group-hover:text-[#F5F2ED] transition-colors">
            <span>DETAILS</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        <div className="mb-4">
          <div className="relative h-40 lg:h-44 rounded-xl overflow-hidden border border-[#F5F2ED]/10 bg-[#0B0B0B]">
            <img
              src={proj.image}
              alt={proj.title + " preview"}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#F5F2ED] mb-1">
          {proj.title}
        </h3>
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#E03A4E] mb-3">
          {proj.type}
        </p>
        <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/80 leading-relaxed line-clamp-2 mb-4">
          {proj.summary}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {proj.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2.5" onClick={(e) => e.stopPropagation()}>
          {proj.githubUrl ? (
            <a
              href={proj.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#F5F2ED]/15 hover:border-[#8B0D1A] text-xs font-mono uppercase tracking-wider text-[#F5F2ED]/85 hover:text-[#F5F2ED] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
          ) : (
            <span className="text-[11px] font-mono text-[#F5F2ED]/40 italic pl-1">
              Documented project overview
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Slide 1: Flagship Project */}
      <section
        id="work"
        ref={s1Ref}
        data-slide=""
        data-active={a1}
        className="slide-section relative z-10 w-full py-6 px-6 sm:px-8 lg:px-12 bg-transparent"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-4 border-b border-[#F5F2ED]/10">
            <div>
              <span
                data-reveal=""
                style={{ "--i": 0 } as React.CSSProperties}
                className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A] font-semibold block mb-1.5"
              >
                SELECTED WORKS
              </span>
              <h2
                data-reveal=""
                style={{ "--i": 1 } as React.CSSProperties}
                className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[#F5F2ED] leading-none"
              >
                PROJECTS
              </h2>
            </div>
            <div
              data-reveal=""
              style={{ "--i": 2 } as React.CSSProperties}
              className="flex items-center gap-4 mt-3 sm:mt-0"
            >
              <p className="font-mono text-xs text-[#F5F2ED]/50 max-w-sm sm:text-right uppercase tracking-wider">
                Cloud-isolated IDEs, desktop AI assistants & full-stack systems
              </p>
              <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold shrink-0">
                1 / 2
              </span>
            </div>
          </div>

          <div data-reveal="" style={{ "--i": 3 } as React.CSSProperties}>
            <div
              onClick={() => setSelected(flagship)}
              className="group relative rounded-2xl border border-[#F5F2ED]/10 bg-[#121212]/80 hover:border-[#8B0D1A] transition-all duration-500 hover:-translate-y-1.5 p-5 sm:p-6 lg:p-7 cursor-pointer overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_40px_rgba(139,13,26,0.2)]"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#F5F2ED]/10">
                <div className="flex items-center gap-3">
                  <span className="font-display font-black text-3xl sm:text-4xl text-[#8B0D1A]">
                    {flagship.number}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-[#8B0D1A]/15 text-[#8B0D1A] border border-[#8B0D1A]/30">
                    FEATURED FLAGSHIP
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#F5F2ED]/60 group-hover:text-[#F5F2ED] transition-colors">
                  <span className="hidden sm:inline uppercase tracking-wider">
                    Explore Architecture
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#8B0D1A] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F5F2ED] uppercase tracking-tight mb-2">
                      {flagship.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A] mb-4">
                      {flagship.type}
                    </p>
                    <p className="text-sm sm:text-base text-[#F5F2ED]/75 leading-relaxed mb-6">
                      {flagship.summary}
                    </p>
                    <div className="flex flex-col gap-2.5 mb-8">
                      {flagship.bullets.map((b, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-[#F5F2ED]/70 leading-relaxed">
                          <span className="text-[#8B0D1A] font-bold mt-0.5">•</span>
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {flagship.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/70 bg-[#0B0B0B]/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-2" onClick={(e) => e.stopPropagation()}>
                      {flagship.githubUrl && (
                        <a
                          href={flagship.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] text-[#F5F2ED] text-xs font-mono uppercase tracking-wider hover:bg-[#8B0D1A]/10 transition-all"
                        >
                          <Github className="w-4 h-4" />
                          <span>GitHub</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelected(flagship)}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] text-xs font-mono uppercase tracking-wider font-semibold transition-all shadow-[0_4px_20px_rgba(139,13,26,0.35)] cursor-pointer"
                      >
                        <span>Architecture Breakdown</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="relative rounded-xl overflow-hidden border border-[#F5F2ED]/10 group-hover:border-[#8B0D1A]/50 transition-colors shadow-2xl bg-[#0B0B0B]">
                    <img
                      src={flagship.image}
                      alt={flagship.title + " preview"}
                      className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 2: Projects 02 - 03 */}
      <section
        id="work-2"
        ref={s2Ref}
        data-slide=""
        data-active={a2}
        className="slide-section relative z-10 w-full py-6 px-6 sm:px-8 lg:px-12 bg-transparent"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div
            data-reveal=""
            style={{ "--i": 0 } as React.CSSProperties}
            className="flex items-center justify-between mb-6 pb-3 border-b border-[#F5F2ED]/10"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
              PROJECTS 2 / 2
            </span>
            <span className="font-mono text-xs text-[#F5F2ED]/50 uppercase tracking-wider">
              02 — 04
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rest.map((proj, idx) => renderCard(proj, idx))}
          </div>
        </div>
      </section>

      

      {/* Project Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#8B0D1A]/50 bg-[#121212] p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#1C1C1C] hover:bg-[#8B0D1A] text-[#F5F2ED] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-display font-black text-3xl text-[#8B0D1A]">
                {selected.number}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A]">
                {selected.type}
              </span>
            </div>
            <h3 className="font-display font-black text-3xl sm:text-4xl text-[#F5F2ED] uppercase tracking-tight mb-2">
              {selected.title}
            </h3>
            <p className="text-sm text-[#F5F2ED]/70 mb-6 leading-relaxed">{selected.tagline}</p>

            <div className="mb-6">
              <div className="relative rounded-xl overflow-hidden border border-[#F5F2ED]/10 aspect-video bg-[#0E0E0E]">
              <img
                src={selected.image}
                alt={selected.title + " preview"}
                className="w-full h-full object-cover"
              />
            </div>
            </div>

            <p className="text-sm sm:text-base text-[#F5F2ED]/85 leading-relaxed mb-5">
              {selected.summary}
            </p>

            <ul className="space-y-2.5 mb-6">
              {selected.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#F5F2ED]/80">
                  <span className="text-[#8B0D1A] font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mb-6">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/75 bg-[#0B0B0B]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {selected.githubUrl && (
              <a
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] text-xs font-mono uppercase tracking-wider font-semibold transition-all"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
};

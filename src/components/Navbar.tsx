import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Menu, Sparkles, X } from "lucide-react";
import { portfolioData } from "../data/portfolio";

interface NavbarProps {
  onOpenBuddy?: () => void;
}

export const Navbar = ({ onOpenBuddy }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);

    const ids = ["hero", "work", "work-2", "skills", "journey", "experience", "certificates", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            setActiveId(entry.target.id);
          }
        }
      },
      { threshold: 0.45 }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const navItems = [
    { label: "About", href: "#hero", id: "hero" },
    { label: "Projects", href: "#work", id: "work" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0B0B]/85 backdrop-blur-md border-b border-[#F5F2ED]/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="flex flex-col group text-left tracking-wider"
          aria-label="Vijay Purandare - Home"
        >
          <span className="text-[11px] sm:text-xs font-mono font-medium text-[#8B0D1A] group-hover:text-[#A8111F] transition-colors flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#8B0D1A] animate-ping" />
            {portfolioData.personal.metaHeadline}
          </span>
          <span className="text-sm font-semibold tracking-widest text-[#F5F2ED] uppercase opacity-90">
            {portfolioData.personal.fullName.toUpperCase()}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 lg:gap-8 text-xs font-mono tracking-widest uppercase text-[#F5F2ED]/75">
          {navItems.map((item) => {
            const isActive =
              activeId === item.id ||
              (item.id === "work" && activeId === "work-2");
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`transition-colors hover:text-[#F5F2ED] relative py-1 ${
                  isActive ? "text-[#F5F2ED] font-semibold" : ""
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#8B0D1A]" />
                )}
              </a>
            );
          })}
          <a
            href={portfolioData.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F2ED] py-1"
            aria-label="Open Resume in new tab"
          >
            <FileText className="w-3.5 h-3.5 text-[#E03A4E]" />
            <span>Resume</span>
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {onOpenBuddy && (
            <button
              onClick={onOpenBuddy}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#8B0D1A]/50 bg-[#8B0D1A]/10 text-xs font-mono text-[#F5F2ED] hover:bg-[#8B0D1A]/20 transition-all cursor-pointer"
              aria-label="Open AI Buddy"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8B0D1A]" />
              <span>Ask AI Buddy</span>
            </button>
          )}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium tracking-wider uppercase text-[#F5F2ED] border border-[#F5F2ED]/20 hover:border-[#8B0D1A] hover:bg-[#8B0D1A]/10 rounded-full transition-all group"
          >
            <span>{portfolioData.personal.statusBadge}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#8B0D1A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-[#F5F2ED] hover:text-[#8B0D1A] transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-[65px] bg-[#0B0B0B]/98 backdrop-blur-xl border-t border-[#F5F2ED]/10 p-8 flex flex-col justify-between z-50 animate-fadeIn">
          <div className="flex flex-col gap-5 pt-6">
            <span className="text-xs font-mono text-[#8B0D1A] tracking-widest uppercase">
              Navigation
            </span>
            {navItems.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-3xl font-display uppercase tracking-wider text-[#F5F2ED] hover:text-[#8B0D1A] transition-colors flex items-center justify-between py-2 border-b border-[#F5F2ED]/5"
              >
                <span>{item.label}</span>
                <span className="text-xs font-mono text-[#8B0D1A]">0{idx + 1}</span>
              </a>
            ))}
            <a
              href={portfolioData.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="text-3xl font-display uppercase tracking-wider text-[#F5F2ED] hover:text-[#8B0D1A] transition-colors flex items-center justify-between py-2 border-b border-[#F5F2ED]/5"
            >
              <span className="inline-flex items-center gap-2.5">
                <FileText className="w-6 h-6 text-[#E03A4E]" />
                Resume
              </span>
              <span className="text-xs font-mono text-[#8B0D1A]">06</span>
            </a>
            {onOpenBuddy && (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBuddy();
                }}
                className="mt-2 flex items-center justify-center gap-2 py-3 rounded-lg border border-[#8B0D1A] bg-[#8B0D1A]/15 text-[#F5F2ED] font-mono text-sm tracking-wider uppercase cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#8B0D1A]" />
                <span>Chat with AI Buddy</span>
              </button>
            )}
          </div>

          <div className="pt-8 border-t border-[#F5F2ED]/10 flex flex-col gap-3">
            <span className="text-xs font-mono text-[#F5F2ED]/50 uppercase">
              Connect Directly
            </span>
            <div className="flex gap-6 text-sm font-mono text-[#F5F2ED]">
              <a href={portfolioData.urls.github} target="_blank" rel="noreferrer" className="hover:text-[#8B0D1A]">
                GitHub
              </a>
              <a href={portfolioData.urls.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#8B0D1A]">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

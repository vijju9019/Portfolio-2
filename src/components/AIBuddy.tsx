import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Send, Sparkles, X } from "lucide-react";
import { portfolioData } from "../data/portfolio";

interface Msg {
  role: "assistant" | "user";
  text: string;
}

const SUGGESTIONS = [
  "Internships & experience",
  "Top projects",
  "Certifications",
  "Education & achievements",
];

function answerQuestion(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("intern") || s.includes("exp") || s.includes("work") || s.includes("samsung") || s.includes("gttc") || s.includes("agile")) {
    return "Vijay is currently a Software Intern at YugaYatra. Prior internships: AI/ML Intern at Samsung Innovation Campus (6 months), Cyber Security Intern at Agile I Tech Company (6 months), and Cloud Computing Intern at GTTC (4 months).";
  }
  if (s.includes("project") || s.includes("github") || s.includes("cloudbase") || s.includes("gworkspace") || s.includes("dragon") || s.includes("minddesk") || s.includes("omini")) {
    return "Vijay's key projects on github.com/vijju9019 include CloudBase IDE (container-isolated browser IDE with Docker, Storage Guardian & offline Qwen2.5-Coder), GWorkspace & Cloud OS (React 19 + Electron + Supabase), MindDesk AI / Dragon (on-device ONNX + DirectML assistant), OminiAI Web Scraper (Chrome Manifest V3 extension), all hosted at github.com/vijju9019.";
  }
  if (s.includes("cert") || s.includes("aws") || s.includes("ibm") || s.includes("cisco") || s.includes("infosys")) {
    return "Vijay holds AWS Cloud Practitioner, AWS Fundamentals of ML & AI, Machine Learning Certification (Infosys Springboard), Full-Stack Web Development (IBM), and Data Science Essentials with Python (Cisco Networking Academy).";
  }
  if (s.includes("edu") || s.includes("college") || s.includes("cgpa") || s.includes("diploma") || s.includes("achiev") || s.includes("hackathon") || s.includes("dsa")) {
    return "Education: B.E. in Computer Science at Cambridge Institute of Technology, Bengaluru (Sep 2025 – May 2028, CGPA 7.1/10.0) and Diploma in Engineering from S.G.E.S Polytechnic, Tarihal (May 2022, 84%). Achievements: Top Team at Amazon Hackathon 6.0 2025, Top 10 Finalist at ProtoVision Ignite 2024, Snapdragon AI Lab participant, and 100+ DSA problems solved.";
  }
  if (s.includes("contact") || s.includes("email") || s.includes("phone") || s.includes("linkedin")) {
    return "Reach Vijay at purandarevijay123@gmail.com, GitHub (github.com/vijju9019), or LinkedIn (linkedin.com/in/vijay-purandare-0283672b1).";
  }
  return "Hi! Vijay Purandare is an aspiring AI Engineer and B.E. CS student at Cambridge Institute of Technology, Bengaluru. Ask me about his 3 internships, CloudBase IDE & GitHub projects, AWS/IBM/Cisco certifications, or hackathon achievements!";
}

export const AIBuddy = ({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: (next: boolean) => void;
}) => {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Hey! Ask me anything about Vijay Purandare — his Algorithm Visualizer project, education, or certifications.",
    },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [
      ...m,
      { role: "user", text: trimmed },
      { role: "assistant", text: answerQuestion(trimmed) },
    ]);
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => onToggle(!open)}
        aria-label={open ? "Close AI Buddy" : "Open AI Buddy"}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#111] border border-[#8B0D1A]/70 flex items-center justify-center shadow-[0_8px_30px_rgba(139,13,26,0.45)] hover:scale-105 transition-transform cursor-pointer group"
      >
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 60 60"
          aria-hidden="true"
        >
          <circle
            id="buddy-ring-path"
            cx="30"
            cy="30"
            r="27"
            fill="none"
            stroke="#E03A4E"
            strokeWidth="2"
            strokeDasharray="110 60"
            style={{ animation: "buddyRingPulse 3.5s ease-in-out infinite" }}
          />
        </svg>
        {open ? (
          <X className="w-5 h-5 text-[#F5F2ED]" />
        ) : (
          <Sparkles className="w-5 h-5 text-[#E03A4E] group-hover:text-[#F5F2ED] transition-colors" />
        )}
      </button>

      {open &&
        createPortal(
          <div className="fixed bottom-24 right-5 z-[900] w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl border border-[#8B0D1A]/50 bg-[#121212]/98 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden animate-fadeIn flex flex-col max-h-[70vh]">
            <div className="p-4 border-b border-[#F5F2ED]/10 bg-[#141414] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#8B0D1A]/20 border border-[#8B0D1A]/50 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#E03A4E]" />
                </span>
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED] font-semibold block">
                    AI Buddy
                  </span>
                  <span className="font-mono text-[10px] text-[#E03A4E] uppercase tracking-wider">
                    Vijay Purandare Guide
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close chat"
                className="p-1.5 rounded-full hover:bg-[#1C1C1C] text-[#F5F2ED]/60 hover:text-[#F5F2ED] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 overflow-y-auto flex-1">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#8B0D1A] text-[#F5F2ED]"
                        : "bg-[#0B0B0B] border border-[#F5F2ED]/10 text-[#F5F2ED]/85"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="px-3 pb-2.5 pt-2 border-t border-[#F5F2ED]/10 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="font-mono text-[10px] px-2.5 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80 hover:border-[#8B0D1A] hover:text-[#F5F2ED] transition-colors cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-[#F5F2ED]/10 flex items-center gap-2 bg-[#141414]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills..."
                maxLength={500}
                className="flex-1 rounded-lg bg-[#0B0B0B] border border-[#F5F2ED]/10 px-3 py-2 text-base sm:text-xs text-[#F5F2ED] placeholder:text-[#F5F2ED]/35 focus:outline-none focus:border-[#8B0D1A]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send question"
                className="px-3 py-2 rounded-lg bg-[#8B0D1A] hover:bg-[#A8111F] disabled:opacity-40 text-[#F5F2ED] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
              >
                SEND
                <Send className="w-3 h-3" />
              </button>
            </form>
          </div>,
          document.body
        )}
    </>
  );
};

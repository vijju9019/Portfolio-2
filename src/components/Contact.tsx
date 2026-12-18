import { useEffect, useRef, useState, type FormEvent } from "react";
import { Download, Github, GraduationCap, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { useSlideActive } from "../hooks/useSlideActive";
import { SectionHeader } from "./SectionHeader";

export const Contact = () => {
  const { contact } = portfolioData;
  const sectionRef = useRef<HTMLElement>(null);
  const isActive = useSlideActive(sectionRef);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const iconFor = (label: string) => {
    const l = label.toLowerCase();
    if (l === "email") return <Mail className="w-4 h-4" />;
    if (l === "phone") return <Phone className="w-4 h-4" />;
    if (l === "linkedin") return <Linkedin className="w-4 h-4" />;
    if (l === "github") return <Github className="w-4 h-4" />;
    if (l === "location") return <MapPin className="w-4 h-4" />;
    return <GraduationCap className="w-4 h-4" />;
  };

  const buildComposeLinks = () => {
    const mailSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const mailBody = `Hi Vijay,\n\n${message.trim()}\n\n—\nName: ${name.trim()}\nEmail: ${email.trim()}`;
    const encTo = encodeURIComponent(contact.email);
    const encSub = encodeURIComponent(mailSubject);
    const encBody = encodeURIComponent(mailBody);
    return {
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encTo}&su=${encSub}&body=${encBody}`,
      outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${encTo}&subject=${encSub}&body=${encBody}`,
      mailto: `mailto:${contact.email}?subject=${encSub}&body=${encBody}`,
    };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) nextErrors.message = "Please enter a short message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const links = buildComposeLinks();
    setSubmitting(true);
    window.open(links.gmail, "_blank", "noopener,noreferrer");
    setStatus({
      type: "success",
      text: "Opening Gmail with your message prefilled. Prefer Outlook or your mail app? Use the links below.",
    });
    setTimeout(() => setSubmitting(false), 300);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-slide=""
      data-active={isActive}
      className="slide-section relative z-20 w-full pt-14 pb-10 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        <SectionHeader
          label="06. CONTACT"
          title="LET'S CONNECT"
          caption="Open to collaborations & learning opportunities"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p
                data-reveal=""
                style={{ "--i": 4 } as React.CSSProperties}
                className="font-sans text-sm sm:text-base text-[#F5F2ED]/85 leading-relaxed mb-4"
              >
                I'm a Computer Science Engineering student at Cambridge Institute of Technology, Bengaluru. Feel free to reach out to discuss software development, algorithms, projects, or opportunities.
              </p>

              <div
                data-reveal=""
                style={{ "--i": 6 } as React.CSSProperties}
                className="inline-flex items-center gap-2.5 mb-5 px-3.5 py-1.5 rounded-full border border-[#F5F2ED]/10 bg-[#111]"
              >
                <span className="relative flex h-2.5 w-2.5">
                  {!reducedMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B0D1A] opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8B0D1A]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/90">
                  OPEN TO OPPORTUNITIES
                </span>
              </div>

              <div className="space-y-2.5 mb-6">
                {contact.socials.map((item, idx) => (
                  <div
                    key={item.label}
                    data-reveal=""
                    style={{ "--i": 7 + idx } as React.CSSProperties}
                    className="group flex items-center justify-between gap-3 p-3 rounded-xl bg-[#111] border border-[#F5F2ED]/10 hover:border-[#8B0D1A] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 min-w-0 flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] rounded-lg"
                    >
                      <span className="w-10 h-10 rounded-full border border-[#F5F2ED]/15 group-hover:border-[#8B0D1A] flex items-center justify-center text-[#F5F2ED]/80 group-hover:text-[#E03A4E] transition-colors shrink-0">
                        {iconFor(item.label)}
                      </span>
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] block">
                          {item.label}
                        </span>
                        <span className="font-mono text-xs sm:text-sm text-[#F5F2ED]/90 truncate block">
                          {item.value}
                        </span>
                      </div>
                    </a>
                      {item.label.toLowerCase() === "email" && (
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label="Copy email address"
                          className="shrink-0 px-2.5 py-1 rounded-md border border-[#F5F2ED]/15 hover:border-[#8B0D1A] font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED]/80 hover:text-[#F5F2ED] transition-colors cursor-pointer"
                        >
                          {copied ? "COPIED" : "COPY"}
                        </button>
                      )}
                  </div>
                ))}
              </div>
            </div>

            <div
              data-reveal=""
              style={{ "--i": 11 } as React.CSSProperties}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href={contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Resume in new tab"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors shadow-[0_8px_24px_rgba(139,13,26,0.35)]"
              >
                <Download className="w-4 h-4" />
                OPEN RESUME
              </a>
              <a
                href={contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Resume PDF in new tab"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#F5F2ED]/15 hover:border-[#8B0D1A] bg-[#111] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors"
              >
                VIEW RESUME
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              data-reveal=""
              style={{ "--i": 5 } as React.CSSProperties}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-7 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/75 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-base sm:text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] focus:shadow-[0_0_14px_rgba(139,13,26,0.3)] transition-all"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/75 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-base sm:text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] focus:shadow-[0_0_14px_rgba(139,13,26,0.3)] transition-all"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mb-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/75 mb-2"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project / Collaboration / Opportunity"
                  className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] focus:shadow-[0_0_14px_rgba(139,13,26,0.3)] transition-all"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/75 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] focus:shadow-[0_0_14px_rgba(139,13,26,0.3)] transition-all resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Connect via email"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#8B0D1A] hover:bg-[#A8111F] disabled:opacity-50 disabled:cursor-not-allowed text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {submitting ? "OPENING..." : "CONNECT"}
                  <Send className="w-4 h-4" />
                </button>
                <div aria-live="polite" className="min-h-[20px] flex flex-col gap-2">
                  {status && (
                    <p
                      className={`font-mono text-xs ${
                        status.type === "error" ? "text-[#E03A4E]" : "text-[#F5F2ED]/85"
                      }`}
                    >
                      {status.text}
                    </p>
                  )}
                  {status?.type === "success" && (() => {
                    const links = buildComposeLinks();
                    return (
                      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                        <a href={links.gmail} target="_blank" rel="noopener noreferrer" className="text-[#E03A4E] hover:underline">
                          Gmail ↗
                        </a>
                        <a href={links.outlook} target="_blank" rel="noopener noreferrer" className="text-[#E03A4E] hover:underline">
                          Outlook ↗
                        </a>
                        <a href={links.mailto} className="text-[#F5F2ED]/75 hover:text-[#F5F2ED] hover:underline">
                          Default Mail App ↗
                        </a>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

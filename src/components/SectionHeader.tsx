interface SectionHeaderProps {
  label: string;
  title: string;
  caption?: string;
  className?: string;
}

export const SectionHeader = ({ label, title, caption, className = "mb-8 pb-4" }: SectionHeaderProps) => (
  <div className={`flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#F5F2ED]/10 ${className}`}>
    <div>
      <span
        data-reveal=""
        style={{ "--i": 0 } as React.CSSProperties}
        className="font-mono text-xs uppercase tracking-widest text-[#8B0D1A] font-semibold block mb-1.5"
      >
        {label}
      </span>
      <h2
        data-reveal=""
        style={{ "--i": 1 } as React.CSSProperties}
        className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[#F5F2ED] leading-none"
      >
        {title}
      </h2>
    </div>
    {caption && (
      <p
        data-reveal=""
        style={{ "--i": 2 } as React.CSSProperties}
        className="font-mono text-xs text-[#F5F2ED]/50 max-w-sm sm:text-right uppercase tracking-wider mt-3 sm:mt-0"
      >
        {caption}
      </p>
    )}
  </div>
);

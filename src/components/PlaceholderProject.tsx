interface PlaceholderProjectProps {
  className?: string
  label?: string
}

export default function PlaceholderProject({ className = "", label = "Prévia do Projeto" }: PlaceholderProjectProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-xl overflow-hidden ${className}`}
      style={{
        background: "linear-gradient(135deg, rgba(67,56,202,0.12) 0%, rgba(109,40,217,0.08) 50%, rgba(99,102,241,0.06) 100%)",
        border: "1px dashed rgba(99,102,241,0.25)",
      }}
    >
      <div className="absolute top-3 left-3 w-4 h-4" style={{ borderTop: "1px solid rgba(99,102,241,0.4)", borderLeft: "1px solid rgba(99,102,241,0.4)" }} />
      <div className="absolute top-3 right-3 w-4 h-4" style={{ borderTop: "1px solid rgba(99,102,241,0.4)", borderRight: "1px solid rgba(99,102,241,0.4)" }} />
      <div className="absolute bottom-3 left-3 w-4 h-4" style={{ borderBottom: "1px solid rgba(99,102,241,0.4)", borderLeft: "1px solid rgba(99,102,241,0.4)" }} />
      <div className="absolute bottom-3 right-3 w-4 h-4" style={{ borderBottom: "1px solid rgba(99,102,241,0.4)", borderRight: "1px solid rgba(99,102,241,0.4)" }} />

      <div className="relative z-10 flex flex-col items-center gap-3">
        <svg viewBox="0 0 64 48" className="w-16 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="60" height="44" rx="4" stroke="rgba(99,102,241,0.35)" strokeWidth="1.5" />
          <rect x="8" y="8" width="48" height="28" rx="2" fill="rgba(99,102,241,0.1)" />
          <line x1="16" y1="22" x2="48" y2="22" stroke="rgba(129,140,248,0.3)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="16" y1="28" x2="38" y2="28" stroke="rgba(129,140,248,0.2)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="32" cy="43" r="1.5" fill="rgba(99,102,241,0.4)" />
          <line x1="20" y1="46" x2="44" y2="46" stroke="rgba(99,102,241,0.25)" strokeWidth="1" strokeLinecap="round" />
        </svg>
        <span
          className="font-mono-code text-xs tracking-[0.15em] uppercase"
          style={{ color: "rgba(129,140,248,0.45)" }}
        >
          {label}
        </span>
      </div>
    </div>
  )
}

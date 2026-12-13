interface PlaceholderPersonProps {
  className?: string
  label?: string
}

export default function PlaceholderPerson({ className = "", label = "Foto de Perfil" }: PlaceholderPersonProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-2xl overflow-hidden ${className}`}
      style={{
        background: "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.05) 100%)",
        border: "1px dashed rgba(99,102,241,0.3)",
      }}
    >
      {/* Corner brackets */}
      <div className="absolute top-3 left-3 w-5 h-5" style={{ borderTop: "1.5px solid rgba(99,102,241,0.5)", borderLeft: "1.5px solid rgba(99,102,241,0.5)" }} />
      <div className="absolute top-3 right-3 w-5 h-5" style={{ borderTop: "1.5px solid rgba(99,102,241,0.5)", borderRight: "1.5px solid rgba(99,102,241,0.5)" }} />
      <div className="absolute bottom-3 left-3 w-5 h-5" style={{ borderBottom: "1.5px solid rgba(99,102,241,0.5)", borderLeft: "1.5px solid rgba(99,102,241,0.5)" }} />
      <div className="absolute bottom-3 right-3 w-5 h-5" style={{ borderBottom: "1.5px solid rgba(99,102,241,0.5)", borderRight: "1.5px solid rgba(99,102,241,0.5)" }} />

      {/* Subtle radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 40%, rgba(99,102,241,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Person silhouette */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <svg
          viewBox="0 0 80 96"
          className="w-16 h-20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="40" cy="28" r="18" fill="rgba(99,102,241,0.25)" stroke="rgba(99,102,241,0.4)" strokeWidth="1.5" />
          <path
            d="M8 88 C8 66 18 56 40 56 C62 56 72 66 72 88"
            fill="rgba(99,102,241,0.18)"
            stroke="rgba(99,102,241,0.35)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="flex flex-col items-center gap-1">
          <span
            className="font-mono-code text-xs tracking-[0.18em] uppercase"
            style={{ color: "rgba(129,140,248,0.5)" }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  )
}

import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer
      className="mt-auto"
      style={{ borderTop: "1px solid rgba(99,102,241,0.1)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono-code font-semibold"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "#fff",
                }}
              >
                NM
              </div>
              <span className="font-display font-semibold text-sm" style={{ color: "#e2e8f0" }}>
                Nicolas Marcel
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
              Estudante de Engenharia da Computação no CEUMA TechX, 18 anos, apaixonado por arte, tecnologia e desenvolvimento de jogos.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono-code tracking-[0.15em] uppercase" style={{ color: "#6366f1" }}>
              Navegação
            </h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Início", to: "/" },
                { label: "Projetos", to: "/projetos" },
                { label: "Habilidades", to: "/habilidades" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-left text-sm transition-colors w-fit"
                  style={{ color: "#64748b" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#a5b4fc")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#64748b")}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social / Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono-code tracking-[0.15em] uppercase" style={{ color: "#6366f1" }}>
              Links
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "GitHub", href: "https://github.com/Nelliez18" },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/nicolas-marcel-79646b3ba/" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm transition-colors w-fit"
                  style={{ color: "#64748b" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#a5b4fc")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#64748b")}
                >
                  {link.label}
                </a>
              ))}
              <span className="w-fit text-sm" style={{ color: "#64748b" }}>
                nicolas.marcel.fj@hotmail.com
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(99,102,241,0.08)" }}
        >
          <span className="text-xs font-mono-code" style={{ color: "#334155" }}>
            © 2025 Nicolas Marcel Firme Januário — Engenharia da Computação
          </span>
          <span className="text-xs font-mono-code" style={{ color: "#334155" }}>
            Desenvolvido com React + Vite
          </span>
        </div>
      </div>
    </footer>
  )
}

import { Link, useNavigate } from "react-router-dom"
import Button from "../components/Button"
import Card from "../components/Card"
import { projects } from "../data"

const featured = projects.filter((p) => p.featured)

export default function Home() {
  const navigate = useNavigate()

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="relative min-h-screen flex items-center pt-16 overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(99,102,241,0.05) 1px, transparent 1px), linear-gradient(45deg, rgba(99,102,241,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px, 48px 48px",
        }}
      >
        <div
          className="absolute top-20 right-10 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(109,40,217,0.12) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-20 left-0 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)" }}
        />

        <div className="relative max-w-6xl mx-auto px-6 w-full py-20">
          <div className="max-w-3xl space-y-8">
              <div className="space-y-1">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px flex-shrink-0 w-8" style={{ background: "rgba(99,102,241,0.6)" }} />
                  <span
                    className="font-mono-code text-xs tracking-[0.2em] uppercase"
                    style={{ color: "#6366f1" }}
                  >
                    Engenharia da Computação · CEUMA TechX
                  </span>
                </div>
                <h1
                  className="text-5xl lg:text-[4.5rem] font-display font-bold leading-none tracking-tight"
                  style={{ color: "#f1f5f9" }}
                >
                  Nicolas Marcel
                </h1>
                <h1
                  className="text-4xl lg:text-[3rem] font-display font-bold leading-none tracking-tight"
                  style={{
                    background: "linear-gradient(90deg, #818cf8 0%, #a78bfa 60%, #c4b5fd 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Firme Januário
                </h1>
                <p className="mt-4 text-lg font-light" style={{ color: "#64748b" }}>
                  18 anos · Futuro Game Dev · Ipatinga → São Luís
                </p>
              </div>

              <p className="text-base leading-relaxed max-w-md" style={{ color: "#94a3b8" }}>
                Estudante de Engenharia da Computação no 2º período do CEUMA TechX, com interesse em arte, programação e tecnologia. Membro da Liga Acadêmica de Games (LAG) e apaixonado pelo universo do desenvolvimento de jogos.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Button onClick={() => navigate("/projetos")}>
                  Ver Projetos
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate("/habilidades")}
                >
                  Habilidades
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-6" style={{ borderTop: "1px solid rgba(99,102,241,0.12)" }}>
                {[
                  { value: "2", label: "Projetos" },
                  { value: "2º", label: "Período" },
                  { value: "LAG", label: "Membro" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-display font-bold leading-none" style={{ color: "#f1f5f9" }}>
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs font-mono-code tracking-wider uppercase" style={{ color: "#475569" }}>
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
          </div>
        </div>
      </section>

      {/* ── Projetos em Destaque ── */}
      <section className="py-24" style={{ borderTop: "1px solid rgba(99,102,241,0.1)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="font-mono-code text-xs tracking-[0.2em] uppercase mb-2" style={{ color: "#6366f1" }}>
                Portfólio
              </p>
              <h2 className="text-3xl font-display font-bold" style={{ color: "#f1f5f9" }}>
                Projetos em Destaque
              </h2>
            </div>
            <Link
              to="/projetos"
              className="text-sm font-medium transition-colors hidden sm:block"
              style={{ color: "#6366f1" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#a5b4fc")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#6366f1")}
            >
              Todos os projetos →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((project, i) => (
              <Link
                key={project.id}
                to={`/projeto/${project.id}`}
                className="group text-left"
              >
                <Card className="h-full p-6 transition-all group-hover:-translate-y-1 group-hover:border-indigo-500/40 group-hover:shadow-[0_16px_40px_rgba(99,102,241,0.08)]">
                <div className="flex items-start justify-between mb-4">
                  <span className="font-mono-code text-xs" style={{ color: "rgba(99,102,241,0.4)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="text-xs font-mono-code px-2 py-0.5 rounded"
                    style={{
                      color: "#a78bfa",
                      background: "rgba(167,139,250,0.12)",
                      border: "1px solid rgba(167,139,250,0.22)",
                    }}
                  >
                    {project.group}
                  </span>
                </div>
                <h3 className="text-base font-display font-semibold mb-2" style={{ color: "#e2e8f0" }}>
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed line-clamp-2 mb-5" style={{ color: "#64748b" }}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono-code rounded"
                      style={{
                        background: "rgba(99,102,241,0.08)",
                        color: "#818cf8",
                        border: "1px solid rgba(99,102,241,0.15)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sobre mim ── */}
      <section className="py-24" style={{ borderTop: "1px solid rgba(99,102,241,0.1)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl space-y-6">
              <div>
                <p className="font-mono-code text-xs tracking-[0.2em] uppercase mb-3" style={{ color: "#6366f1" }}>
                  Sobre
                </p>
                <h2 className="text-3xl font-display font-bold" style={{ color: "#f1f5f9" }}>
                  De Ipatinga a São Luís
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed" style={{ color: "#94a3b8" }}>
                <p>
                  Nasci em Ipatinga, MG, e me mudei para São Luís do Maranhão, onde cursei o ensino médio. Hoje estou no CEUMA TechX, no 2º período de Engenharia da Computação — uma jornada que já incluiu dois desafios com empresas reais ainda no primeiro período.
                </p>
                <p>
                  Tenho interesse em arte no geral, mas também em programação e tecnologia. Essa combinação me levou a querer me tornar um futuro game developer, e já venho estudando para isso. Também faço parte da Liga Acadêmica de Games (LAG) do CEUMA desde o primeiro período.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  { label: "Curso", value: "Engenharia da Computação · CEUMA TechX" },
                  { label: "Período", value: "2º período (2025)" },
                  { label: "Atividade", value: "Membro da Liga Acadêmica de Games (LAG)" },
                  { label: "Objetivo", value: "Tornar-me desenvolvedor de jogos" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: "#6366f1" }} />
                    <div>
                      <span className="text-xs font-mono-code tracking-wide uppercase mr-2" style={{ color: "#475569" }}>
                        {item.label}:
                      </span>
                      <span className="text-sm" style={{ color: "#cbd5e1" }}>
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        id="contato"
        className="py-20"
        style={{ borderTop: "1px solid rgba(99,102,241,0.1)" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div
            className="relative rounded-3xl px-10 py-14 text-center overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(109,40,217,0.08) 100%)",
              border: "1px solid rgba(99,102,241,0.2)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 60%)" }}
            />
            <p className="relative font-mono-code text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "#6366f1" }}>
              Contato
            </p>
            <h2 className="relative text-3xl font-display font-bold mb-4" style={{ color: "#f1f5f9" }}>
              Vamos Conversar
            </h2>
            <p className="relative text-base max-w-md mx-auto mb-8" style={{ color: "#94a3b8" }}>
              Seja para falar sobre projetos, game dev, tecnologia ou qualquer outra coisa — estou sempre aberto a novas conexões.
            </p>
            <div className="relative flex flex-wrap gap-4 justify-center">
              <a
                href="https://github.com/Nelliez18"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 text-sm font-semibold rounded-xl transition-all inline-block"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #7c3aed)",
                  color: "#fff",
                  boxShadow: "0 4px 24px rgba(99,102,241,0.3)",
                }}
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/nicolas-marcel-79646b3ba/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 text-sm font-semibold rounded-xl transition-all inline-block"
                style={{ border: "1px solid rgba(99,102,241,0.35)", color: "#a5b4fc" }}
              >
                LinkedIn
              </a>
              <a
                href="https://outlook.live.com/mail/0/deeplink/compose?to=nicolas.marcel.fj%40hotmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 text-sm font-semibold rounded-xl transition-all inline-block"
                style={{ border: "1px solid rgba(99,102,241,0.35)", color: "#a5b4fc" }}
              >
                E-mail
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

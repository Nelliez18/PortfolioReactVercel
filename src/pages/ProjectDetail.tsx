import { Link, useNavigate, useParams } from "react-router-dom"
import Button from "../components/Button"
import Card from "../components/Card"
import { projects } from "../data"

const statusColors: Record<string, string> = {
  "Concluído": "#34d399",
  "Em Andamento": "#f59e0b",
  "Pesquisa": "#a78bfa",
}

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="pt-32 text-center">
        <p style={{ color: "#64748b" }}>Projeto não encontrado.</p>
        <Button
          variant="ghost"
          className="mt-4"
          onClick={() => navigate("/projetos")}
        >
          ← Voltar aos projetos
        </Button>
      </div>
    )
  }

  const other = projects.find((p) => p.id !== id)

  return (
    <div className="pt-16">
      {/* Cabeçalho */}
      <section
        className="relative py-16 overflow-hidden"
        style={{
          background: "linear-gradient(180deg, rgba(99,102,241,0.06) 0%, transparent 100%)",
          borderBottom: "1px solid rgba(99,102,241,0.1)",
        }}
      >
        <div
          className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
          style={{ background: "radial-gradient(circle at 100% 0%, rgba(109,40,217,0.1) 0%, transparent 70%)" }}
        />
        <div className="relative max-w-4xl mx-auto px-6">
          <Link
            to="/projetos"
            className="flex items-center gap-2 text-sm mb-8 transition-colors"
            style={{ color: "#64748b" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#a5b4fc")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#64748b")}
          >
            <span>←</span>
            <span>Todos os Projetos</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className="text-xs font-mono-code px-3 py-1 rounded-full"
              style={{
                color: "#a78bfa",
                background: "rgba(167,139,250,0.1)",
                border: "1px solid rgba(167,139,250,0.2)",
              }}
            >
              {project.group}
            </span>
            <div className="flex items-center gap-1.5">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: statusColors[project.status] ?? "#94a3b8" }}
              />
              <span className="text-xs font-mono-code" style={{ color: "#64748b" }}>
                {project.status}
              </span>
            </div>
            <span className="text-xs font-mono-code" style={{ color: "#475569" }}>
              {project.year}
            </span>
          </div>

          <h1 className="text-3xl lg:text-4xl font-display font-bold mb-3" style={{ color: "#f1f5f9" }}>
            {project.title}
          </h1>
          <p className="text-base" style={{ color: "#818cf8" }}>
            {project.subtitle}
          </p>
        </div>
      </section>

      {/* Conteúdo principal */}
      <section className="py-12 max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Coluna principal */}
          <div className="lg:col-span-2 space-y-10">
            {/* Descrição completa */}
            <div>
              <h2 className="text-sm font-mono-code tracking-[0.15em] uppercase mb-5" style={{ color: "#6366f1" }}>
                Conclusão e Resultados
              </h2>
              <div className="space-y-4">
                {project.longDescription.map((para, i) => (
                  <p key={i} className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Destaques */}
            <div>
              <h2 className="text-sm font-mono-code tracking-[0.15em] uppercase mb-5" style={{ color: "#6366f1" }}>
                Principais Resultados
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.highlights.map((highlight, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl"
                    style={{
                      background: "rgba(99,102,241,0.05)",
                      border: "1px solid rgba(99,102,241,0.1)",
                    }}
                  >
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: "rgba(99,102,241,0.15)" }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#6366f1" }} />
                    </div>
                    <span className="text-sm" style={{ color: "#cbd5e1" }}>
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tecnologias */}
            <div>
              <h2 className="text-sm font-mono-code tracking-[0.15em] uppercase mb-5" style={{ color: "#6366f1" }}>
                Tecnologias & Abordagens
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-sm font-mono-code rounded-lg"
                    style={{
                      background: "rgba(99,102,241,0.1)",
                      color: "#a5b4fc",
                      border: "1px solid rgba(99,102,241,0.2)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Barra lateral */}
          <div className="space-y-6">
            {/* Detalhes */}
            <Card className="p-5">
              <h3 className="text-xs font-mono-code tracking-[0.15em] uppercase mb-4" style={{ color: "#6366f1" }}>
                Detalhes
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Ano", value: project.year },
                  { label: "Status", value: project.status },
                  { label: "Grupo", value: project.group },
                  { label: "Período", value: "1º Período · CEUMA TechX" },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <span className="text-xs" style={{ color: "#475569" }}>
                      {item.label}
                    </span>
                    <span className="text-xs font-mono-code" style={{ color: "#94a3b8" }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Minha participação */}
            <Card className="p-5">
              <h3 className="text-xs font-mono-code tracking-[0.15em] uppercase mb-4" style={{ color: "#6366f1" }}>
                Minha Participação
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
                Participei como integrante do grupo, contribuindo com análise de requisitos, elaboração da proposta de solução e desenvolvimento da documentação do projeto.
              </p>
            </Card>

            {/* Outro projeto */}
            {other && (
              <Card className="p-5">
                <h3 className="text-xs font-mono-code tracking-[0.15em] uppercase mb-4" style={{ color: "#6366f1" }}>
                  Outro Projeto
                </h3>
                <Link
                  to={`/projeto/${other.id}`}
                  className="block w-full rounded-xl border border-indigo-500/10 bg-indigo-500/[0.04] p-3 text-left transition-all hover:border-indigo-500/30 hover:bg-indigo-500/[0.08]"
                >
                  <p className="text-sm font-medium mb-0.5" style={{ color: "#cbd5e1" }}>
                    {other.title}
                  </p>
                  <p className="text-xs" style={{ color: "#475569" }}>
                    {other.group}
                  </p>
                </Link>
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

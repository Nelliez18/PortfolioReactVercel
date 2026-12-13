import { Link } from "react-router-dom"
import Button from "../components/Button"
import Card from "../components/Card"
import { projects } from "../data"
import useGitHubRepositories from "../hooks/useGitHubRepositories"

const statusColors: Record<string, string> = {
  "Concluído": "#34d399",
  "Em Andamento": "#f59e0b",
  "Pesquisa": "#a78bfa",
}

export default function Projects() {
  const { repositories, loading, error, retry } = useGitHubRepositories()

  return (
    <div className="pt-16">
      {/* Cabeçalho */}
      <section
        className="relative py-20 overflow-hidden"
        style={{
          background: "linear-gradient(180deg, rgba(99,102,241,0.05) 0%, transparent 100%)",
          borderBottom: "1px solid rgba(99,102,241,0.1)",
        }}
      >
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(109,40,217,0.08) 0%, transparent 70%)" }}
        />
        <div className="relative max-w-6xl mx-auto px-6">
          <p className="font-mono-code text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "#6366f1" }}>
            Portfólio
          </p>
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4" style={{ color: "#f1f5f9" }}>
            Projetos
          </h1>
          <p className="text-base max-w-lg" style={{ color: "#64748b" }}>
            Desafios com empresas reais desenvolvidos ao longo do 1º período de Engenharia da Computação no CEUMA TechX. Cada projeto envolveu análise de necessidades, proposta de solução e desenvolvimento em grupo.
          </p>
        </div>
      </section>

      {/* Lista de projetos */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projeto/${project.id}`}
              className="group text-left"
            >
              <Card className="flex h-full flex-col overflow-hidden transition-all group-hover:-translate-y-1 group-hover:border-indigo-500/35 group-hover:shadow-[0_20px_48px_rgba(99,102,241,0.1)]">
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-xs font-mono-code px-2.5 py-1 rounded-full"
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
                    <span className="text-xs font-mono-code" style={{ color: "#475569" }}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-display font-semibold mb-1.5" style={{ color: "#e2e8f0" }}>
                  {project.title}
                </h3>
                <p className="text-sm mb-2" style={{ color: "#6366f1" }}>
                  {project.subtitle}
                </p>
                <p className="text-sm leading-relaxed line-clamp-3 mb-5 flex-1" style={{ color: "#64748b" }}>
                  {project.description}
                </p>

                {/* Destaques rápidos */}
                <div className="space-y-1.5 mb-5">
                  {project.highlights.slice(0, 2).map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: "#6366f1" }} />
                      <span className="text-xs" style={{ color: "#64748b" }}>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono-code rounded"
                      style={{
                        background: "rgba(99,102,241,0.07)",
                        color: "#818cf8",
                        border: "1px solid rgba(99,102,241,0.12)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="mt-5 pt-4 flex items-center justify-between"
                  style={{ borderTop: "1px solid rgba(99,102,241,0.08)" }}
                >
                  <span className="text-xs font-mono-code" style={{ color: "#475569" }}>
                    {project.year}
                  </span>
                  <span className="text-xs font-medium" style={{ color: "#6366f1" }}>
                    Ver detalhes →
                  </span>
                </div>
              </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="border-t border-indigo-500/10 py-20"
        aria-labelledby="github-repositories"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-indigo-500 font-mono-code">
                Código público
              </p>
              <h2
                id="github-repositories"
                className="text-3xl font-bold text-slate-100 font-display"
              >
                Repositórios no GitHub
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-500">
                Projetos e estudos publicados diretamente no perfil de Nicolas.
              </p>
            </div>
            <a
              href="https://github.com/Nelliez18"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300"
            >
              Ver perfil completo →
            </a>
          </div>

          {loading && (
            <div
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
              aria-label="Carregando repositórios"
            >
              {Array.from({ length: 3 }).map((_, index) => (
                <Card key={index} className="h-52 animate-pulse p-6">
                  <div className="h-4 w-2/3 rounded bg-indigo-500/15" />
                  <div className="mt-5 h-3 w-full rounded bg-slate-700/40" />
                  <div className="mt-2 h-3 w-4/5 rounded bg-slate-700/40" />
                </Card>
              ))}
            </div>
          )}

          {error && !loading && (
            <Card className="p-8 text-center">
              <p className="text-sm text-slate-400">{error}</p>
              <Button
                variant="secondary"
                className="mt-5"
                onClick={retry}
              >
                Tentar novamente
              </Button>
            </Card>
          )}

          {!loading && !error && repositories.length === 0 && (
            <Card className="p-8 text-center text-sm text-slate-400">
              Nenhum repositório público encontrado no momento.
            </Card>
          )}

          {!loading && !error && repositories.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {repositories.map((repository) => (
                <a
                  key={repository.id}
                  href={repository.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card className="flex h-full min-h-52 flex-col p-6 transition-all group-hover:-translate-y-1 group-hover:border-indigo-500/40 group-hover:shadow-[0_16px_40px_rgba(99,102,241,0.08)]">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="break-all text-base font-semibold text-slate-200 font-display">
                        {repository.name}
                      </h3>
                      <span className="shrink-0 text-xs text-slate-500 font-mono-code">
                        {repository.stargazers_count} estrelas
                      </span>
                    </div>
                    <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-500">
                      {repository.description ?? "Repositório público de estudos e desenvolvimento."}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-indigo-500/10 pt-4 text-xs font-mono-code">
                      <span className="text-indigo-400">
                        {repository.language ?? "Código"}
                      </span>
                      <span className="text-slate-600">
                        Atualizado em{" "}
                        {new Intl.DateTimeFormat("pt-BR", {
                          month: "short",
                          year: "numeric",
                        }).format(new Date(repository.updated_at))}
                      </span>
                    </div>
                  </Card>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

import { useEffect, useState } from "react"
import Card from "../components/Card"
import { skillCategories, techIcons } from "../data"

function SkillBar({ name, level, note, animate }: { name: string; level: number; note?: string; animate: boolean }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium" style={{ color: "#cbd5e1" }}>
            {name}
          </span>
          {note && (
            <span
              className="text-xs font-mono-code px-1.5 py-0.5 rounded"
              style={{
                background: "rgba(99,102,241,0.12)",
                color: "#818cf8",
                border: "1px solid rgba(99,102,241,0.2)",
              }}
            >
              {note}
            </span>
          )}
        </div>
        <span className="text-xs font-mono-code" style={{ color: "#6366f1" }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(99,102,241,0.1)" }}>
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: animate ? `${level}%` : "0%",
            background: `linear-gradient(90deg, #6366f1 0%, #a78bfa ${Math.min(level + 20, 100)}%)`,
            boxShadow: "0 0 8px rgba(99,102,241,0.4)",
            transitionDelay: "100ms",
          }}
        />
      </div>
    </div>
  )
}

const learningItems = [
  { name: "Python", status: "Aprendendo", icon: "🐍", desc: "Lógica e fundamentos" },
  { name: "Lua / Luau", status: "Estudando", icon: "🌙", desc: "Principal foco em game dev" },
  { name: "Game Design", status: "Explorando", icon: "🎲", desc: "Mecânicas e narrativa" },
]

export default function Skills() {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 200)
    return () => clearTimeout(timer)
  }, [])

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
          className="absolute top-0 left-1/2 w-96 h-96 pointer-events-none"
          style={{
            transform: "translateX(-50%)",
            background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6">
          <p className="font-mono-code text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "#6366f1" }}>
            Stack
          </p>
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4" style={{ color: "#f1f5f9" }}>
            Habilidades & Tecnologias
          </h1>
          <p className="text-base max-w-lg" style={{ color: "#64748b" }}>
            No início da jornada no 2º período de Engenharia da Computação, com foco em programação, análise de sistemas e desenvolvimento de jogos.
          </p>
        </div>
      </section>

      {/* Área de interesse */}
      <section className="py-12 max-w-6xl mx-auto px-6" style={{ borderBottom: "1px solid rgba(99,102,241,0.08)" }}>
        <div className="flex flex-wrap gap-3">
          {techIcons.map((tech) => (
            <div
              key={tech.name}
              className="px-4 py-2 rounded-full text-sm font-mono-code"
              style={{
                background: "rgba(99,102,241,0.07)",
                border: `1px solid ${tech.color}28`,
                color: tech.color,
              }}
            >
              {tech.name}
            </div>
          ))}
        </div>
      </section>

      {/* Habilidades atuais */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <p className="font-mono-code text-xs tracking-[0.2em] uppercase mb-10" style={{ color: "#6366f1" }}>
          Proficiência Atual
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat) => (
            <Card
              key={cat.label}
              className="p-6"
            >
              <div className="mb-6">
                <h3 className="text-base font-display font-semibold" style={{ color: "#e2e8f0" }}>
                  {cat.label}
                </h3>
                <p className="text-xs mt-0.5" style={{ color: "#475569" }}>
                  {cat.description}
                </p>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    note={skill.note}
                    animate={animate}
                  />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Aprendendo & Explorando */}
      <section className="py-16 max-w-6xl mx-auto px-6" style={{ borderTop: "1px solid rgba(99,102,241,0.08)" }}>
        <div className="mb-10">
          <p className="font-mono-code text-xs tracking-[0.2em] uppercase mb-3" style={{ color: "#6366f1" }}>
            Em Progresso
          </p>
          <h2 className="text-2xl font-display font-bold" style={{ color: "#f1f5f9" }}>
            Aprendendo & Explorando
          </h2>
          <p className="mt-2 text-sm" style={{ color: "#64748b" }}>
            Estudando para construir a base necessária para me tornar game developer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {learningItems.map((item) => (
            <div
              key={item.name}
              className="p-5 rounded-2xl"
              style={{
                background: "rgba(99,102,241,0.05)",
                border: "1px solid rgba(99,102,241,0.12)",
              }}
            >
              <div className="text-xl mb-3" aria-hidden="true">
                {item.icon}
              </div>
              <p className="text-sm font-semibold mb-0.5" style={{ color: "#e2e8f0" }}>
                {item.name}
              </p>
              <p className="text-xs mb-2" style={{ color: "#64748b" }}>
                {item.desc}
              </p>
              <span
                className="text-xs font-mono-code px-2 py-0.5 rounded"
                style={{
                  background: "rgba(99,102,241,0.1)",
                  color: "#818cf8",
                  border: "1px solid rgba(99,102,241,0.2)",
                }}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Formação + Atividades */}
      <section className="py-16 max-w-6xl mx-auto px-6" style={{ borderTop: "1px solid rgba(99,102,241,0.08)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formação */}
          <div>
            <p className="font-mono-code text-xs tracking-[0.2em] uppercase mb-6" style={{ color: "#6366f1" }}>
              Formação
            </p>
            <div className="space-y-5">
              <div className="relative pl-6" style={{ borderLeft: "2px solid rgba(99,102,241,0.25)" }}>
                <div
                  className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full"
                  style={{ background: "#6366f1" }}
                />
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h3 className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>
                    Engenharia da Computação
                  </h3>
                  <span
                    className="text-xs font-mono-code px-2 py-0.5 rounded"
                    style={{
                      background: "rgba(99,102,241,0.12)",
                      color: "#818cf8",
                      border: "1px solid rgba(99,102,241,0.2)",
                    }}
                  >
                    Cursando
                  </span>
                </div>
                <p className="text-xs mb-3" style={{ color: "#6366f1" }}>
                  CEUMA TechX · São Luís, MA · 2025 – em andamento
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
                  2º período. Ao longo do 1º período, participei de dois desafios com empresas reais (Grupo São Paulo e Trans-Água) e ingressei na Liga Acadêmica de Games do CEUMA.
                </p>
              </div>

              <div className="relative pl-6" style={{ borderLeft: "2px solid rgba(99,102,241,0.1)" }}>
                <div
                  className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full"
                  style={{ background: "#334155" }}
                />
                <h3 className="text-sm font-semibold mb-1" style={{ color: "#94a3b8" }}>
                  Ensino Médio
                </h3>
                <p className="text-xs" style={{ color: "#475569" }}>
                  São Luís, Maranhão · Concluído
                </p>
              </div>
            </div>
          </div>

          {/* Atividades extras */}
          <div>
            <p className="font-mono-code text-xs tracking-[0.2em] uppercase mb-6" style={{ color: "#6366f1" }}>
              Atividades & Interesses
            </p>
            <div className="space-y-3">
              {[
                {
                  icon: "🎮",
                  title: "Liga Acadêmica de Games (LAG)",
                  sub: "CEUMA · Membro desde o 1º período",
                  desc: "Grupo focado em desenvolvimento e cultura de jogos dentro da universidade.",
                },
                {
                  icon: "🎨",
                  title: "Arte & Criatividade",
                  sub: "Interesse pessoal",
                  desc: "Interesse geral em arte como expressão, o que alimenta a paixão por criar mundos e experiências em jogos.",
                },
                {
                  icon: "🕹",
                  title: "Desenvolvimento de Jogos",
                  sub: "Objetivo de carreira",
                  desc: "Estudando Unity, C# e game design para construir a base de uma carreira como game developer.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-xl"
                  style={{
                    background: "rgba(99,102,241,0.04)",
                    border: "1px solid rgba(99,102,241,0.1)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-lg"
                    style={{
                      background: "rgba(99,102,241,0.1)",
                      border: "1px solid rgba(99,102,241,0.15)",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>
                      {item.title}
                    </p>
                    <p className="text-xs mb-1" style={{ color: "#6366f1" }}>
                      {item.sub}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: "#64748b" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

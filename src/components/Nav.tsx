import { useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { useTheme } from "../contexts/ThemeContext"

const links = [
  { label: "Início", to: "/" },
  { label: "Projetos", to: "/projetos" },
  { label: "Habilidades", to: "/habilidades" },
]

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useTheme()

  const isCurrentRoute = (to: string, isActive: boolean) =>
    isActive || (to === "/projetos" && pathname.startsWith("/projeto/"))

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-indigo-500/10 backdrop-blur-xl"
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
        aria-label="Navegação principal"
      >
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2"
          aria-label="Ir para o início"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-semibold text-white shadow-[0_0_12px_rgba(99,102,241,0.4)] transition-transform group-hover:scale-105 font-mono-code">
            NM
          </div>
          <span className="text-sm font-semibold tracking-wide text-slate-200 font-display">
            Nicolas Marcel
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  isCurrentRoute(link.to, isActive)
                    ? "bg-indigo-500/10 text-indigo-300"
                    : "text-slate-400 hover:text-slate-200"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={toggleTheme}
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/20 text-indigo-400 transition-colors hover:bg-indigo-500/10 hover:text-indigo-300"
            aria-label={
              theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
            }
            title={theme === "dark" ? "Tema claro" : "Tema escuro"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
            )}
          </button>

          <a
            href="/#contato"
            className="ml-3 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_16px_rgba(99,102,241,0.25)] transition-shadow hover:shadow-[0_0_24px_rgba(99,102,241,0.45)]"
          >
            Contato
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-indigo-400"
            aria-label={
              theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
            }
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {[0, 1, 2].map((line) => (
              <span
                key={line}
                className="block h-0.5 w-5 rounded-full bg-indigo-400 transition-all"
              />
            ))}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <nav
          className="mobile-menu flex flex-col gap-2 border-t border-indigo-500/10 px-6 py-4 md:hidden"
          aria-label="Navegação móvel"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isCurrentRoute(link.to, isActive)
                    ? "bg-indigo-500/10 text-indigo-300"
                    : "text-slate-400"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href="/#contato"
            className="mt-2 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Contato
          </a>
        </nav>
      )}
    </header>
  )
}

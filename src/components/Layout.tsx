import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import Footer from "./Footer"
import Nav from "./Nav"

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [pathname])

  return (
    <div className="app-shell flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

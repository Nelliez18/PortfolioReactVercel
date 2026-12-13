import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import ProjectDetail from "./pages/ProjectDetail"
import Projects from "./pages/Projects"
import Skills from "./pages/Skills"
import { ThemeProvider } from "./contexts/ThemeContext"

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projetos" element={<Projects />} />
            <Route path="projeto/:id" element={<ProjectDetail />} />
            <Route path="habilidades" element={<Skills />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

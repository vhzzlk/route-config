import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Home } from "./pages/Home"
import { Sobre } from "./pages/Sobre"
import { Contato } from "./pages/Contato"
import { Page404 } from "./pages/Page404"
import { Layout } from "./components/Layout"
import { TransitionProvider } from "./components/TransitionContext"
import "./App.css"

function App() {
  return (
    <BrowserRouter>
      <TransitionProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/contato" element={<Contato />} />
          </Route>
          <Route path="*" element={<Page404 />} />
        </Routes>
      </TransitionProvider>
    </BrowserRouter>
  )
}

export default App

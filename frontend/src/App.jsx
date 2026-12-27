/**
 * App.jsx — Orquestador principal
 * Provider tree: ThemeProvider → BrowserRouter → App UI
 */
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollProgress from "./components/ui/ScrollProgress";
import StackStrip from "./components/ui/StackStrip";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Process from "./components/sections/Process";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Certifications from "./components/sections/Certifications";
import Timeline from "./components/sections/Timeline";
import Contact from "./components/sections/Contact";
import "./index.css";

/** Página principal — portafolio público */
function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <StackStrip />
      <About />
      <Process />
      <Skills />
      <Projects />
      <Certifications />
      <Timeline />
      <Contact />
    </main>
  );
}

/** Página 404 */
function NotFound() {
  return (
    <main id="main" className="not-found" tabIndex={-1}>
      <div className="container not-found__inner">
        <span className="mono not-found__code">Error 404</span>
        <h1>Esta página <em className="serif">no existe.</em></h1>
        <p>Puede que el enlace haya cambiado o que nunca haya estado aquí.</p>
        <a href="/" className="btn btn-primary">Volver al inicio</a>
      </div>
    </main>
  );
}

/** Root con providers */
export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <a className="skip-link" href="#main">Saltar al contenido</a>
        <ScrollProgress />
        <div className="page-atmosphere" aria-hidden="true" />

        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}

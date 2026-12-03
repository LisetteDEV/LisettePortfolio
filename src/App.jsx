import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import WorkProcess from './components/WorkProcess'
import Projects from './components/Projects'
import FAQ from './components/FAQ'
import ProjectCTA from './components/ProjectCTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollUI from './components/ScrollUI'
import Divider from './components/Divider'
import Chatbot from './components/chatbot/chatbot'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Divider />
      <Services />
      <Divider />
      <WorkProcess />
      <Divider />
      <FAQ />
      <Marquee />
      <Divider />
      <ProjectCTA />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="relative min-h-screen font-sans" style={{ color: 'var(--text)' }}>
        <div className="relative" style={{ zIndex: 1 }}>
          <ScrollUI />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/competences" element={<div className="pt-14"><Skills /></div>} />
              <Route path="/projets" element={<div className="pt-14"><Projects /></div>} />
              <Route path="/contact" element={<div className="pt-14"><Contact /></div>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <Chatbot />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App

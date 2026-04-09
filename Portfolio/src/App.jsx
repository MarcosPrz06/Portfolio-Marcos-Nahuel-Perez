import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const SECTION_IDS = ['inicio', 'sobre-mi', 'habilidades', 'experiencia', 'proyectos', 'contacto']

export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return document.documentElement.classList.contains('dark')
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [dark])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved === 'dark') setDark(true)
      else if (saved === 'light') setDark(false)
      else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setDark(true)
    } catch {
      /* ignore */
    }
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar sectionIds={SECTION_IDS} dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

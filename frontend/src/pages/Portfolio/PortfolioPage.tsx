import { useEffect } from 'react'
import Contact from './Contact'
import Experience from './Experience'
import Hero from './Hero'
import Projects from './Projects'
import Skills from './Skills'
import './portfolio.css'

export default function PortfolioPage() {
  useEffect(() => {
    document.title = 'Chloe Houvardas'
  }, [])

  return (
    <div className="portfolio-page">
      <Hero />
      <main>
        <Projects />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </div>
  )
}

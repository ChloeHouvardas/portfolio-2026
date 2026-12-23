import { useEffect } from 'react'
import Contact from './Contact'
import Experience from './Experience'
import Hero from './Hero'
import MoreAboutMe from './MoreAboutMe'
import Projects from './Projects'
import Skills from './Skills'
import './portfolio.css'

export default function PortfolioPage() {
  useEffect(() => {
    document.title = 'Chloe Houvardas'
    // This page loads lazily, so on a link like /#contact the browser looked
    // for the section before it existed. Go there now that it does.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="portfolio-page">
      <Hero />
      <main>
        <Projects />
        <Experience />
        <MoreAboutMe />
        <Skills />
      </main>
      <Contact />
    </div>
  )
}

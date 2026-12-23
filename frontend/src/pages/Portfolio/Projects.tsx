import { useState } from 'react'
import { ART } from './art'
import ProjectDialog from './ProjectDialog'
import { FEATURED, MORE, type Project } from './projectData'

function Card({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <li className="portfolio-project">
      <div className="portfolio-project-picture" data-empty={!p.cover}>
        {p.cover && (
          <img
            className="portfolio-project-cover"
            src={p.cover}
            alt=""
            loading="lazy"
            style={{ objectPosition: p.coverAt }}
          />
        )}
        <img className="portfolio-project-leaf" src={ART[p.leaf]} alt="" loading="lazy" />
      </div>
      <h3>
        <button type="button" aria-haspopup="dialog" onClick={onOpen}>
          {p.name}
        </button>
      </h3>
      <p>{p.blurb}</p>
      <p className="portfolio-red">{p.result}</p>
    </li>
  )
}

export default function Projects() {
  const [showMore, setShowMore] = useState(false)
  const [open, setOpen] = useState<Project | null>(null)
  const shown = showMore ? [...FEATURED, ...MORE] : FEATURED

  return (
    <section id="projects" className="portfolio-projects" aria-labelledby="projects-title">
      <img className="portfolio-branch" src={ART.branch} alt="" />
      <div className="portfolio-column">
        <h2 id="projects-title">Projects</h2>
        <ul id="project-list" className="portfolio-project-list">
          {shown.map((p) => (
            <Card key={p.id} project={p} onOpen={() => setOpen(p)} />
          ))}
        </ul>
        <button
          type="button"
          className="portfolio-text-button"
          aria-expanded={showMore}
          aria-controls="project-list"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? 'Show fewer projects' : `Show ${MORE.length} more projects`}
        </button>
      </div>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}

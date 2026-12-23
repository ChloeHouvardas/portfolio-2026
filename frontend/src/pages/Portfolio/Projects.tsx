import { useState, type CSSProperties } from 'react'
import { ART } from './art'
import ProjectDialog from './ProjectDialog'
import { FEATURED, MORE, type Project } from './projectData'

const ALL = [...FEATURED, ...MORE]

// Each card drifts on its own slow loop. Fixed values, not random ones, so the
// page looks the same on every visit; the lengths are coprime so neighbours
// never fall into step.
const SECONDS = [9, 11, 8, 12, 10, 13, 7]
const DRIFT_X = [10, -12, 8, -6, 14, -10, 6, -14, 12, -8, 9]
const DRIFT_Y = [-14, -10, -16, -12, -9, -15, -11, -13]
const SPIN = [1.4, -1.2, 0.9, -1.6, 1.1, -0.8, 1.7, -1.3, 0.7]

const drift = (i: number): CSSProperties =>
  ({
    '--seconds': `${SECONDS[i % SECONDS.length]}s`,
    '--delay': `${-((i * 2.3) % 9).toFixed(1)}s`,
    '--dx': `${DRIFT_X[i % DRIFT_X.length]}px`,
    '--dy': `${DRIFT_Y[i % DRIFT_Y.length]}px`,
    '--spin': `${SPIN[i % SPIN.length]}deg`,
  }) as CSSProperties

function Card({ project: p, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <li className="portfolio-project" style={drift(index)}>
      <div className="portfolio-project-float">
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
      </div>
    </li>
  )
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section id="projects" className="portfolio-projects" aria-labelledby="projects-title">
      <img className="portfolio-branch" src={ART.branch} alt="" />
      <div className="portfolio-column">
        <h2 id="projects-title">Projects</h2>
        <ul id="project-list" className="portfolio-project-list">
          {ALL.map((p, i) => (
            <Card key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </ul>
      </div>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}

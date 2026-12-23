import { Fragment, type CSSProperties } from 'react'
import { ART, type ArtName } from './art'
import { SKILLS } from './content'

// Fixed offsets rather than random ones, so the words land in the same place
// on every visit. Lengths are coprime, which keeps the pattern from repeating.
const TILTS = [-7, 5, -4, 8, -9, 6, -5]
const DRIFTS = [6, -16, 14, -6, 20, -12, 10, -20, 2, 16, -10]
const LEAVES: ArtName[] = [
  'small-leaf-1', 'small-leaf-2', 'feather-4', 'small-leaf-3', 'berries', 'leaf-3', 'leaf-1',
  'small-leaf-2', 'leaf-2',
]

const blown = (i: number): CSSProperties =>
  ({
    '--tilt': `${TILTS[i % TILTS.length]}deg`,
    '--drift': `${DRIFTS[i % DRIFTS.length]}px`,
  }) as CSSProperties

export default function Skills() {
  return (
    <section id="skills" className="portfolio-skills" aria-labelledby="skills-title">
      <div className="portfolio-column">
        <h2 id="skills-title">Skills</h2>
        <ul className="portfolio-wind">
          {SKILLS.map((skill, i) => (
            <Fragment key={skill}>
              <li style={blown(i)}>{skill}</li>
              {i % 3 === 1 && (
                <li aria-hidden="true" className="portfolio-wind-leaf" style={blown(i * 3 + 2)}>
                  <img
                    src={ART[LEAVES[((i - 1) / 3) % LEAVES.length]]}
                    alt=""
                    loading="lazy"
                    style={{ rotate: `${(i * 47) % 100 - 50}deg` }}
                  />
                </li>
              )}
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  )
}

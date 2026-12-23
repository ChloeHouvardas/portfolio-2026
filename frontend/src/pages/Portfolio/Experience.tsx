import { ART, type ArtName } from './art'
import { JOBS, logoFor } from './content'

/** Hangs in a logo's place until the logo file is added. */
const STAND_INS: ArtName[] = ['leaf-4', 'leaf-1', 'leaf-3', 'leaf-2', 'small-leaf-3']

export default function Experience() {
  return (
    <section id="experience" className="portfolio-experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Where I’ve perched</h2>
      <div className="portfolio-perch">
        <img className="portfolio-branch portfolio-branch--flip" src={ART.branch} alt="" />
        <ul className="portfolio-jobs">
          {JOBS.map((job, i) => {
            const logo = logoFor(job.id)
            return (
              <li key={job.id}>
                <div className="portfolio-hanger">
                  <img
                    className={logo ? 'portfolio-logo' : 'portfolio-logo portfolio-logo--leaf'}
                    src={logo ?? ART[STAND_INS[i % STAND_INS.length]]}
                    alt=""
                    // Not lazy: a logo arriving late would shove everything
                    // below it down in Safari, which has no scroll anchoring.
                    decoding="async"
                  />
                </div>
                <div>
                  <h3>{job.company}</h3>
                  <p className="portfolio-red">
                    {job.role}
                    <br />
                    {job.when}
                  </p>
                  <p>{job.detail}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

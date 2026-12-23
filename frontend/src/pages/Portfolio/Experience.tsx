import { useState } from 'react'
import { ART, type ArtName } from './art'
import {
  ARTICLES,
  CLUBS,
  EARLIER_JOBS,
  FUN_FACTS,
  JOBS,
  logoFor,
  SCHOOLS,
  type Entry,
} from './content'

/** Hangs in a logo's place until the logo file is added. */
const STAND_INS: ArtName[] = ['leaf-4', 'leaf-1', 'leaf-3', 'leaf-2', 'small-leaf-3']

function EntryItem({ entry: e, logo }: { entry: Entry; logo?: string }) {
  return (
    <li>
      {logo && <img className="portfolio-school-logo" src={logo} alt="" loading="lazy" />}
      <strong>{e.title}</strong>
      <span>{e.place}</span>
      <span className="portfolio-red">{e.when}</span>
      {e.detail && <span>{e.detail}</span>}
    </li>
  )
}

function MoreAboutMe() {
  return (
    <div id="more-about-me" className="portfolio-more">
      <section aria-labelledby="more-school">
        <h3 id="more-school">Education</h3>
        <ul>
          {SCHOOLS.map((s) => (
            <EntryItem key={s.place} entry={s} logo={s.logo} />
          ))}
        </ul>
        <h3>Fun facts</h3>
        <ul>
          {FUN_FACTS.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="more-clubs">
        <h3 id="more-clubs">Outside class</h3>
        <ul>
          {CLUBS.map((c) => (
            <EntryItem key={c.place + c.title} entry={c} />
          ))}
        </ul>
      </section>
      <section aria-labelledby="more-earlier">
        <h3 id="more-earlier">Earlier jobs</h3>
        <ul>
          {EARLIER_JOBS.map((j) => (
            <EntryItem key={j.place + j.when} entry={j} />
          ))}
        </ul>
        <h3>Articles I’m in</h3>
        <ul>
          {ARTICLES.map((a) => (
            <li key={a.href}>
              <a href={a.href} target="_blank" rel="noreferrer noopener">
                {a.title}
              </a>
              <span>{a.source}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default function Experience() {
  const [showMore, setShowMore] = useState(false)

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
      <div className="portfolio-column">
        <button
          type="button"
          className="portfolio-text-button"
          aria-expanded={showMore}
          aria-controls="more-about-me"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? 'Show less' : 'School, clubs and more about me'}
        </button>
        {showMore && <MoreAboutMe />}
      </div>
    </section>
  )
}

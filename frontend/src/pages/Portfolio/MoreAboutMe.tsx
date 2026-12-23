import { ART, type ArtName } from './art'
import {
  ARTICLES,
  CLUBS,
  EARLIER_JOBS,
  FUN_FACTS,
  pictureFor,
  SCHOOLS,
  type Article,
  type Entry,
} from './content'

/** Pins the clippings, in order. */
const PINS: ArtName[] = ['leaf-4', 'leaf-1', 'feather-1', 'leaf-3', 'leaf-2']

function Entries({ entries }: { entries: Entry[] }) {
  return (
    <ul className="portfolio-entries">
      {entries.map((e) => (
        <li key={e.place + e.when}>
          {e.logo && <img src={e.logo} alt="" loading="lazy" />}
          <div>
            <p className="portfolio-entry-line">
              <strong>{e.place}</strong>
              <span className="portfolio-red">{e.when}</span>
            </p>
            <p className="portfolio-quiet">{e.role}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

function Clipping({ article: a, pin }: { article: Article; pin: ArtName }) {
  const picture = pictureFor(a.id)
  return (
    <li>
      <a href={a.href} target="_blank" rel="noreferrer noopener">
        <span className="portfolio-clipping-picture" data-empty={!picture}>
          <img src={picture ?? ART['leaf-4']} alt="" loading="lazy" />
        </span>
        <img className="portfolio-clipping-pin" src={ART[pin]} alt="" loading="lazy" />
        <strong>{a.title}</strong>
        <span className="portfolio-quiet">{a.source}</span>
      </a>
    </li>
  )
}

export default function MoreAboutMe() {
  return (
    <section id="more" className="portfolio-more" aria-labelledby="more-title">
      <div className="portfolio-column portfolio-more-grid">
        <div className="portfolio-more-intro">
          <h2 id="more-title">
            More <br />
            about me
          </h2>
          <ul aria-label="Fun facts">
            {FUN_FACTS.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <img src={ART['maple-branch']} alt="" loading="lazy" />
        </div>
        <div className="portfolio-more-stack">
          <div>
            <h3>Education</h3>
            <Entries entries={SCHOOLS} />
          </div>
          <div>
            <h3>Earlier jobs</h3>
            <Entries entries={EARLIER_JOBS} />
          </div>
        </div>
        <div>
          <h3>Clubs</h3>
          <Entries entries={CLUBS} />
        </div>
        <div className="portfolio-more-articles">
          <h3>Articles I’m in</h3>
          <ul className="portfolio-clippings">
            {ARTICLES.map((a, i) => (
              <Clipping key={a.id} article={a} pin={PINS[i % PINS.length]} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

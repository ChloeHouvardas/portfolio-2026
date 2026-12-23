import type { CSSProperties } from 'react'
import { ART } from './art'
import { LEAF_PILE } from './collage'
import EmailButton from './EmailButton'

export default function Contact() {
  return (
    <footer id="contact" className="portfolio-contact" aria-labelledby="contact-title">
      <div className="portfolio-column">
        <h2 id="contact-title">Come say hello</h2>
        <ul>
          <li>
            <EmailButton />
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/chloe-houvardas/"
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/ChloeHouvardas" target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <div className="portfolio-pile">
        <img className="portfolio-pile-bird" src={ART.cardinal} alt="" loading="lazy" />
        {LEAF_PILE.map((leaf, i) => (
          <img
            key={i}
            className="portfolio-pile-leaf"
            src={ART[leaf.art]}
            alt=""
            loading="lazy"
            style={
              {
                '--left': `${leaf.left}%`,
                '--bottom': leaf.bottom,
                '--w': leaf.width,
                rotate: `${leaf.rotate}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </footer>
  )
}

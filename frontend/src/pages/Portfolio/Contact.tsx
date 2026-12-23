import type { CSSProperties } from 'react'
import { ART, type ArtName } from './art'
import { LEAF_PILE } from './collage'
import EmailButton from './EmailButton'

/** Leaves drawn in front of the cardinal's feet, in % of the bird's box. */
const TUFT: { art: ArtName; left: number; bottom: number; width: number; rotate: number }[] = [
  { art: 'leaf-2', left: 8, bottom: -22, width: 42, rotate: -28 },
  { art: 'small-leaf-1', left: 36, bottom: -26, width: 40, rotate: 14 },
  { art: 'leaf-3', left: 60, bottom: -20, width: 38, rotate: 52 },
]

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
        <div className="portfolio-pile-bird">
          <img src={ART.cardinal} alt="" loading="lazy" />
          {TUFT.map((leaf, i) => (
            <img
              key={i}
              className="portfolio-pile-tuft"
              src={ART[leaf.art]}
              alt=""
              loading="lazy"
              style={
                {
                  '--left': `${leaf.left}%`,
                  '--bottom': `${leaf.bottom}%`,
                  '--w': `${leaf.width}%`,
                  '--turn': `${leaf.rotate}deg`,
                } as CSSProperties
              }
            />
          ))}
        </div>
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

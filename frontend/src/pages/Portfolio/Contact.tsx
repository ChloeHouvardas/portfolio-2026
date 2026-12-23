import type { CSSProperties } from 'react'
import { ART, type ArtName } from './art'
import { LEAF_PILE } from './collage'
import { GitHubIcon, LinkedInIcon } from './ContactIcons'
import EmailButton from './EmailButton'
import { useHop } from './useHop'

/** Leaves drawn in front of the cardinal's feet, in % of the bird's box. */
const TUFT: { art: ArtName; left: number; bottom: number; width: number; rotate: number }[] = [
  { art: 'leaf-2', left: 8, bottom: -22, width: 42, rotate: -28 },
  { art: 'small-leaf-1', left: 36, bottom: -26, width: 40, rotate: 14 },
  { art: 'leaf-3', left: 60, bottom: -20, width: 38, rotate: 52 },
]

export default function Contact() {
  const hop = useHop()

  return (
    <footer id="contact" className="portfolio-contact" aria-labelledby="contact-title">
      <div className="portfolio-column">
        <h2 id="contact-title">Come say hello</h2>
        <ul className="portfolio-contact-links">
          <li>
            <EmailButton />
          </li>
          <li>
            <a
              className="portfolio-icon-link"
              href="https://www.linkedin.com/in/chloe-houvardas/"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </li>
          <li>
            <a
              className="portfolio-icon-link"
              href="https://github.com/ChloeHouvardas"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              title="GitHub"
            >
              <GitHubIcon />
            </a>
          </li>
        </ul>
      </div>
      <div className="portfolio-pile">
        {/* Hover with a mouse, or tap on a touch screen, and the cardinal hops
            and sings. Decorative only, so it is hidden from screen readers. */}
        <div className="portfolio-pile-bird portfolio-hopper" aria-hidden="true" {...hop}>
          <img
            className="portfolio-cardinal"
            src={ART.cardinal}
            alt=""
            loading="lazy"
          />
          <span className="portfolio-song">
            ♪
          </span>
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

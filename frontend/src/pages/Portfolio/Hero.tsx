import { useState, type CSSProperties } from 'react'
import { ART } from './art'
import { COLLAGE } from './collage'
import { INTRO } from './content'

const LINKS = [
  ['#projects', 'Projects'],
  ['#experience', 'Experience'],
  ['#skills', 'Skills'],
  ['#contact', 'Contact'],
]

export default function Hero() {
  const [folded, setFolded] = useState(false)

  return (
    <header className="portfolio-hero">
      <nav aria-label="Sections" className="portfolio-nav">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className="portfolio-stage" data-folded={folded}>
        <div className="portfolio-collage">
          {COLLAGE.map((piece, i) => (
            <img
              key={i}
              className={piece.fixed ? 'portfolio-piece portfolio-piece--fixed' : 'portfolio-piece'}
              src={ART[piece.art]}
              alt={piece.alt ?? ''}
              style={
                {
                  '--x': piece.x,
                  '--y': piece.y,
                  '--w': piece.width,
                  '--hinge': piece.hinge,
                  '--tilt': piece.tilt,
                  '--seconds': `${piece.seconds}s`,
                  '--delay': `${piece.delay}s`,
                } as CSSProperties
              }
            />
          ))}
          <h1 className="portfolio-name">
            <span>Chloe</span> <span>Houvardas</span>
          </h1>
        </div>
      </div>
      <p className="portfolio-intro">{INTRO}</p>
      <button type="button" className="portfolio-text-button" onClick={() => setFolded(!folded)}>
        {folded ? 'Unfold it' : 'Fold it up'}
      </button>
    </header>
  )
}

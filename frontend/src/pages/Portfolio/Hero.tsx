import { useState, type CSSProperties } from 'react'
import { ART } from './art'
import { COLLAGE } from './collage'
import { INTRO } from './content'
import { useHop } from './useHop'

const LINKS = [
  ['#projects', 'Projects'],
  ['#experience', 'Experience'],
  ['#skills', 'Skills'],
  ['#contact', 'Contact'],
]

export default function Hero() {
  const [folded, setFolded] = useState(false)
  const hop = useHop()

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
          {COLLAGE.map((piece, i) => {
            const className = piece.fixed ? 'portfolio-piece portfolio-piece--fixed' : 'portfolio-piece'
            const style = {
              '--x': piece.x,
              '--y': piece.y,
              '--w': piece.width,
              '--hinge': piece.hinge,
              '--tilt': piece.tilt,
              '--seconds': `${piece.seconds}s`,
              '--delay': `${piece.delay}s`,
            } as CSSProperties
            // The cardinal unfolds like the rest, then hops inside its piece:
            // the unfold and the hop both need transform, so they get a box each.
            if (piece.art === 'cardinal') {
              return (
                <span
                  key={i}
                  className={`${className} portfolio-hopper portfolio-hopper--hero`}
                  style={style}
                  {...hop}
                >
                  <img
                            className="portfolio-cardinal"
                    src={ART.cardinal}
                    alt={piece.alt ?? ''}
                          />
                  <span className="portfolio-song" aria-hidden="true">
                    ♪
                  </span>
                </span>
              )
            }
            return <img key={i} className={className} src={ART[piece.art]} alt={piece.alt ?? ''} style={style} />
          })}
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

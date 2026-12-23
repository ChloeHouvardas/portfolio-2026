import { useEffect, useRef, useState, type CSSProperties } from 'react'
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

/** Less than this share of the collage on screen and it folds itself away. */
const FOLD_BELOW = 0.35

/**
 * The collage folds up as you scroll down past it and unfolds again when you
 * come back. Reduced motion keeps it open: folding without the animation
 * would only make it blink.
 */
function useFoldOnScroll() {
  const stage = useRef<HTMLDivElement>(null)
  const [folded, setFolded] = useState(false)

  useEffect(() => {
    const el = stage.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const watch = new IntersectionObserver(
      ([entry]) => setFolded(entry.intersectionRatio < FOLD_BELOW),
      { threshold: [0, FOLD_BELOW, 1] },
    )
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  return { stage, folded }
}

export default function Hero() {
  const { stage, folded } = useFoldOnScroll()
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
      <div ref={stage} className="portfolio-stage" data-folded={folded}>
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
    </header>
  )
}

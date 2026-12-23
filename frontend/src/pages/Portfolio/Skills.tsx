import { Fragment, useEffect, useRef, type CSSProperties } from 'react'
import { ART, type ArtName } from './art'
import { SKILLS } from './content'

// Fixed offsets rather than random ones, so the words land in the same place
// on every visit. Lengths are coprime, which keeps the pattern from repeating.
const TILTS = [-7, 5, -4, 8, -9, 6, -5]
const DRIFTS = [6, -16, 14, -6, 20, -12, 10, -20, 2, 16, -10]
const SECONDS = [6, 7.5, 5.5, 8, 6.5, 9, 7]
const BOB_X = [5, -6, 4, -3, 7, -5, 3, -7, 6]
const BOB_Y = [-8, -5, -10, -6, -9, -7, -11, -4]
const LEAVES: ArtName[] = [
  'small-leaf-1', 'small-leaf-2', 'feather-4', 'small-leaf-3', 'berries', 'leaf-3', 'leaf-1',
  'small-leaf-2', 'leaf-2',
]

const blown = (i: number): CSSProperties =>
  ({
    '--tilt': `${TILTS[i % TILTS.length]}deg`,
    '--drift': `${DRIFTS[i % DRIFTS.length]}px`,
    '--seconds': `${SECONDS[i % SECONDS.length]}s`,
    '--delay': `${-((i * 1.7) % 6).toFixed(1)}s`,
    '--bx': `${BOB_X[i % BOB_X.length]}px`,
    '--by': `${BOB_Y[i % BOB_Y.length]}px`,
  }) as CSSProperties

/** How far, in px, the wind reaches from the pointer, and how hard it pushes. */
const REACH = { mouse: 190, touch: 150 }
const PUSH = { mouse: 40, touch: 32 }
/** Within this many px of the pointer a word is pushed less, so it stays put. */
const CALM_CORE = 60
/** A tap scatters the words, then they drift back after this long. */
const SETTLE_MS = 650

/**
 * Words lean away from a mouse that moves among them. Touch screens have no
 * hover, so there a tap or swipe across the words scatters them instead.
 */
function useWind() {
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const ul = list.current
    if (!ul) return
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let settle = 0
    let pending: { x: number; y: number; kind: 'mouse' | 'touch' } | null = null

    // offsetLeft/offsetTop ignore transforms, so these are the resting spots
    // even while a word is mid-drift or already pushed aside.
    const words = () =>
      [...ul.children].map((el) => {
        const li = el as HTMLElement
        return {
          li,
          x: li.offsetLeft + li.offsetWidth / 2,
          y: li.offsetTop + li.offsetHeight / 2,
        }
      })

    const calm = () => {
      for (const li of ul.children) {
        ;(li as HTMLElement).style.removeProperty('--px')
        ;(li as HTMLElement).style.removeProperty('--py')
      }
    }

    const blow = () => {
      frame = 0
      if (!pending) return
      const { x, y, kind } = pending
      const reach = REACH[kind]
      for (const w of words()) {
        const dx = w.x - x
        const dy = w.y - y
        const d = Math.hypot(dx, dy)
        if (d >= reach) {
          w.li.style.removeProperty('--px')
          w.li.style.removeProperty('--py')
          continue
        }
        // Neighbours part around the pointer: the push eases out toward the
        // edge of the reach, and the word right under it stays readable.
        const force = PUSH[kind] * (1 - (d / reach) ** 2) * Math.min(1, d / CALM_CORE)
        const ux = d < 1 ? 0 : dx / d
        const uy = d < 1 ? 0 : dy / d
        w.li.style.setProperty('--px', `${(ux * force).toFixed(1)}px`)
        // Rows sit close together, so words lean more sideways than up/down.
        w.li.style.setProperty('--py', `${(uy * force * 0.55).toFixed(1)}px`)
      }
    }

    const at = (e: PointerEvent, kind: 'mouse' | 'touch') => {
      if (still.matches) return
      const box = ul.getBoundingClientRect()
      pending = { x: e.clientX - box.left, y: e.clientY - box.top, kind }
      if (!frame) frame = requestAnimationFrame(blow)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') at(e, 'mouse')
      else if (e.buttons) at(e, 'touch')
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return
      at(e, 'touch')
      clearTimeout(settle)
      settle = window.setTimeout(calm, SETTLE_MS)
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      pending = null
      calm()
    }

    ul.addEventListener('pointermove', onMove)
    ul.addEventListener('pointerdown', onDown)
    ul.addEventListener('pointerleave', onLeave)
    return () => {
      ul.removeEventListener('pointermove', onMove)
      ul.removeEventListener('pointerdown', onDown)
      ul.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
      clearTimeout(settle)
    }
  }, [])

  return list
}

export default function Skills() {
  const list = useWind()

  return (
    <section id="skills" className="portfolio-skills" aria-labelledby="skills-title">
      <div className="portfolio-column">
        <h2 id="skills-title">Skills</h2>
        <ul ref={list} className="portfolio-wind">
          {SKILLS.map((skill, i) => (
            <Fragment key={skill}>
              <li style={blown(i)}>
                <span>{skill}</span>
              </li>
              {i % 3 === 1 && (
                <li aria-hidden="true" className="portfolio-wind-leaf" style={blown(i * 3 + 2)}>
                  <span>
                    <img
                      src={ART[LEAVES[((i - 1) / 3) % LEAVES.length]]}
                      alt=""
                      loading="lazy"
                      style={{ rotate: `${(i * 47) % 100 - 50}deg` }}
                    />
                  </span>
                </li>
              )}
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  )
}

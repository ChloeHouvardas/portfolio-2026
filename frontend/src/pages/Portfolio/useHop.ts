import { useState, type AnimationEvent, type PointerEvent } from 'react'

/**
 * A cardinal that hops and sings when a mouse comes near, or when it is
 * tapped on a touch screen (which has no hover). Spread the result on the
 * bird's box. The hop runs while data-hopping is true and switches itself
 * off when the bird's animation ends, so the next hover plays it afresh.
 *
 * Nothing is remounted to restart it: a new element under a resting mouse
 * fires pointerenter again, which would make the bird hop forever.
 */
export function useHop() {
  const [hopping, setHopping] = useState(false)
  const start = () => setHopping(true)

  return {
    'data-hopping': hopping,
    onPointerEnter: (e: PointerEvent) => e.pointerType === 'mouse' && start(),
    onPointerDown: (e: PointerEvent) => e.pointerType !== 'mouse' && start(),
    onAnimationEnd: (e: AnimationEvent) => {
      if (e.animationName === 'portfolio-hop') setHopping(false)
    },
  }
}

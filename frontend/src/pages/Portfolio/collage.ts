import type { ArtName } from './art'

// The opening collage: each piece grows out of its own hinge point.
// x, y and width are in units of a 1230-wide stage, so it scales as one.

export interface CollagePiece {
  art: ArtName
  alt?: string
  x: number
  y: number
  width: number
  /** transform-origin the piece unfolds from. */
  hinge: string
  /** Rotation while folded away. */
  tilt: string
  seconds: number
  delay: number
  /** Stays put when the collage folds up. */
  fixed?: boolean
}

export const COLLAGE: CollagePiece[] = [
  { art: 'small-leaf-1', x: 604, y: 44, width: 96, hinge: '100% 60%', tilt: '30deg', seconds: 1.7, delay: 1.4 },
  { art: 'twig', x: 455, y: 8, width: 672, hinge: '0% 20%', tilt: '-20deg', seconds: 1.6, delay: 0.5 },
  { art: 'small-leaf-2', x: 792, y: 84, width: 98, hinge: '50% 70%', tilt: '30deg', seconds: 1.7, delay: 1.2 },
  { art: 'small-leaf-3', x: 994, y: 78, width: 104, hinge: '70% 25%', tilt: '-30deg', seconds: 1.5, delay: 0.9 },
  { art: 'feather-2', x: 262, y: 726, width: 235, hinge: '120% 0%', tilt: '-60deg', seconds: 1.2, delay: 0.2 },
  { art: 'feather-3', x: 214, y: 196, width: 262, hinge: '120% 140%', tilt: '-100deg', seconds: 1.2, delay: 0.3 },
  { art: 'feather-4', x: 128, y: 706, width: 240, hinge: '140% 50%', tilt: '-70deg', seconds: 1.4, delay: 0.4 },
  { art: 'feather-5', x: 352, y: 132, width: 132, hinge: '80% 120%', tilt: '-110deg', seconds: 1.2, delay: 0.4 },
  { art: 'feather-1', x: 488, y: 190, width: 96, hinge: '70% 100%', tilt: '-100deg', seconds: 1.3, delay: 0.4 },
  { art: 'cardinal', alt: 'A male northern cardinal', x: 640, y: 140, width: 372, hinge: '40% 100%', tilt: '-80deg', seconds: 1.6, delay: 0.5 },
  { art: 'maple-branch', x: 120, y: 560, width: 330, hinge: '100% 90%', tilt: '-100deg', seconds: 1.5, delay: 0.5 },
  { art: 'pine-1', x: 88, y: 320, width: 500, hinge: '100% 90%', tilt: '-100deg', seconds: 1.3, delay: 0.4 },
  { art: 'berries', x: 792, y: 690, width: 160, hinge: '0% 50%', tilt: '-150deg', seconds: 1.9, delay: 0.6 },
  { art: 'leaf-1', x: 368, y: 300, width: 270, hinge: '90% 80%', tilt: '-60deg', seconds: 1.1, delay: 0.1 },
  { art: 'leaf-2', x: 620, y: 668, width: 190, hinge: '30% 10%', tilt: '-50deg', seconds: 1.3, delay: 0.2 },
  { art: 'leaf-3', x: 566, y: 440, width: 262, hinge: '10% 80%', tilt: '-40deg', seconds: 1.3, delay: 0.1 },
  { art: 'leaf-4', x: 440, y: 640, width: 220, hinge: '70% 10%', tilt: '-50deg', seconds: 1.2, delay: 0.1 },
  { art: 'maple-sprig', x: 556, y: 232, width: 150, hinge: '50% 100%', tilt: '0deg', seconds: 0, delay: 0, fixed: true },
  { art: 'berry-twig', x: 742, y: 360, width: 510, hinge: '0% 95%', tilt: '-50deg', seconds: 1.3, delay: 0.4 },
  { art: 'pine-2', x: 800, y: 330, width: 420, hinge: '0% 95%', tilt: '30deg', seconds: 1.3, delay: 0.5 },
  { art: 'pine-3', x: 920, y: 590, width: 255, hinge: '0% 20%', tilt: '40deg', seconds: 1.1, delay: 0.85 },
  { art: 'leaf-2', x: 1056, y: 634, width: 170, hinge: '0% 40%', tilt: '60deg', seconds: 1.2, delay: 0.9 },
  { art: 'leaf-1', x: 1010, y: 470, width: 150, hinge: '0% 60%', tilt: '-70deg', seconds: 1.2, delay: 0.7 },
]

/** The leaf pile at the foot of the page, back row first. */
export const LEAF_PILE: { art: ArtName; left: number; bottom: number; width: number; rotate: number }[] = [
  { art: 'leaf-1', left: -4.0, bottom: 37, width: 171, rotate: 32 },
  { art: 'leaf-4', left: 3.7, bottom: 32, width: 136, rotate: 104 },
  { art: 'small-leaf-2', left: 11.4, bottom: 51, width: 142, rotate: 128 },
  { art: 'leaf-2', left: 19.1, bottom: 60, width: 137, rotate: -61 },
  { art: 'berries', left: 26.8, bottom: 33, width: 134, rotate: 52 },
  { art: 'small-leaf-3', left: 34.5, bottom: 32, width: 183, rotate: -47 },
  { art: 'leaf-3', left: 42.2, bottom: 63, width: 141, rotate: 47 },
  { art: 'small-leaf-1', left: 49.8, bottom: 64, width: 137, rotate: -107 },
  { art: 'leaf-1', left: 57.5, bottom: 68, width: 158, rotate: 151 },
  { art: 'leaf-4', left: 65.2, bottom: 31, width: 204, rotate: 125 },
  { art: 'small-leaf-2', left: 72.9, bottom: 53, width: 204, rotate: -145 },
  { art: 'leaf-2', left: 80.6, bottom: 30, width: 158, rotate: 115 },
  { art: 'berries', left: 88.3, bottom: 46, width: 147, rotate: 44 },
  { art: 'leaf-2', left: -0.7, bottom: -3, width: 148, rotate: -110 },
  { art: 'berries', left: 6.0, bottom: -18, width: 203, rotate: 116 },
  { art: 'small-leaf-3', left: 12.7, bottom: -31, width: 153, rotate: 127 },
  { art: 'leaf-3', left: 19.3, bottom: 3, width: 203, rotate: -74 },
  { art: 'small-leaf-1', left: 26.0, bottom: -31, width: 177, rotate: 110 },
  { art: 'leaf-1', left: 32.7, bottom: -1, width: 138, rotate: -140 },
  { art: 'leaf-4', left: 39.3, bottom: -24, width: 209, rotate: 84 },
  { art: 'small-leaf-2', left: 46.0, bottom: -10, width: 198, rotate: -10 },
  { art: 'leaf-2', left: 52.7, bottom: 0, width: 189, rotate: 62 },
  { art: 'berries', left: 59.3, bottom: -18, width: 176, rotate: -43 },
  { art: 'small-leaf-3', left: 66.0, bottom: 7, width: 153, rotate: -46 },
  { art: 'leaf-3', left: 72.7, bottom: -1, width: 140, rotate: -17 },
  { art: 'small-leaf-1', left: 79.3, bottom: -6, width: 197, rotate: 5 },
  { art: 'leaf-1', left: 86.0, bottom: -19, width: 187, rotate: 141 },
  { art: 'leaf-4', left: 92.7, bottom: -30, width: 139, rotate: 92 },
  { art: 'leaf-3', left: -4.0, bottom: -92, width: 183, rotate: 5 },
  { art: 'small-leaf-1', left: 2.2, bottom: -71, width: 149, rotate: 45 },
  { art: 'leaf-1', left: 8.5, bottom: -60, width: 135, rotate: -131 },
  { art: 'leaf-4', left: 14.8, bottom: -66, width: 201, rotate: -10 },
  { art: 'small-leaf-2', left: 21.0, bottom: -58, width: 173, rotate: 9 },
  { art: 'leaf-2', left: 27.2, bottom: -71, width: 206, rotate: 126 },
  { art: 'berries', left: 33.5, bottom: -98, width: 188, rotate: -123 },
  { art: 'small-leaf-3', left: 39.8, bottom: -72, width: 164, rotate: 170 },
  { art: 'leaf-3', left: 46.0, bottom: -99, width: 138, rotate: -12 },
  { art: 'small-leaf-1', left: 52.2, bottom: -59, width: 203, rotate: 58 },
  { art: 'leaf-1', left: 58.5, bottom: -78, width: 166, rotate: 7 },
  { art: 'leaf-4', left: 64.8, bottom: -73, width: 132, rotate: 11 },
  { art: 'small-leaf-2', left: 71.0, bottom: -63, width: 151, rotate: -111 },
  { art: 'leaf-2', left: 77.2, bottom: -99, width: 193, rotate: -59 },
  { art: 'berries', left: 83.5, bottom: -94, width: 166, rotate: -44 },
  { art: 'small-leaf-3', left: 89.8, bottom: -77, width: 180, rotate: 84 },
]

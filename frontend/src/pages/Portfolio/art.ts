// Leaves, branches and feathers are original renders. The cardinal is a photo by
// Courtney Celley, U.S. Fish and Wildlife Service (public domain).
import berries from './art/berries.webp'
import berryTwig from './art/berry-twig.webp'
import cardinal from './art/cardinal.webp'
import feather1 from './art/feather-1.webp'
import feather2 from './art/feather-2.webp'
import feather3 from './art/feather-3.webp'
import feather4 from './art/feather-4.webp'
import feather5 from './art/feather-5.webp'
import leaf1 from './art/leaf-1.webp'
import leaf2 from './art/leaf-2.webp'
import leaf3 from './art/leaf-3.webp'
import leaf4 from './art/leaf-4.webp'
import mapleBranch from './art/maple-branch.webp'
import mapleSprig from './art/maple-sprig.webp'
import pine1 from './art/pine-1.webp'
import pine2 from './art/pine-2.webp'
import pine3 from './art/pine-3.webp'
import smallLeaf1 from './art/small-leaf-1.webp'
import smallLeaf2 from './art/small-leaf-2.webp'
import smallLeaf3 from './art/small-leaf-3.webp'
import twig from './art/twig.webp'
import branch from './art/branch.webp'

export const ART = {
  berries,
  'berry-twig': berryTwig,
  cardinal,
  'feather-1': feather1,
  'feather-2': feather2,
  'feather-3': feather3,
  'feather-4': feather4,
  'feather-5': feather5,
  'leaf-1': leaf1,
  'leaf-2': leaf2,
  'leaf-3': leaf3,
  'leaf-4': leaf4,
  'maple-branch': mapleBranch,
  'maple-sprig': mapleSprig,
  'pine-1': pine1,
  'pine-2': pine2,
  'pine-3': pine3,
  'small-leaf-1': smallLeaf1,
  'small-leaf-2': smallLeaf2,
  'small-leaf-3': smallLeaf3,
  twig,
  branch,
}

export type ArtName = keyof typeof ART

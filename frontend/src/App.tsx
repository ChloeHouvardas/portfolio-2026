import { lazy, Suspense } from 'react'
import { usePathname } from './router'

// Lazy, so the portfolio doesn't load the three.js scene that /clouds needs.
const CloudsPage = lazy(() => import('./pages/Clouds/CloudsPage'))
const PortfolioPage = lazy(() => import('./pages/Portfolio/PortfolioPage'))

/**
 * Shown while the portfolio chunk loads: the page's paper colour and nothing
 * else, so the first thing anyone sees is the real hero unfolding, not a
 * stand-in name that then jumps to it.
 */
function HomeFallback() {
  return <div aria-hidden="true" style={{ position: 'fixed', inset: 0, background: '#e4e4e4' }} />
}

export default function App() {
  const pathname = usePathname()
  if (pathname === '/clouds')
    return (
      <Suspense fallback={null}>
        <CloudsPage />
      </Suspense>
    )
  return (
    <Suspense fallback={<HomeFallback />}>
      <PortfolioPage />
    </Suspense>
  )
}

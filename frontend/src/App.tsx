import { lazy, Suspense } from 'react'
import { usePathname } from './router'

// Lazy, so the portfolio doesn't load the three.js scene that /clouds needs.
const CloudsPage = lazy(() => import('./pages/Clouds/CloudsPage'))
const PortfolioPage = lazy(() => import('./pages/Portfolio/PortfolioPage'))

/** Shown while the portfolio chunk loads, in the same colours as the page. */
function HomeFallback() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        background: '#e4e4e4',
      }}
    >
      <h1
        style={{
          margin: 0,
          color: '#2c1512',
          fontFamily: "'Libre Caslon Text', Georgia, serif",
          fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
        }}
      >
        Chloe Houvardas
      </h1>
    </div>
  )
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

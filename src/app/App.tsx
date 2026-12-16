import { Suspense, lazy } from 'react'

const HomePage = lazy(() =>
  import('../pages/HomePage').then((module) => ({ default: module.HomePage }))
)

const PAGE_FALLBACK = (
  <div className="flex min-h-svh items-center justify-center bg-white">
    <div className="size-8 animate-spin rounded-full border-2 border-slate-200 border-t-pharma-blue" />
  </div>
)

/**
 * Root application shell with Suspense boundary for lazy-loaded pages.
 */
export function App() {
  return (
    <Suspense fallback={PAGE_FALLBACK}>
      <HomePage />
    </Suspense>
  )
}

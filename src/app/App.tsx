import { Suspense, lazy } from 'react'
import { IntroCurtain } from '../components/common/IntroCurtain'

const HomePage = lazy(() =>
  import('../pages/HomePage').then((module) => ({ default: module.HomePage }))
)

const PAGE_FALLBACK = (
  <div className="flex min-h-svh items-center justify-center bg-white">
    <div className="size-8 animate-spin rounded-full border-2 border-slate-200 border-t-pharma-blue" />
  </div>
)

/**
 * Root application shell with intro curtain and Suspense boundary.
 */
export function App() {
  return (
    <>
      <IntroCurtain />
      <Suspense fallback={PAGE_FALLBACK}>
        <HomePage />
      </Suspense>
    </>
  )
}

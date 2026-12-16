import type { ReactNode } from 'react'
import { useLenis } from '../../hooks/useLenis'
import { Header } from './Header'

interface PageLayoutProps {
  children: ReactNode
}

/**
 * Shared page shell providing smooth scrolling, persistent header,
 * and semantic main landmark.
 */
export function PageLayout({ children }: PageLayoutProps) {
  useLenis()

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />
      <main>{children}</main>
    </div>
  )
}

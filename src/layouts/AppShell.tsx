import type { ReactNode } from 'react'
import { Outlet } from 'react-router'
import BottomNav from '../components/BottomNav'

export function MobileFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-md flex-col bg-[#f2f6f5] sm:my-6 sm:min-h-[calc(100%-3rem)] sm:overflow-hidden sm:rounded-[2rem] sm:shadow-xl sm:shadow-brand-900/10">
      {children}
    </div>
  )
}

export function TabLayout() {
  return (
    <MobileFrame>
      <main className="flex-1"><Outlet /></main>
      <BottomNav />
    </MobileFrame>
  )
}

export function PlainLayout() {
  return (
    <MobileFrame>
      <main className="flex flex-1 flex-col"><Outlet /></main>
    </MobileFrame>
  )
}
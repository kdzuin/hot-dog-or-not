import { ViewTransition } from 'react'
import { NavLink, Outlet, ScrollRestoration } from 'react-router'
import { ThemeSwitch } from '@/components/ThemeSwitch'
import { cn } from '@/lib/cn'

const links = [
  { to: '/', label: 'Home' },
  { to: '/details', label: 'Details' },
]

export function Layout() {
  return (
    <div className="mx-auto max-w-4xl px-4">
      <nav className="flex items-center gap-4 border-b border-border py-4">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => cn('text-sm', isActive ? 'font-semibold' : 'text-muted')}
          >
            {label}
          </NavLink>
        ))}
        <ThemeSwitch className="ml-auto" />
      </nav>
      <ViewTransition>
        <main className="py-8">
          <Outlet />
        </main>
      </ViewTransition>
      <ScrollRestoration />
    </div>
  )
}

import { Menu } from 'lucide-react'
import { useState, ViewTransition } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { AppNav, type NavItem } from '@/components/AppNav'
import { Button } from '@/components/Button'
import { Drawer } from '@/components/Drawer'
import { ThemeSwitch } from '@/components/ThemeSwitch'
import { navItems } from './navItems'

const BRAND = 'Tessera Inspection'

export type LayoutProps = {
  /** Nav items. Defaults to the app's items. */
  items?: NavItem[]
}

export function Layout({ items = navItems }: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="min-h-dvh md:flex">
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-border bg-panel p-4 md:flex">
        <p className="mb-6 px-3 font-semibold">{BRAND}</p>
        <AppNav items={items} className="flex-1" />
        <ThemeSwitch />
      </aside>

      <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-border bg-panel px-4 py-2 md:hidden">
        <Drawer
          title={BRAND}
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          trigger={
            <Button variant="ghost" size="sm" aria-label="Open navigation">
              <Menu aria-hidden className="size-5" />
            </Button>
          }
        >
          <AppNav items={items} onNavigate={() => setDrawerOpen(false)} />
        </Drawer>
        <p className="font-semibold">{BRAND}</p>
        <ThemeSwitch variant="menu" className="ml-auto" />
      </header>

      <ViewTransition>
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
          <Outlet />
        </main>
      </ViewTransition>
      <ScrollRestoration />
    </div>
  )
}

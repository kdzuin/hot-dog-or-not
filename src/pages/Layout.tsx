import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { AppNav, type NavItem } from '@/components/AppNav'
import { Button } from '@/components/Button'
import { Drawer } from '@/components/Drawer'
import { UserMenu } from '@/components/UserMenu'
import { navItems } from './navItems'

const BRAND = 'Hot Dog Inspection'
// TODO: take the signed-in Operator from auth when it exists
const OPERATOR_NAME = 'Alex Morgan'

export type LayoutProps = {
  /** Nav items. Defaults to the app's items. */
  items?: NavItem[]
}

export function Layout({ items = navItems }: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="min-h-dvh md:flex">
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-border bg-sidebar p-4 pb-2 shadow-sidebar md:flex">
        <p className="mt-2 mb-6 px-1 font-semibold">{BRAND}</p>
        <AppNav items={items} className="flex-1" />
        <UserMenu name={OPERATOR_NAME} onLogout={() => {}} />
      </aside>

      <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-border bg-sidebar py-2 pr-4 pl-1 shadow-topbar md:hidden">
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
          <AppNav items={items} onNavigate={() => setDrawerOpen(false)} className="flex-1" />
          <UserMenu name={OPERATOR_NAME} onLogout={() => {}} />
        </Drawer>
        <p className="font-semibold">{BRAND}</p>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-5 pb-8">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}

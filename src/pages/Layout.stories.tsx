import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, screen, waitFor, within } from 'storybook/test'
import preview from '../../.storybook/preview'
import { AuditLog } from './AuditLog'
import { History } from './History'
import { Inspect } from './Inspect'
import { Layout, type LayoutProps } from './Layout'
import { navItems } from './navItems'

function renderAt(path: string, props: LayoutProps) {
  const router = createMemoryRouter(
    [
      {
        element: <Layout {...props} />,
        children: [
          { index: true, Component: Inspect },
          { path: 'history', Component: History },
          { path: 'audit-log', Component: AuditLog },
        ],
      },
    ],
    { initialEntries: [path] },
  )
  return <RouterProvider router={router} />
}

const meta = preview.meta({
  component: Layout,
  parameters: { layout: 'fullscreen' },
  render: (args) => renderAt('/', args),
})

const desktop = { viewport: { value: 'desktop', isRotated: false } }
const mobile = { viewport: { value: 'mobile', isRotated: false } }

export const Desktop = meta.story({
  globals: desktop,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Inspect' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  },
})

export const DesktopHistory = meta.story({
  globals: desktop,
  render: (args) => renderAt('/history', args),
})

export const DesktopSoonItem = meta.story({
  globals: desktop,
  args: {
    items: navItems.map((item) => (item.to === '/audit-log' ? { ...item, soon: true } : item)),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Audit Log/ })).toBeDisabled()
  },
})

export const Mobile = meta.story({ globals: mobile })

export const MobileDrawerOpen = meta.story({
  globals: mobile,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open navigation' }))
    const dialog = await screen.findByRole('dialog', { name: 'Hot Dog Inspection' })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(within(dialog).getByRole('button', { name: 'Settings' })).toBeVisible()
  },
})

export const MobileDrawerNavigates = meta.story({
  tags: ['!dev'],
  globals: mobile,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open navigation' }))
    const dialog = await screen.findByRole('dialog', { name: 'Hot Dog Inspection' })
    const history = await waitFor(() => {
      const link = dialog.querySelector<HTMLAnchorElement>('a[href="/history"]')
      expect(link).not.toBeNull()
      return link!
    })
    await userEvent.click(history)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(await canvas.findByRole('heading', { name: 'History' })).toBeVisible()
  },
})

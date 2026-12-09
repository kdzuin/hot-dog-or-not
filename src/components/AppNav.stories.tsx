import { History, ScanSearch, ScrollText } from 'lucide-react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, fn } from 'storybook/test'
import preview from '../../.storybook/preview'
import { AppNav, type AppNavProps } from './AppNav'

function renderAt(path: string, props: AppNavProps) {
  const router = createMemoryRouter([{ path: '*', element: <AppNav {...props} /> }], {
    initialEntries: [path],
  })
  return <RouterProvider router={router} />
}

const meta = preview.meta({
  component: AppNav,
  args: {
    items: [
      { to: '/', label: 'Inspect', icon: ScanSearch },
      { to: '/history', label: 'History', icon: History },
      { to: '/audit-log', label: 'Audit Log', icon: ScrollText },
    ],
    onNavigate: fn(),
  },
  render: (args) => renderAt('/', args),
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Inspect' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(canvas.getByRole('link', { name: 'History' })).not.toHaveAttribute('aria-current')
  },
})

export const Navigates = meta.story({
  tags: ['!dev'],
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('link', { name: 'Audit Log' }))
    await expect(canvas.getByRole('link', { name: 'Audit Log' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(args.onNavigate).toHaveBeenCalledOnce()
  },
})

export const WithSoonItem = meta.story({
  args: {
    items: [
      { to: '/', label: 'Inspect', icon: ScanSearch },
      { to: '/history', label: 'History', icon: History },
      { to: '/audit-log', label: 'Audit Log', icon: ScrollText, soon: true },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Audit Log/ })).toBeDisabled()
    await expect(canvas.queryByRole('link', { name: /Audit Log/ })).toBeNull()
    await expect(canvas.getByText('Soon')).toBeVisible()
  },
})

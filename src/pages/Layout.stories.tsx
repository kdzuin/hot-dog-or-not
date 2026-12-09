import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import preview from '../../.storybook/preview'
import { Layout } from './Layout'

function renderAt(path: string) {
  const router = createMemoryRouter(
    [
      {
        Component: Layout,
        children: [
          { index: true, element: <p>Home content</p> },
          { path: 'details', element: <p>Detail content</p> },
        ],
      },
    ],
    { initialEntries: [path] },
  )
  return <RouterProvider router={router} />
}

const meta = preview.meta({ component: Layout })

export const Home = meta.story({ render: () => renderAt('/') })
export const Details = meta.story({ render: () => renderAt('/details') })

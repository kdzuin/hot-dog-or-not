import { createBrowserRouter } from 'react-router'
import { Details } from './pages/Details'
import { Home } from './pages/Home'
import { Layout } from './pages/Layout'
import { NotFound } from './pages/NotFound'

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'details', Component: Details },
      { path: '*', Component: NotFound },
    ],
  },
])

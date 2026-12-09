import { createBrowserRouter } from 'react-router'
import { Details } from './pages/Details'
import { Home } from './pages/Home'
import { Layout } from './pages/Layout'
import { NotFound } from './pages/NotFound'
import { VisualDirectionPrototype } from './pages/prototype/VisualDirectionPrototype'

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'details', Component: Details },
      // PROTOTYPE: throwaway route for "Visual direction and design tokens"
      { path: 'prototype/visual-direction', Component: VisualDirectionPrototype },
      { path: '*', Component: NotFound },
    ],
  },
])

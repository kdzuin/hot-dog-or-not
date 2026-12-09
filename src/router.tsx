import { createBrowserRouter } from 'react-router'
import { AuditLog } from './pages/AuditLog'
import { History } from './pages/History'
import { Inspect } from './pages/Inspect'
import { Layout } from './pages/Layout'
import { NotFound } from './pages/NotFound'

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: Inspect },
      { path: 'history', Component: History },
      { path: 'audit-log', Component: AuditLog },
      { path: '*', Component: NotFound },
    ],
  },
])

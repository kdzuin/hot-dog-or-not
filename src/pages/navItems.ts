import { History, ScanSearch, ScrollText, ShieldCheck } from 'lucide-react'
import type { NavItem } from '@/components/AppNav'

export const navItems: NavItem[] = [
  { to: '/', label: 'Inspect', icon: ScanSearch },
  { to: '/history', label: 'History', icon: History },
  { to: '/audit-log', label: 'Audit Log', icon: ScrollText },
  { to: '/verify', label: 'Verify', icon: ShieldCheck },
]

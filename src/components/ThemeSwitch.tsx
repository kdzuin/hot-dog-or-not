import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { Monitor, Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/cn'
import { getStoredTheme, setTheme, type Theme } from '@/lib/theme'
import { Button } from './Button'

const options = [
  { value: 'system', label: 'System theme', Icon: Monitor },
  { value: 'light', label: 'Light theme', Icon: Sun },
  { value: 'dark', label: 'Dark theme', Icon: Moon },
] as const

export function ThemeSwitch({ className }: { className?: string }) {
  const [theme, setSelected] = useState(getStoredTheme)

  return (
    <ToggleGroup<Theme>
      aria-label="Theme"
      value={[theme]}
      onValueChange={([next]) => {
        // A press on the active item gives an empty array: keep the selection
        if (!next) return
        setSelected(next)
        setTheme(next)
      }}
      className={cn('flex gap-1', className)}
    >
      {options.map(({ value, label, Icon }) => (
        <Toggle
          key={value}
          value={value}
          aria-label={label}
          render={
            <Button variant="ghost" size="sm" className="px-2 data-pressed:bg-foreground/10" />
          }
        >
          <Icon className="size-4" />
        </Toggle>
      ))}
    </ToggleGroup>
  )
}

import { ArrowRight, Plus } from 'lucide-react'
import { expect, fn } from 'storybook/test'
import preview from '../../.storybook/preview'
import { Button } from './Button'

const meta = preview.meta({ component: Button, args: { children: 'Save changes', onClick: fn() } })

export const Primary = meta.story()

export const Brand = meta.story({ args: { variant: 'brand', children: 'Choose Image' } })

export const Secondary = meta.story({ args: { variant: 'secondary' } })
export const Ghost = meta.story({ args: { variant: 'ghost' } })
export const Danger = meta.story({ args: { variant: 'danger', children: 'Delete' } })
export const Small = meta.story({ args: { size: 'sm' } })
export const Large = meta.story({ args: { size: 'lg' } })
export const Disabled = meta.story({
  args: { disabled: true },
})

export const AsAnotherElement = meta.story({
  args: { render: <div />, nativeButton: false },
})

export const FocusableWhenDisabled = meta.story({
  args: { disabled: true, focusableWhenDisabled: true, children: 'Saving…' },
})

export const WithStartSlot = meta.story({
  args: { start: <Plus />, children: 'Add teammate' },
})

export const WithEndSlot = meta.story({
  args: { end: <ArrowRight />, children: 'Continue' },
})

export const WithBothSlots = meta.story({
  args: {
    variant: 'secondary',
    start: <Plus />,
    end: <span className="text-xs">3</span>,
    children: 'Add items',
  },
})

// Test only: hidden from the sidebar and docs.
export const SlotIconKeepsAccessibleName = meta.story({
  tags: ['!dev', '!autodocs'],
  args: { start: <Plus />, children: 'Add teammate' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Add teammate' }))
    await expect(args.onClick).toHaveBeenCalled()
  },
})

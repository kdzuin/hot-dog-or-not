import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Modal } from '@/components/Modal'

export function Home() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-2xl font-semibold">Home</h1>
      <Modal title="Invite teammate" trigger={<Button>Open modal</Button>}>
        <Input label="Email" type="email" />
      </Modal>
    </div>
  )
}

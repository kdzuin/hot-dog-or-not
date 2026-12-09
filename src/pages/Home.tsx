import { Button } from '@/components/Button'
import { ImageUpload } from '@/components/ImageUpload'
import { Input } from '@/components/Input'
import { Modal } from '@/components/Modal'

export function Home() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-2xl font-semibold">Home</h1>
      {/* TODO: send the Image to the Classifier when Inspection lands. */}
      <ImageUpload className="w-full" onSubmit={() => {}} />
      <Modal title="Invite teammate" trigger={<Button>Open modal</Button>}>
        <Input label="Email" type="email" />
      </Modal>
    </div>
  )
}

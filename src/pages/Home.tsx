import { Button } from '@/components/Button'
import { ImageUpload } from '@/components/ImageUpload'
import { Combobox } from '@/components/Combobox'
import { Input } from '@/components/Input'
import { Modal } from '@/components/Modal'

const countries = [
  { value: 'de', label: 'Germany' },
  { value: 'nl', label: 'Netherlands' },
  { value: 'pl', label: 'Poland' },
  { value: 'pt', label: 'Portugal' },
]

export function Home() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-2xl font-semibold">Home</h1>
      {/* TODO: send the Image to the Classifier when Inspection lands. */}
      <ImageUpload className="w-full" onSubmit={() => {}} />
      <Combobox label="Country" placeholder="Search countries" items={countries} />
      <Modal title="Invite teammate" trigger={<Button>Open modal</Button>}>
        <Input label="Email" type="email" />
      </Modal>
    </div>
  )
}

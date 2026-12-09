import { Search } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { isInspectionId, normalizeInspectionId } from '@/verify'
import { Button } from './Button'
import { Input } from './Input'

export type InspectionIdFormProps = {
  defaultValue?: string
  /** Called with the normalized Inspection ID when the format is valid. */
  onSubmit: (inspectionId: string) => void
  disabled?: boolean
}

/**
 * Lets a user enter an Inspection ID to start a Verification.
 * It removes spaces from a pasted ID and checks the format before submit.
 */
export function InspectionIdForm({ defaultValue = '', onSubmit, disabled }: InspectionIdFormProps) {
  const [value, setValue] = useState(defaultValue)
  const [error, setError] = useState<string>()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!isInspectionId(value)) {
      setError('Enter an Inspection ID in the format xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx.')
      return
    }
    const id = normalizeInspectionId(value)
    setValue(id)
    setError(undefined)
    onSubmit(id)
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="min-w-0 flex-1">
        <Input
          label="Inspection ID"
          name="inspectionId"
          value={value}
          onValueChange={(next) => {
            setValue(next)
            setError(undefined)
          }}
          error={error}
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
          placeholder="3f2a9c1e-7b4d-4e8a-9c21-5d6f0a1b2c3d"
          className="font-mono"
        />
      </div>
      <Button type="submit" disabled={disabled} start={<Search aria-hidden />} className="sm:mt-6">
        Verify
      </Button>
    </form>
  )
}

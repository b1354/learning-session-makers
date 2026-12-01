import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import type { CharacterStatus } from './types'

const statusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'alive', label: 'Alive' },
  { value: 'dead', label: 'Dead' },
  { value: 'unknown', label: 'Unknown' },
]

export interface CharacterFiltersBarProps {
  name: string
  status: CharacterStatus | ''
  onNameChange: (name: string) => void
  onStatusChange: (status: CharacterStatus | '') => void
  onReset: () => void
}

export const CharacterFiltersBar = ({
  name,
  status,
  onNameChange,
  onStatusChange,
  onReset,
}: CharacterFiltersBarProps) => (
  <div className="grid grid-cols-1 sm:grid-cols-[1fr_12rem_auto] gap-3 items-end">
    <Input
      id="character-search"
      label="Cari karakter"
      placeholder="cth. Rick, Morty, Summer"
      value={name}
      onChange={(event) => onNameChange(event.target.value)}
    />
    <Select
      id="character-status"
      label="Status"
      value={status || 'all'}
      options={statusOptions}
      onChange={(event) =>
        onStatusChange(
          event.target.value === 'all' ? '' : (event.target.value as CharacterStatus)
        )
      }
    />
    <button
      type="button"
      onClick={onReset}
      className="h-[42px] px-4 rounded-xl border border-surface-300 text-body-sm font-medium text-surface-600 hover:bg-surface-50 transition-colors"
    >
      Reset
    </button>
  </div>
)

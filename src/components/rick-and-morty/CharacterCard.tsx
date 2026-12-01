import { Badge } from '../ui/Badge'
import type { Character, CharacterStatus } from './types'

const statusVariant: Record<CharacterStatus, 'success' | 'danger' | 'neutral'> = {
  Alive: 'success',
  Dead: 'danger',
  unknown: 'neutral',
}

export interface CharacterCardProps {
  character: Character
  selected?: boolean
  onSelect?: (character: Character) => void
  /** Dipanggil saat kursor/fokus masuk, dipakai untuk prefetch cache. */
  onPrefetch?: (character: Character) => void
}

export const CharacterCard = ({
  character,
  selected = false,
  onSelect,
  onPrefetch,
}: CharacterCardProps) => {
  const isInteractive = Boolean(onSelect)

  return (
    <button
      type="button"
      onClick={() => onSelect?.(character)}
      onMouseEnter={() => onPrefetch?.(character)}
      onFocus={() => onPrefetch?.(character)}
      disabled={!isInteractive}
      aria-pressed={isInteractive ? selected : undefined}
      aria-label={`${character.name}, ${character.status}, ${character.species}`}
      className={`group text-left bg-white rounded-2xl border p-3 transition-all duration-200 ease-out ${
        selected
          ? 'border-brand-500 ring-2 ring-brand-500/20 shadow-card-hover'
          : 'border-surface-200 shadow-card hover:border-surface-300 hover:shadow-card-hover'
      } ${isInteractive ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className="aspect-square overflow-hidden rounded-xl bg-surface-100 mb-3">
        <img
          src={character.image}
          alt={character.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-body-md font-semibold text-surface-900 truncate">
            {character.name}
          </h3>
          <p className="text-body-xs text-surface-500 truncate">
            {character.species}
            {character.type ? ` · ${character.type}` : ''}
          </p>
        </div>
        <Badge variant={statusVariant[character.status]} size="sm">
          {character.status}
        </Badge>
      </div>

      <p className="mt-2 text-caption text-surface-400 truncate">
        Origin: {character.origin.name}
      </p>
    </button>
  )
}

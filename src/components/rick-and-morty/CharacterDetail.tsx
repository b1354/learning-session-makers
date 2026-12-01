import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import type { Character, CharacterStatus } from './types'

const statusVariant: Record<CharacterStatus, 'success' | 'danger' | 'neutral'> = {
  Alive: 'success',
  Dead: 'danger',
  unknown: 'neutral',
}

export interface CharacterDetailProps {
  character: Character
  /** Label sumber data, mis. "useQuery" atau "useSWR". */
  source: string
}

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-baseline justify-between gap-4 py-2 border-b border-surface-100 last:border-0">
    <dt className="text-body-sm text-surface-500">{label}</dt>
    <dd className="text-body-sm font-medium text-surface-900 text-right">{value}</dd>
  </div>
)

export const CharacterDetail = ({ character, source }: CharacterDetailProps) => (
  <Card variant="default" padding="lg" className="animate-fade-in">
    <div className="flex items-center gap-4 mb-4">
      <img
        src={character.image}
        alt={character.name}
        className="h-20 w-20 rounded-xl object-cover bg-surface-100"
      />
      <div className="min-w-0">
        <h2 className="text-heading-md font-semibold text-surface-900 truncate">
          {character.name}
        </h2>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <Badge variant={statusVariant[character.status]} size="sm">
            {character.status}
          </Badge>
          <Badge variant="outline" size="sm">
            {character.gender}
          </Badge>
          <Badge variant="secondary" size="sm">
            {source}
          </Badge>
        </div>
      </div>
    </div>

    <dl>
      <Row label="Species" value={character.species} />
      <Row label="Type" value={character.type || '-'} />
      <Row label="Origin" value={character.origin.name} />
      <Row label="Location" value={character.location.name} />
      <Row label="Episode" value={`${character.episode.length} episode`} />
      <Row label="ID" value={String(character.id)} />
    </dl>
  </Card>
)

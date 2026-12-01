import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { CharacterCard } from './CharacterCard'
import type { Character } from './types'

export interface CharacterGridProps {
  characters: Character[]
  /** Request pertama belum selesai: tampilkan skeleton. */
  isPending: boolean
  /** Request sedang berjalan (termasuk refetch/filter berikutnya). */
  isFetching: boolean
  error: Error | null
  selectedId: number | null
  onSelect: (character: Character) => void
  onPrefetch?: (character: Character) => void
  onRetry: () => void
}

const SkeletonCard = () => (
  <Card variant="default" padding="md" className="animate-pulse-soft">
    <div className="aspect-square rounded-xl bg-surface-200 mb-3" />
    <div className="h-4 w-3/4 rounded bg-surface-200 mb-2" />
    <div className="h-3 w-1/2 rounded bg-surface-200" />
  </Card>
)

export const CharacterGrid = ({
  characters,
  isPending,
  isFetching,
  error,
  selectedId,
  onSelect,
  onPrefetch,
  onRetry,
}: CharacterGridProps) => {
  if (isPending) {
    return (
      <div
        className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4"
        aria-busy="true"
        aria-label="Memuat karakter"
      >
        {Array.from({ length: 8 }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Card variant="outlined" padding="lg" className="text-center">
        <p className="text-body-lg font-medium text-surface-700">Gagal memuat karakter</p>
        <p className="text-body-sm text-surface-500 mt-1 mb-4">{error.message}</p>
        <Button variant="outline" onClick={onRetry}>
          Coba lagi
        </Button>
      </Card>
    )
  }

  if (characters.length === 0) {
    return (
      <Card variant="outlined" padding="lg" className="text-center">
        <p className="text-body-lg font-medium text-surface-700">Karakter tidak ditemukan</p>
        <p className="text-body-sm text-surface-500 mt-1">
          Coba kata kunci atau status lain.
        </p>
      </Card>
    )
  }

  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 transition-opacity ${
        isFetching ? 'opacity-60' : 'opacity-100'
      }`}
      aria-busy={isFetching}
    >
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          selected={character.id === selectedId}
          onSelect={onSelect}
          onPrefetch={onPrefetch}
        />
      ))}
    </div>
  )
}

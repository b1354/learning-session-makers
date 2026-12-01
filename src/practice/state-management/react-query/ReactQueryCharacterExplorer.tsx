import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { CharacterDetail } from '../../../components/rick-and-morty/CharacterDetail'
import { CharacterFiltersBar } from '../../../components/rick-and-morty/CharacterFiltersBar'
import { CharacterGrid } from '../../../components/rick-and-morty/CharacterGrid'
import { PaginationControls } from '../../../components/rick-and-morty/PaginationControls'
import { fetchCharacter } from '../../../components/rick-and-morty/api'
import type { Character, CharacterFilters, CharacterStatus } from '../../../components/rick-and-morty/types'
import { useDebouncedValue } from '../../../components/rick-and-morty/useDebouncedValue'
import { characterKeys, useCharacterQuery, useCharactersQuery } from './useCharacters'

export const ReactQueryCharacterExplorer = () => {
  const queryClient = useQueryClient()
  const [searchInput, setSearchInput] = useState('')
  const [status, setStatus] = useState<CharacterStatus | ''>('')
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const debouncedName = useDebouncedValue(searchInput)
  const filters: CharacterFilters = { page, name: debouncedName, status }

  const listQuery = useCharactersQuery(filters)
  const detailQuery = useCharacterQuery(selectedId)

  const characters = listQuery.data?.results ?? []
  const info = listQuery.data?.info
  const isFetching = listQuery.isFetching || detailQuery.isFetching

  const handleNameChange = (name: string) => {
    setSearchInput(name)
    setPage(1)
    setSelectedId(null)
  }

  const handleStatusChange = (nextStatus: CharacterStatus | '') => {
    setStatus(nextStatus)
    setPage(1)
    setSelectedId(null)
  }

  const handleReset = () => {
    setSearchInput('')
    setStatus('')
    setPage(1)
    setSelectedId(null)
  }

  /**
   * Prefetch: saat kursor masuk ke kartu, React Query menyiapkan data detail
   * lebih dulu sehingga klik berikutnya langsung dibaca dari cache.
   */
  const handlePrefetch = (character: Character) => {
    void queryClient
      .query({
        queryKey: characterKeys.detail(character.id),
        queryFn: ({ signal }) => fetchCharacter(character.id, signal),
        staleTime: 60_000,
      })
      .catch(() => undefined)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_20rem] gap-6 items-start">
      <Card variant="default" padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-heading-md font-semibold text-surface-900">Karakter</h2>
            <p className="text-body-sm text-surface-500">
              {info ? `${info.count} karakter cocok dengan filter` : 'Menunggu data...'}
            </p>
          </div>
          <Badge variant={isFetching ? 'warning' : 'success'} size="sm" dot>
            {isFetching ? 'fetching' : 'idle'}
          </Badge>
        </div>

        <CharacterFiltersBar
          name={searchInput}
          status={status}
          onNameChange={handleNameChange}
          onStatusChange={handleStatusChange}
          onReset={handleReset}
        />

        <div className="mt-6">
          <CharacterGrid
            characters={characters}
            isPending={listQuery.isPending}
            isFetching={listQuery.isFetching}
            error={listQuery.error}
            selectedId={selectedId}
            onSelect={(character) => setSelectedId(character.id)}
            onPrefetch={handlePrefetch}
            onRetry={() => void listQuery.refetch()}
          />
        </div>

        {info && info.pages > 0 && (
          <div className="mt-6 pt-4 border-t border-surface-100">
            <PaginationControls
              page={page}
              pages={info.pages}
              isFetching={listQuery.isFetching}
              onPageChange={setPage}
            />
          </div>
        )}
      </Card>

      <aside className="space-y-4 lg:sticky lg:top-6">
        {selectedId === null && (
          <Card variant="outlined" padding="lg">
            <h2 className="text-heading-sm font-semibold text-surface-900 mb-2">
              Detail karakter
            </h2>
            <p className="text-body-sm text-surface-500">
              Pilih satu kartu. Detail diambil lewat
              <code className="mx-1 font-mono text-body-xs bg-surface-100 text-brand-700 px-1.5 py-0.5 rounded">
                useQuery
              </code>
              dengan query key terpisah.
            </p>
          </Card>
        )}

        {selectedId !== null && detailQuery.isPending && (
          <Card variant="default" padding="lg" className="animate-pulse-soft">
            <div className="h-20 w-20 rounded-xl bg-surface-200 mb-4" />
            <div className="h-4 w-2/3 rounded bg-surface-200 mb-2" />
            <div className="h-3 w-1/3 rounded bg-surface-200" />
          </Card>
        )}

        {detailQuery.error && (
          <Card variant="outlined" padding="lg">
            <p className="text-body-sm text-surface-600 mb-3">{detailQuery.error.message}</p>
            <Button variant="outline" size="sm" onClick={() => void detailQuery.refetch()}>
              Coba lagi
            </Button>
          </Card>
        )}

        {detailQuery.data && <CharacterDetail character={detailQuery.data} source="useQuery" />}

        <Card variant="ghost" padding="md" className="border border-surface-200">
          <p className="text-caption text-surface-500">
            Hover kartu untuk memicu <span className="font-medium">prefetch</span>; klik
            berikutnya membaca detail dari cache.
          </p>
        </Card>
      </aside>
    </div>
  )
}

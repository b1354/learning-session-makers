import { useState } from 'react'

import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { CharacterDetail } from '../../../components/rick-and-morty/CharacterDetail'
import { CharacterFiltersBar } from '../../../components/rick-and-morty/CharacterFiltersBar'
import { CharacterGrid } from '../../../components/rick-and-morty/CharacterGrid'
import { PaginationControls } from '../../../components/rick-and-morty/PaginationControls'
import type { CharacterFilters, CharacterStatus } from '../../../components/rick-and-morty/types'
import { useDebouncedValue } from '../../../components/rick-and-morty/useDebouncedValue'
import { preloadCharacter } from './preloadCharacter'
import { useCharacter, useCharacters } from './useCharacters'

export const SwrCharacterExplorer = () => {
  const [searchInput, setSearchInput] = useState('')
  const [status, setStatus] = useState<CharacterStatus | ''>('')
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const debouncedName = useDebouncedValue(searchInput)
  const filters: CharacterFilters = { page, name: debouncedName, status }

  const list = useCharacters(filters)
  const detail = useCharacter(selectedId)

  const characters = list.data?.results ?? []
  const info = list.data?.info
  const isFetching = list.isValidating || detail.isValidating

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
   * SWR tidak punya prefetchQuery, tapi `preload` dari `swr` bisa dipakai
   * untuk memanaskan cache dengan key yang sama seperti hook.
   */
  const handlePrefetch = (characterId: number) => {
    void preloadCharacter(characterId)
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
            {isFetching ? 'validating' : 'idle'}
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
            isPending={list.isLoading}
            isFetching={list.isValidating}
            error={list.error ?? null}
            selectedId={selectedId}
            onSelect={(character) => setSelectedId(character.id)}
            onPrefetch={(character) => handlePrefetch(character.id)}
            onRetry={() => void list.mutate()}
          />
        </div>

        {info && info.pages > 0 && (
          <div className="mt-6 pt-4 border-t border-surface-100">
            <PaginationControls
              page={page}
              pages={info.pages}
              isFetching={list.isValidating}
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
                useSWR
              </code>
              dengan key terpisah.
            </p>
          </Card>
        )}

        {selectedId !== null && detail.isLoading && (
          <Card variant="default" padding="lg" className="animate-pulse-soft">
            <div className="h-20 w-20 rounded-xl bg-surface-200 mb-4" />
            <div className="h-4 w-2/3 rounded bg-surface-200 mb-2" />
            <div className="h-3 w-1/3 rounded bg-surface-200" />
          </Card>
        )}

        {detail.error && (
          <Card variant="outlined" padding="lg">
            <p className="text-body-sm text-surface-600 mb-3">{detail.error.message}</p>
            <Button variant="outline" size="sm" onClick={() => void detail.mutate()}>
              Coba lagi
            </Button>
          </Card>
        )}

        {detail.data && <CharacterDetail character={detail.data} source="useSWR" />}

        <Card variant="ghost" padding="md" className="border border-surface-200">
          <p className="text-caption text-surface-500">
            Hover kartu memanggil <span className="font-medium">preload</span>; klik berikutnya
            membaca detail dari cache SWR.
          </p>
        </Card>
      </aside>
    </div>
  )
}

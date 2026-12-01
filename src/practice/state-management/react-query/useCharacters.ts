import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { fetchCharacter, fetchCharacters } from '../../../components/rick-and-morty/api'
import type { CharacterFilters } from '../../../components/rick-and-morty/types'

/**
 * Query key berisi semua parameter request, jadi setiap kombinasi
 * filter/pagination punya cache sendiri.
 */
export const characterKeys = {
  all: ['characters'] as const,
  list: (filters: CharacterFilters) => [...characterKeys.all, 'list', filters] as const,
  detail: (id: number) => [...characterKeys.all, 'detail', id] as const,
}

export const useCharactersQuery = (filters: CharacterFilters) =>
  useQuery({
    queryKey: characterKeys.list(filters),
    queryFn: ({ signal }) => fetchCharacters(filters, signal),
    // Halaman berikutnya tetap menampilkan data lama selama request baru jalan.
    placeholderData: keepPreviousData,
  })

export const useCharacterQuery = (id: number | null) =>
  useQuery({
    queryKey: characterKeys.detail(id ?? 0),
    queryFn: ({ signal }) => fetchCharacter(id as number, signal),
    enabled: id !== null,
  })

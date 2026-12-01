import useSWR from 'swr'

import { buildCharactersUrl, fetchCharacter, fetchCharacters } from '../../../components/rick-and-morty/api'
import type { CharacterFilters } from '../../../components/rick-and-morty/types'

/**
 * Key SWR adalah URL lengkap yang sudah berisi filter + page, sehingga setiap
 * kombinasi otomatis punya entri cache sendiri.
 */
export const charactersKey = (filters: CharacterFilters) => buildCharactersUrl(filters)

export const characterKey = (id: number) => `character/${id}`

export const useCharacters = (filters: CharacterFilters) =>
  useSWR(charactersKey(filters), () => fetchCharacters(filters))

export const useCharacter = (id: number | null) =>
  useSWR(id === null ? null : characterKey(id), () => fetchCharacter(id as number))

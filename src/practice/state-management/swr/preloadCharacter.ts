import { preload } from 'swr'

import { fetchCharacter } from '../../../components/rick-and-morty/api'
import { characterKey } from './useCharacters'

/**
 * `preload` SWR menerima key + fetcher yang sama persis dengan hook-nya,
 * sehingga hasilnya langsung dipakai `useSWR` di komponen detail.
 */
export const preloadCharacter = (id: number) =>
  preload(characterKey(id), () => fetchCharacter(id))

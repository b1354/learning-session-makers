import {
  emptyCharactersResponse,
  type Character,
  type CharacterFilters,
  type CharactersResponse,
} from './types'

export const RICK_AND_MORTY_API = 'https://rickandmortyapi.com/api'

/**
 * API Rick and Morty membalas 404 (bukan array kosong) kalau filter tidak
 * menemukan karakter. Kita normalisasi jadi halaman kosong supaya UI bisa
 * membedakan "tidak ada hasil" dari "request gagal".
 */
const request = async (url: string, signal?: AbortSignal): Promise<Response> => {
  try {
    return await fetch(url, { signal })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }
    throw new Error('Tidak dapat menghubungi Rick and Morty API')
  }
}

export const buildCharactersUrl = ({ page, name, status }: CharacterFilters): string => {
  const params = new URLSearchParams({ page: String(page) })
  const trimmedName = name.trim()

  if (trimmedName) {
    params.set('name', trimmedName)
  }

  if (status) {
    params.set('status', status)
  }

  return `${RICK_AND_MORTY_API}/character?${params.toString()}`
}

export const fetchCharacters = async (
  filters: CharacterFilters,
  signal?: AbortSignal
): Promise<CharactersResponse> => {
  const response = await request(buildCharactersUrl(filters), signal)

  if (response.status === 404) {
    return emptyCharactersResponse()
  }

  if (!response.ok) {
    throw new Error(`Gagal memuat karakter (HTTP ${response.status})`)
  }

  return (await response.json()) as CharactersResponse
}

export const fetchCharacter = async (
  id: number,
  signal?: AbortSignal
): Promise<Character> => {
  const response = await request(`${RICK_AND_MORTY_API}/character/${id}`, signal)

  if (response.status === 404) {
    throw new Error(`Karakter dengan id ${id} tidak ditemukan`)
  }

  if (!response.ok) {
    throw new Error(`Gagal memuat karakter (HTTP ${response.status})`)
  }

  return (await response.json()) as Character
}

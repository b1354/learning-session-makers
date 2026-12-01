export type CharacterStatus = 'Alive' | 'Dead' | 'unknown'
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown'

export interface CharacterOrigin {
  name: string
  url: string
}

export interface Character {
  id: number
  name: string
  status: CharacterStatus
  species: string
  type: string
  gender: CharacterGender
  origin: CharacterOrigin
  location: CharacterOrigin
  image: string
  episode: string[]
  url: string
  created: string
}

export interface PageInfo {
  count: number
  pages: number
  next: string | null
  prev: string | null
}

export interface CharactersResponse {
  info: PageInfo
  results: Character[]
}

export interface CharacterFilters {
  page: number
  name: string
  status: CharacterStatus | ''
}

export const emptyCharactersResponse = (): CharactersResponse => ({
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
})

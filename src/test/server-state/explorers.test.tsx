import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SWRConfig } from 'swr'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

import { createQueryClient } from '../../practice/state-management/react-query/queryClient'
import { ReactQueryCharacterExplorer } from '../../practice/state-management/react-query/ReactQueryCharacterExplorer'
import { SwrCharacterExplorer } from '../../practice/state-management/swr/SwrCharacterExplorer'
import { swrConfig } from '../../practice/state-management/swr/swrConfig'
import type {
  Character,
  CharactersResponse,
} from '../../components/rick-and-morty/types'
import { QueryClientProvider } from '@tanstack/react-query'

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://example.com/rick.png',
  episode: ['1', '2', '3'],
  url: '',
  created: '2017-11-04T18:48:46.250Z',
}

const morty: Character = {
  ...rick,
  id: 2,
  name: 'Morty Smith',
  status: 'Dead',
  image: 'https://example.com/morty.png',
}

const summer: Character = { ...rick, id: 3, name: 'Summer Smith' }

const pageOne: CharactersResponse = {
  info: { count: 3, pages: 2, next: 'page=2', prev: null },
  results: [rick, morty],
}

const pageTwo: CharactersResponse = {
  info: { count: 3, pages: 2, next: null, prev: 'page=1' },
  results: [summer],
}

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })

const installFetchMock = () => {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input)

    if (url.includes('/character/1')) return jsonResponse(rick)
    if (url.includes('/character/2')) return jsonResponse(morty)
    if (url.includes('/character/3')) return jsonResponse(summer)
    if (url.includes('name=zzz')) {
      return jsonResponse({ error: 'There is nothing here' }, 404)
    }
    if (url.includes('page=2')) return jsonResponse(pageTwo)

    return jsonResponse(pageOne)
  })

  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

beforeEach(() => {
  installFetchMock()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

const renderReactQueryExplorer = () => {
  // Client baru per render: cache tidak bocor antar test. Retry dimatikan
  // supaya error state muncul tanpa backoff.
  const queryClient = createQueryClient()
  queryClient.setDefaultOptions({ queries: { retry: false } })

  return render(
    <QueryClientProvider client={queryClient}>
      <ReactQueryCharacterExplorer />
    </QueryClientProvider>
  )
}

const renderSwrExplorer = () =>
  render(
    // Cache baru per render + tanpa retry: tiap test tidak mewarisi data test lain.
    <SWRConfig
      value={{
        ...swrConfig,
        errorRetryCount: 0,
        dedupingInterval: 0,
        provider: () => new Map(),
      }}
    >
      <SwrCharacterExplorer />
    </SWRConfig>
  )

describe.each([
  { label: 'React Query', renderExplorer: renderReactQueryExplorer },
  { label: 'SWR', renderExplorer: renderSwrExplorer },
])('$label character explorer', ({ renderExplorer }) => {
  test('menampilkan daftar karakter dari API', async () => {
    renderExplorer()

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument()
    expect(screen.getByText('Morty Smith')).toBeInTheDocument()
    expect(screen.getByText('3 karakter cocok dengan filter')).toBeInTheDocument()
  })

  test('menampilkan detail karakter setelah kartu diklik', async () => {
    const user = userEvent.setup()
    renderExplorer()

    await user.click(await screen.findByText('Rick Sanchez'))

    expect(await screen.findByText('Earth (C-137)')).toBeInTheDocument()
    expect(screen.getByText('3 episode')).toBeInTheDocument()
  })

  test('pindah halaman lewat pagination', async () => {
    const user = userEvent.setup()
    renderExplorer()

    await screen.findByText('Rick Sanchez')
    await user.click(screen.getByRole('button', { name: 'Berikutnya' }))

    expect(await screen.findByText('Summer Smith')).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toHaveTextContent('Halaman 2 dari 2')
  })

  test('menampilkan empty state saat filter tidak menemukan hasil', async () => {
    const user = userEvent.setup()
    renderExplorer()

    await screen.findByText('Rick Sanchez')
    await user.type(screen.getByLabelText('Cari karakter'), 'zzz')

    await waitFor(
      () => expect(screen.getByText('Karakter tidak ditemukan')).toBeInTheDocument(),
      { timeout: 4000 }
    )
  })

  test('menampilkan error state saat API membalas 500', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({ error: 'boom' }, 500)))

    renderExplorer()

    expect(await screen.findByText('Gagal memuat karakter')).toBeInTheDocument()
    expect(screen.getByText('Gagal memuat karakter (HTTP 500)')).toBeInTheDocument()
  })
})

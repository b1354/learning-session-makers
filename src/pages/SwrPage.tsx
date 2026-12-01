import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { SwrProvider } from '../practice/state-management/swr/SwrProvider'
import { SwrCharacterExplorer } from '../practice/state-management/swr/SwrCharacterExplorer'

const concepts = [
  {
    title: 'useSWR(key, fetcher)',
    body: 'Key adalah URL lengkap berisi filter, jadi tiap kombinasi punya cache sendiri.',
  },
  {
    title: 'SWRConfig',
    body: 'Provider menetapkan konfigurasi global: revalidateOnFocus, retry, dan deduping.',
  },
  {
    title: 'isLoading vs isValidating',
    body: 'isLoading untuk request pertama; isValidating untuk refetch/revalidate di belakang.',
  },
  {
    title: 'keepPreviousData',
    body: 'Saat pindah halaman, data lama tetap tampil sampai halaman baru selesai dimuat.',
  },
  {
    title: 'preload',
    body: 'Hover kartu memanaskan cache detail memakai key yang sama dengan useSWR.',
  },
  {
    title: 'mutate',
    body: 'mutate() dipakai tombol "Coba lagi" untuk revalidate manual tanpa reload halaman.',
  },
]

const SwrPage = () => {
  return (
    <SwrProvider>
      <div className="min-h-screen bg-surface-50 text-surface-900">
        <div className="container-page py-8 sm:py-12 lg:py-16">
          <header className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-display-sm font-bold text-surface-900">SWR</h1>
                <p className="text-body-lg text-surface-600 mt-2 max-w-2xl">
                  Kasus yang sama dengan React Query, tapi memakai SWR: stale-while-revalidate,
                  cache berbasis key, dan revalidate otomatis.
                </p>
              </div>
              <Badge variant="secondary" size="lg">
                SWR v2
              </Badge>
            </div>
          </header>

          <div className="mb-10">
            <SwrCharacterExplorer />
          </div>

          <Card variant="outlined" padding="lg">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-heading-lg text-surface-900">Cara Kerjanya (SWR)</h2>
              <Badge variant="outline" size="sm">
                {concepts.length} Konsep
              </Badge>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {concepts.map((concept, index) => (
                <li
                  key={concept.title}
                  className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-surface-200 text-surface-700 flex items-center justify-center text-body-sm font-bold">
                    {index + 1}
                  </span>
                  <span className="text-body-md text-surface-700">
                    <span className="font-medium text-surface-900">{concept.title}</span> —{' '}
                    {concept.body}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </SwrProvider>
  )
}

export default SwrPage

import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { ReactQueryProvider } from '../practice/state-management/react-query/ReactQueryProvider'
import { ReactQueryCharacterExplorer } from '../practice/state-management/react-query/ReactQueryCharacterExplorer'

const concepts = [
  {
    title: 'QueryClientProvider',
    body: 'Membungkus aplikasi dan menyediakan satu cache global untuk semua query.',
  },
  {
    title: 'useQuery + query key',
    body: 'Setiap kombinasi filter & halaman punya key sendiri, jadi cache tidak saling menimpa.',
  },
  {
    title: 'staleTime & gcTime',
    body: 'Data dianggap fresh 60 detik, sehingga navigasi bolak-balik tidak memicu request baru.',
  },
  {
    title: 'placeholderData: keepPreviousData',
    body: 'Saat pindah halaman, data lama tetap tampil sampai data baru datang — tanpa layar kosong.',
  },
  {
    title: 'Prefetch',
    body: 'Hover kartu memanaskan cache detail lebih dulu, jadi klik terasa instan.',
  },
  {
    title: 'Refetch & retry',
    body: 'refetch() dipakai tombol "Coba lagi", dan query otomatis retry sekali saat gagal.',
  },
]

const ReactQueryPage = () => {
  return (
    <ReactQueryProvider>
      <div className="min-h-screen bg-surface-50 text-surface-900">
        <div className="container-page py-8 sm:py-12 lg:py-16">
          <header className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-display-sm font-bold text-surface-900">React Query</h1>
                <p className="text-body-lg text-surface-600 mt-2 max-w-2xl">
                  Server state dari Rick and Morty API dikelola TanStack Query: caching,
                  background refetch, pagination, dan prefetch detail.
                </p>
              </div>
              <Badge variant="primary" size="lg">
                TanStack Query v5
              </Badge>
            </div>
          </header>

          <div className="mb-10">
            <ReactQueryCharacterExplorer />
          </div>

          <Card variant="outlined" padding="lg">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-heading-lg text-surface-900">Cara Kerjanya (React Query)</h2>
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
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">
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
    </ReactQueryProvider>
  )
}

export default ReactQueryPage

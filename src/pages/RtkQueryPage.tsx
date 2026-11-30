import { Provider } from 'react-redux';
import { store } from '../practice/state-management/rtk-query/store';
import { RtkQueryProductList } from '../practice/state-management/rtk-query/RtkQueryProductList';
import { RtkQueryCartSummary } from '../practice/state-management/rtk-query/RtkQueryCartSummary';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const RtkQueryPage = () => {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-surface-50 text-surface-900">
        <div className="container-page py-8 sm:py-12 lg:py-16">
          <header className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-display-sm font-bold text-surface-900">RTK Query</h1>
                <p className="text-body-lg text-surface-600 mt-2 max-w-2xl">
                  Kasus yang sama, tapi data produk diambil pakai RTK Query. RTK Query
                  mengurus fetch, loading, error, dan cache secara otomatis.
                </p>
              </div>
              <Badge variant="primary" size="lg" className="capitalize">
                Data Fetching
              </Badge>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <div className="lg:col-span-2">
              <RtkQueryProductList />
            </div>
            <div>
              <RtkQueryCartSummary />
            </div>
          </div>

          <Card variant="outlined" padding="lg">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-heading-lg text-surface-900">Cara Kerjanya (RTK Query)</h2>
              <Badge variant="outline" size="sm">5 Konsep Utama</Badge>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">1</span>
                <span className="text-body-md text-surface-700">
                  Endpoint didaftarkan di <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">createApi</code> pakai <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">builder.query</code>
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">2</span>
                <span className="text-body-md text-surface-700">
                  Hook otomatis dibuat, contoh <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">useGetProductsQuery()</code>
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">3</span>
                <span className="text-body-md text-surface-700">
                  Hook langsung kasih <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">data</code>, <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">isLoading</code>, <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">isError</code> — gak perlu nulis thunk
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">4</span>
                <span className="text-body-md text-surface-700">
                  Filter category memakai endpoint lain: <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">/products/category/:name</code>
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">5</span>
                <span className="text-body-md text-surface-700">
                  Hasil fetch disimpan di cache, jadi data yang sama gak di-fetch dua kali
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </Provider>
  );
};

export default RtkQueryPage;
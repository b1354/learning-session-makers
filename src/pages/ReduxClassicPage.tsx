import { Provider } from 'react-redux';
import { store } from '../practice/state-management/redux/store';
import { ProductList } from '../practice/state-management/redux/ProductList';
import { CartSummary } from '../practice/state-management/redux/CartSummary';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const ReduxClassicPage = () => {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-surface-50 text-surface-900">
        <div className="container-page py-8 sm:py-12 lg:py-16">
          <header className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-display-sm font-bold text-surface-900">Redux (Classic)</h1>
                <p className="text-body-lg text-surface-600 mt-2 max-w-2xl">
                  Contoh kasus nyata: keranjang belanja. Cart dipakai oleh dua component
                  berbeda, jadi state-nya kita simpan di Redux store.
                </p>
              </div>
              <Badge variant="secondary" size="lg" className="capitalize">
                Classic Redux
              </Badge>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <div className="lg:col-span-2">
              <ProductList />
            </div>
            <div>
              <CartSummary />
            </div>
          </div>

          <Card variant="outlined" padding="lg">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-heading-lg text-surface-900">Cara Kerjanya (Classic Redux)</h2>
              <Badge variant="outline" size="sm">5 Langkah</Badge>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">1</span>
                <span className="text-body-md text-surface-700">
                  Component memanggil action creator, contoh <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">addToCart(product)</code>
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">2</span>
                <span className="text-body-md text-surface-700">
                  Action itu dikirim lewat <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">dispatch</code>
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">3</span>
                <span className="text-body-md text-surface-700">
                  <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">cartReducer</code> menerima action lalu membuat state baru
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">4</span>
                <span className="text-body-md text-surface-700">
                  Component membaca state pakai <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">useSelector</code>
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">5</span>
                <span className="text-body-md text-surface-700">
                  State berubah, semua component yang pakai data itu ikut re-render otomatis
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </Provider>
  );
};

export default ReduxClassicPage;
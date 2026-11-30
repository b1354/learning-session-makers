import { Provider } from 'react-redux';
import { store } from '../practice/state-management/redux-toolkit/store';
import { ThunkProductList } from '../practice/state-management/redux-toolkit/ThunkProductList';
import { CartSummary } from '../practice/state-management/redux-toolkit/CartSummary';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const ReduxToolkitPage = () => {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-surface-50 text-surface-900">
        <div className="container-page py-8 sm:py-12 lg:py-16">
          <header className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-display-sm font-bold text-surface-900">Redux Toolkit</h1>
                <p className="text-body-lg text-surface-600 mt-2 max-w-2xl">
                  Kasus yang sama dengan halaman Redux classic, tapi ditulis pakai
                  Redux Toolkit. Produk diambil dari Fake Store API memakai
                  createAsyncThunk.
                </p>
              </div>
              <Badge variant="primary" size="lg" className="capitalize">
                Modern Redux
              </Badge>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <div className="lg:col-span-2">
              <ThunkProductList />
            </div>
            <div>
              <CartSummary />
            </div>
          </div>

          <Card variant="outlined" padding="lg">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-heading-lg text-surface-900">Bedanya dengan Redux Classic</h2>
              <Badge variant="outline" size="sm">5 Perbedaan Utama</Badge>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">1</span>
                <span className="text-body-md text-surface-700">
                  State dan reducer ditulis dalam satu tempat pakai <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">createSlice</code>
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">2</span>
                <span className="text-body-md text-surface-700">
                  Action creator dibuat otomatis, gak perlu nulis <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">type: '...'</code> manual
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">3</span>
                <span className="text-body-md text-surface-700">
                  Boleh "ubah" state langsung (pakai <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">push</code>, <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">=</code>) karena pakai Immer
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">4</span>
                <span className="text-body-md text-surface-700">
                  Ambil data dari API pakai <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">createAsyncThunk</code>, status loading/error disimpan di store
                </span>
              </li>
              <li className="flex items-start gap-3 p-3 bg-surface-50 rounded-xl">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-body-sm font-bold">5</span>
                <span className="text-body-md text-surface-700">
                  Store dibuat dengan <code className="font-mono text-body-sm bg-surface-100 text-brand-700 px-2 py-0.5 rounded">configureStore</code>
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </Provider>
  );
};

export default ReduxToolkitPage;
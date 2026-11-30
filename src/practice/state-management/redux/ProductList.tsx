import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from './store';
import { addToCart } from './actions';
import { API_BASE } from '../products';
import type { Product } from '../products';
import { Card } from '../../../components/ui/Card';
import { ProductCard } from '../../../components/ProductCard';
import { Select } from '../../../components/ui/Select';

const categories = ['all', 'electronics', "men's clothing", "women's clothing", 'jewelery'];

const categoryOptions = categories.map((category) => ({
  value: category,
  label: category === 'all' ? 'Semua Kategori' : category,
}));

export function ProductList() {
  const dispatch = useDispatch<AppDispatch>();

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError('');
        const url = `${API_BASE}/products`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <Card variant="default" padding="lg" className="h-full animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-heading-lg text-surface-900">Daftar Produk</h2>
          <p className="text-body-sm text-surface-500 mt-1">
            {filteredProducts.length} produk ditemukan
          </p>
        </div>

        <Select
          value={selectedCategory}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCategory(e.target.value)}
          options={categoryOptions}
          placeholder="Filter kategori"
          className="w-56"
        />
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i} variant="default" padding="md" className="animate-pulse-soft">
              <div className="aspect-square bg-surface-200 rounded-xl mb-4" />
              <div className="h-4 bg-surface-200 rounded w-3/4 mb-2" />
              <div className="h-4 bg-surface-200 rounded w-1/2 mb-2" />
              <div className="h-10 bg-surface-200 rounded w-full" />
            </Card>
          ))}
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-danger-50 flex items-center justify-center">
            <svg
              className="h-8 w-8 text-danger-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <p className="text-body-lg text-surface-600 mb-2">Gagal memuat produk</p>
          <p className="text-body-sm text-surface-500 mb-6">{error}</p>
          <button
            onClick={() => {
              setIsLoading(true);
              setError('');
              fetch(`${API_BASE}/products`)
                .then((res) => {
                  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
                  return res.json();
                })
                .then((data) => {
                  setProducts(data);
                  setIsLoading(false);
                })
                .catch((err) => {
                  setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
                  setIsLoading(false);
                });
            }}
            className="btn btn-primary"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {!isLoading && !error && filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-surface-100 flex items-center justify-center">
            <svg
              className="h-8 w-8 text-surface-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-body-lg text-surface-600">Tidak ada produk di kategori ini</p>
        </div>
      )}

      {!isLoading && !error && filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(p: Product) => dispatch(addToCart(p))}
            />
          ))}
        </div>
      )}
    </Card>
  );
}
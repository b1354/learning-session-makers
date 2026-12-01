
import useFetch from "./hooks/UseFetch";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
}

function ProductList() {
  const {
    data: products,
    loading,
    error,
  } = useFetch<Product[]>(
    "https://fakestoreapi.com/products"
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-sm text-gray-500">
            Memuat produk...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-sm w-full">
          <div className="text-red-500 text-4xl mb-3">
            !
          </div>

          <h2 className="text-lg font-semibold text-gray-900">
            Gagal Memuat Produk
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-medium text-indigo-600 mb-2">
            OUR COLLECTION
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Discover Products
          </h1>

          <p className="text-gray-500 mt-3">
            Temukan berbagai produk pilihan untuk kebutuhanmu.
          </p>
        </div>

        {/* Product Count */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            All Products
          </h2>

          <span className="text-sm text-gray-500">
            {products?.length ?? 0} Products
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {products?.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="h-64 bg-white flex items-center justify-center p-8">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-5 border-t border-gray-100">

                <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 min-h-10">
                  {product.title}
                </h3>

                <p className="text-xs text-gray-400 mt-2 line-clamp-2 min-h-8">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mt-5">
                  <div>
                    <p className="text-xs text-gray-400">
                      Price
                    </p>

                    <p className="text-lg font-bold text-indigo-600">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>

                  <button
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
                  >
                    Detail
                  </button>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </main>
  );
}

export default ProductList;

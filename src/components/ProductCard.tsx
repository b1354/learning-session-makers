import { type Product } from '../practice/state-management/products';
import { formatPrice } from '../practice/state-management/products';
import { Card, CardContent, CardFooter } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isLoading?: boolean;
}

export function ProductCard({ product, onAddToCart, isLoading = false }: ProductCardProps) {
  return (
    <Card variant="default" hover padding="md" className="flex flex-col h-full animate-fade-in">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-50 mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>

      <CardContent className="flex-1 flex flex-col">
        <div className="mb-2">
          <Badge variant="neutral" size="sm" className="capitalize">
            {product.category}
          </Badge>
        </div>

        <h3 className="font-semibold text-surface-900 text-body-md line-clamp-2 mb-2 flex-1">
          {product.title}
        </h3>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-heading-md font-bold text-brand-600">
            {formatPrice(product.price)}
          </span>
          <span className="text-body-sm text-surface-400 line-through">
            {formatPrice(product.price * 1.3)}
          </span>
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t border-surface-100">
        <Button
          variant="primary"
          fullWidth
          onClick={() => onAddToCart(product)}
          disabled={isLoading}
          loading={isLoading}
          className="group"
        >
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <span>Tambah ke Cart</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
import { type CartItem as CartItemType } from '../practice/state-management/redux-toolkit/cartSlice';
import { formatPrice } from '../practice/state-management/products';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { CartItem } from './CartItem';

interface CartSummaryProps {
  items: CartItemType[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
  isClearing?: boolean;
}

export function CartSummary({
  items,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
  isClearing = false,
}: CartSummaryProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Card variant="elevated" padding="none" className="sticky top-6 animate-fade-in">
      <CardHeader className="p-6 border-b border-surface-100">
        <div className="flex items-center justify-between">
          <CardTitle size="lg">Cart</CardTitle>
          <Badge variant="primary" size="sm">
            {totalItems} item{totalItems !== 1 ? 's' : ''}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {items.length === 0 ? (
          <div className="p-12 text-center">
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
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <p className="text-body-lg text-surface-600 mb-1">Cart masih kosong</p>
            <p className="text-body-sm text-surface-400">Tambah produk dari daftar di samping</p>
          </div>
        ) : (
          <div className="divide-y divide-surface-100">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </div>
        )}
      </CardContent>

      {items.length > 0 && (
        <CardFooter className="border-t border-surface-100 p-6 flex flex-col gap-4">
          {/* Subtotal */}
          <div className="flex w-full items-center justify-between text-body-md">
            <span className="text-surface-600">Subtotal</span>
            <span className="font-semibold text-surface-900">
              {formatPrice(total)}
            </span>
          </div>

          {/* Shipping */}
          <div className="flex w-full items-center justify-between text-body-sm text-surface-500">
            <span>Pengiriman</span>
            <span className="font-medium text-success-600">Gratis</span>
          </div>

          {/* Divider */}
          <div className="divider w-full" />

          {/* Total */}
          <div className="flex w-full items-center justify-between text-heading-sm">
            <span className="text-surface-900">Total</span>
            <span className="font-bold text-brand-600">
              {formatPrice(total)}
            </span>
          </div>

          {/* Actions */}
          <div className="flex w-full flex-col gap-3 pt-2">
            <Button
              variant="danger-outline"
              fullWidth
              onClick={onClear}
              disabled={isClearing}
              loading={isClearing}
            >
              {/* Trash Icon */}
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>

              Kosongkan Cart
            </Button>

            <Button variant="primary" fullWidth className="group">
              <span>Checkout</span>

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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
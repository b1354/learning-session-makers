import { type CartItem as CartItemType } from '../practice/state-management/redux-toolkit/cartSlice';
import { formatPrice } from '../practice/state-management/products';
import { Button } from './ui/Button';

interface CartItemProps {
  item: CartItemType;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
}

export function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
  return (
    <div className="bg-surface-50 rounded-xl border border-surface-200 p-4 animate-slide-up">
      <div className="flex gap-3">
        <div className="relative h-16 w-16 flex-shrink-0 rounded-lg bg-white overflow-hidden border border-surface-200">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain p-2"
            loading="lazy"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h4 className="font-medium text-surface-900 text-body-sm line-clamp-2 mb-1">
                {item.title}
              </h4>
              <p className="text-body-sm font-semibold text-brand-600">
                {formatPrice(item.price)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemove(item.id)}
              className="text-danger-500 hover:bg-danger-50 hover:text-danger-600"
              aria-label={`Hapus ${item.title} dari cart`}
            >
              <svg
                className="h-5 w-5"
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
            </Button>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-2 border border-surface-300 rounded-lg overflow-hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDecrease(item.id)}
                disabled={item.quantity <= 1}
                className="h-8 w-8 text-surface-600 hover:bg-surface-200 disabled:opacity-50"
                aria-label="Kurangi quantity"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </Button>
              <span className="w-10 text-center font-medium text-body-sm text-surface-900">
                {item.quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onIncrease(item.id)}
                className="h-8 w-8 text-surface-600 hover:bg-surface-200"
                aria-label="Tambah quantity"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </Button>
            </div>

            <div className="ml-auto text-right">
              <p className="font-semibold text-body-md text-surface-900">
                {formatPrice(item.price * item.quantity)}
              </p>
              <p className="text-caption text-surface-500">
                {item.quantity} × {formatPrice(item.price)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
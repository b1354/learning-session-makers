import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from './store';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from './actions';
import { CartSummary as CartSummaryComponent } from '../../../components/CartSummary';

export function CartSummary() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.items);

  return (
    <CartSummaryComponent
      items={items}
      onIncrease={(id: number) => dispatch(increaseQuantity(id))}
      onDecrease={(id: number) => dispatch(decreaseQuantity(id))}
      onRemove={(id: number) => dispatch(removeFromCart(id))}
      onClear={() => dispatch(clearCart())}
    />
  );
}
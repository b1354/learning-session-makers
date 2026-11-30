import { useAppDispatch, useAppSelector } from './hooks';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from '../redux-toolkit/cartSlice';
import { CartSummary as CartSummaryComponent } from '../../../components/CartSummary';

export function RtkQueryCartSummary() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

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
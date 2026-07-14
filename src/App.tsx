import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/cart-context';
import { WishlistProvider } from './context/wishlist-context';
import { ToastProvider } from './context/toast-context';
import { AppRoutes } from './routes';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <WishlistProvider>
          <CartProvider>
            <AppRoutes />
          </CartProvider>
        </WishlistProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

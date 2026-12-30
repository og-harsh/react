import { ToastProvider } from './ToastContext.jsx';
import { CurrencyProvider } from './CurrencyContext.jsx';
import { AuthProvider } from './AuthContext.jsx';
import { CartProvider } from './CartContext.jsx';
import { CompareProvider } from './CompareContext.jsx';

export function AppProviders({ children }) {
  return (
    <ToastProvider>
      <CurrencyProvider>
        <AuthProvider>
          <CartProvider>
            <CompareProvider>{children}</CompareProvider>
          </CartProvider>
        </AuthProvider>
      </CurrencyProvider>
    </ToastProvider>
  );
}

export default AppProviders;

import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from 'react';
import type { CartItem, Product } from '../types';
import { config } from '../config/site';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD'; product: Product; variant: Record<string, string>; quantity: number }
  | { type: 'REMOVE'; productId: string; variantKey: string }
  | { type: 'SET_QTY'; productId: string; variantKey: string; quantity: number }
  | { type: 'CLEAR' };

const variantKey = (variant: Record<string, string>) =>
  Object.entries(variant)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join('|');

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const key = variantKey(action.variant);
      const existing = state.items.find(
        (i) => i.productId === action.product.id && variantKey(i.variant) === key,
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === action.product.id && variantKey(i.variant) === key
              ? { ...i, quantity: Math.min(i.quantity + action.quantity, i.stock) }
              : i,
          ),
        };
      }
      const item: CartItem = {
        productId: action.product.id,
        name: action.product.name,
        slug: action.product.slug,
        price: action.product.price,
        image: action.product.images[0]?.url ?? '',
        variant: action.variant,
        quantity: Math.min(action.quantity, action.product.stock),
        stock: action.product.stock,
      };
      return { items: [...state.items, item] };
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => !(i.productId === action.productId && variantKey(i.variant) === action.variantKey)) };
    case 'SET_QTY':
      return {
        items: state.items
          .map((i) =>
            i.productId === action.productId && variantKey(i.variant) === action.variantKey
              ? { ...i, quantity: Math.max(0, Math.min(action.quantity, i.stock)) }
              : i,
          )
          .filter((i) => i.quantity > 0),
      };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  add: (product: Product, variant: Record<string, string>, quantity?: number) => void;
  remove: (productId: string, variant: Record<string, string>) => void;
  setQty: (productId: string, variant: Record<string, string>, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'aurelin-cart';

function init(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { items: JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { items: [] };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  const persist = (items: CartItem[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  };

  const add = useCallback((product: Product, variant: Record<string, string>, quantity = 1) => {
    dispatch({ type: 'ADD', product, variant, quantity });
  }, []);

  const remove = useCallback((productId: string, variant: Record<string, string>) => {
    dispatch({ type: 'REMOVE', productId, variantKey: variantKey(variant) });
  }, []);

  const setQty = useCallback((productId: string, variant: Record<string, string>, quantity: number) => {
    dispatch({ type: 'SET_QTY', productId, variantKey: variantKey(variant), quantity });
  }, []);

  const clear = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const items = state.items;
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= config.freeShippingThreshold ? 0 : 8;
  const tax = +(subtotal * config.taxRate).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  // persist on items change
  useMemo(() => persist(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({ items, count, subtotal, shipping, tax, total, add, remove, setQty, clear }),
    [items, count, subtotal, shipping, tax, total, add, remove, setQty, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

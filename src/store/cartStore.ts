import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Product } from '../utils/interfaces';
import { products } from '../data';

type ProductId = Product['id'];
type CartItems = Partial<Record<ProductId, number>>;

interface CartState {
  items: CartItems;
  addItem: (id: ProductId) => void;
  decreaseItem: (id: ProductId) => void;
  removeItem: (id: ProductId) => void;
}

const changeQuantity = (items: CartItems, id: ProductId, quantity: number): CartItems => {
  const next = { ...items };
  if (quantity > 0) next[id] = quantity;
  else delete next[id];
  return next;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const parseItems = (persisted: unknown): CartItems => {
  const items: CartItems = {};
  if (!isRecord(persisted) || !isRecord(persisted.items)) return items;

  for (const { id } of products) {
    const quantity = persisted.items[id];
    if (typeof quantity === 'number' && Number.isSafeInteger(quantity) && quantity > 0) {
      items[id] = quantity;
    }
  }
  return items;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: {},
      addItem: (id) =>
        set(({ items }) => ({ items: changeQuantity(items, id, (items[id] ?? 0) + 1) })),
      decreaseItem: (id) =>
        set(({ items }) => ({ items: changeQuantity(items, id, (items[id] ?? 0) - 1) })),
      removeItem: (id) => set(({ items }) => ({ items: changeQuantity(items, id, 0) })),
    }),
    {
      name: 'cart',
      version: 1,
      migrate: () => ({ items: {} }),
      partialize: ({ items }) => ({ items }),
      merge: (persisted, current) => ({ ...current, items: parseItems(persisted) }),
    },
  ),
);

export const selectCartItemsCount = ({ items }: CartState) =>
  products.reduce((sum, { id }) => sum + (items[id] ?? 0), 0);

export const selectTotalPrice = ({ items }: CartState) =>
  products.reduce((sum, { id, price }) => sum + price * (items[id] ?? 0), 0);

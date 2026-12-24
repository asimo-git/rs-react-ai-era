import { useRef } from 'react';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../utils/interfaces';

export function useCardCart(id: Product['id']) {
  const quantity = useCartStore((s) => s.items[id] ?? 0);
  const addItem = useCartStore((s) => s.addItem);
  const decreaseItem = useCartStore((s) => s.decreaseItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const mainButtonRef = useRef<HTMLButtonElement>(null);

  const add = () => addItem(id);

  const remove = () => {
    removeItem(id);
    mainButtonRef.current?.focus();
  };

  const decrease = () => (quantity === 1 ? remove() : decreaseItem(id));

  return { quantity, mainButtonRef, add, decrease, remove };
}

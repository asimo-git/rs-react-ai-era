import { products } from '../data';
import { selectCartItemsCount, selectTotalPrice, useCartStore } from '../store/cartStore';

export function CartFlyout({ id }: { id: string }) {
  const items = useCartStore((state) => state.items);
  const count = useCartStore(selectCartItemsCount);
  const total = useCartStore(selectTotalPrice);
  const cartProducts = products.filter((product) => items[product.id]);

  return (
    <dialog
      id={id}
      popover="auto"
      aria-label="Cart summary"
      className="fixed inset-auto bottom-4 right-4 m-0 w-90 max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto rounded-lg bg-background p-4 text-inherit shadow-lg"
    >
      {count === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {cartProducts.map(({ id: productId, name, price }) => (
              <li key={productId} className="flex justify-between gap-6">
                <span>
                  {name} × {items[productId]}
                </span>
                <span>${(price * (items[productId] ?? 0)).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t pt-2">Items: {count}</p>
          <p className="font-bold">Total: ${total.toFixed(2)}</p>
        </>
      )}
    </dialog>
  );
}

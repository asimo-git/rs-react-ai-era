import { useState } from 'react';
import type { Product } from '../utils/interfaces';

export function CardButtonBar({
  productInfo,
}: {
  productInfo: Pick<Product, 'name' | 'price' | 'textPrice' | 'id'>;
}) {
  const [showPrice, setShowPrice] = useState(false);
  const itemInCart = true;

  return (
    <div>
      <button
        type="button"
        className="btn btn-card my-2 w-40"
        onClick={() => setShowPrice((prev) => !prev)}
        aria-expanded={showPrice}
      >
        {showPrice ? `${productInfo.price} Mana` : 'Show price'}
        <span className="sr-only">, {productInfo.name}</span>
      </button>
      <div
        className={`overflow-hidden motion-safe:transition-all motion-safe:duration-1000 ease-in-out ${
          showPrice ? 'visible max-h-20 opacity-100' : 'invisible max-h-0 opacity-0'
        }`}
      >
        <div className="pb-2 rounded-md shadow-sm text-sm">Price: {productInfo.textPrice}</div>
      </div>
      <button
        type="button"
        className={`btn w-40 ${itemInCart ? 'btn-in-cart' : 'btn-card'}`}
        // onClick={toggleCartItem}
      >
        {itemInCart ? 'In the cart' : 'Add to cart'}
        <span className="sr-only">, {productInfo.name}</span>
        {itemInCart && <span aria-hidden="true"> ✓</span>}
      </button>
    </div>
  );
}

import type { Product } from '../utils/interfaces';
import { useCardCart } from '../hooks/useCardCart';

export function CardButtonBar({ id, name }: { id: Product['id']; name: string }) {
  const { quantity, mainButtonRef, add, decrease, remove } = useCardCart(id);
  const inCart = quantity > 0;

  return (
    <fieldset
      aria-label={`Cart, ${name}`}
      className="flex shrink-0 h-10 w-40 min-w-0 items-center justify-between gap-1"
    >
      {inCart && (
        <>
          <button
            type="button"
            className="btn btn-card h-full w-10 px-0"
            aria-label={`Decrease quantity of ${name}`}
            onClick={decrease}
          >
            −
          </button>
          <span className="font-semibold">{quantity}</span>
        </>
      )}
      <button
        ref={mainButtonRef}
        type="button"
        className={`btn btn-card h-full transition-colors! ${inCart ? 'w-10 px-0' : 'w-full'}`}
        aria-label={inCart ? `Increase quantity of ${name}` : `Add to cart, ${name}`}
        onClick={add}
      >
        {inCart ? '+' : 'Add to cart'}
      </button>
      {inCart && (
        <button
          type="button"
          className="h-full w-10 cursor-pointer text-xl text-red-600"
          aria-label={`Remove ${name} from cart`}
          onClick={remove}
        >
          ✕
        </button>
      )}
      <output className="sr-only">{inCart && `${name} in cart: ${quantity}`}</output>
    </fieldset>
  );
}

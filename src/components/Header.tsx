import { ThemeSwitch } from '../theme/ThemeSwitch';
import cartIcon from '../assets/cart.svg';
import { useCartStore } from '../store/cartStore';

export default function Header() {
  const itemsCount = useCartStore((state) => Object.keys(state.items).length);

  return (
    <header className="sticky top-0 z-10 bg-background shadow-md w-full flex justify-between gap-2 items-center p-4">
      <h1 className="font-title text-4xl">Magic Mini-shop</h1>
      <div className="flex gap-1 items-center">
        <button
          type="button"
          className="btn relative"
          popoverTarget="cart-flyout"
          aria-label={`Cart, ${itemsCount} ${itemsCount === 1 ? 'item' : 'items'}`}
        >
          <img src={cartIcon} alt="" width={30} height={30} />{' '}
          {itemsCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-accentHover text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {itemsCount}
            </span>
          )}
        </button>
        <ThemeSwitch />
      </div>
    </header>
  );
}

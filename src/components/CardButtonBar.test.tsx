import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { products } from '../data';
import { useCartStore } from '../store/cartStore';
import { CardButtonBar } from './CardButtonBar';

const [first, second] = products;

const renderCard = () => render(<CardButtonBar id={first.id} name="Apple" />);

const click = (name: string) => userEvent.click(screen.getByRole('button', { name }));

const addButton = () => screen.getByRole('button', { name: 'Add to cart, Apple' });

beforeEach(() => {
  useCartStore.setState({ items: {} });
  localStorage.clear();
});

afterEach(cleanup);

describe('CardButtonBar: main flow', () => {
  it('adds, increases, decreases and removes a product', async () => {
    renderCard();

    await click('Add to cart, Apple');
    expect(screen.getByText('1')).toBeInTheDocument();

    await click('Increase quantity of Apple');
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Apple in cart: 2');

    await click('Decrease quantity of Apple');
    expect(screen.getByText('1')).toBeInTheDocument();

    await click('Remove Apple from cart');
    expect(addButton()).toBeInTheDocument();
  });
});

describe('CardButtonBar: edge cases', () => {
  it('does not change another card', async () => {
    renderCard();
    render(<CardButtonBar id={second.id} name="Banana" />);

    await click('Add to cart, Apple');

    expect(screen.getByRole('button', { name: 'Add to cart, Banana' })).toBeInTheDocument();
  });

  it('shows the saved quantity', async () => {
    localStorage.setItem(
      'cart',
      JSON.stringify({ state: { items: { [first.id]: 3 } }, version: 1 }),
    );
    await useCartStore.persist.rehydrate();

    renderCard();

    expect(screen.getByText('3')).toBeInTheDocument();
  });
});

describe('CardButtonBar: focus', () => {
  it.each(['Remove Apple from cart', 'Decrease quantity of Apple'])(
    'moves focus to the main button after "%s"',
    async (name) => {
      renderCard();
      await click('Add to cart, Apple');

      await click(name);

      expect(addButton()).toHaveFocus();
    },
  );
});

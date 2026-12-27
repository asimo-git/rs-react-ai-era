import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { products } from '../data';
import { useCartStore } from '../store/cartStore';
import { CartFlyout } from './CartFlyout';

const [first, second] = products;

const renderFlyout = () => render(<CartFlyout id="cart" />);

const getRows = () => screen.getAllByRole('listitem', { hidden: true });

const price = (value: number) => `$${value.toFixed(2)}`;

beforeEach(() => {
  useCartStore.setState({ items: {} });
  localStorage.clear();
});

afterEach(cleanup);

describe('CartFlyout: main flow', () => {
  it('shows a message for an empty cart', () => {
    renderFlyout();

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });

  it('shows rows, items count and total', () => {
    useCartStore.setState({ items: { [first.id]: 2, [second.id]: 1 } });

    renderFlyout();

    const [firstRow, secondRow] = getRows();
    expect(firstRow).toHaveTextContent(`${first.name} × 2${price(first.price * 2)}`);
    expect(secondRow).toHaveTextContent(`${second.name} × 1${price(second.price)}`);
    expect(screen.getByText('Items: 3')).toBeInTheDocument();
    expect(screen.getByText(`Total: ${price(first.price * 2 + second.price)}`)).toBeInTheDocument();
  });

  it('updates when the store changes', () => {
    renderFlyout();

    act(() => useCartStore.getState().addItem(first.id));

    expect(screen.getByText('Items: 1')).toBeInTheDocument();
  });
});

describe('CartFlyout: edge cases', () => {
  it('ignores an unknown saved product', async () => {
    const items = { unknown: 5, [first.id]: 1 };
    localStorage.setItem('cart', JSON.stringify({ state: { items }, version: 1 }));
    await useCartStore.persist.rehydrate();

    renderFlyout();

    expect(getRows()).toHaveLength(1);
    expect(screen.getByText('Items: 1')).toBeInTheDocument();
    expect(screen.getByText(`Total: ${price(first.price)}`)).toBeInTheDocument();
  });
});

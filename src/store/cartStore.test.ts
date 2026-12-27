import { beforeEach, describe, expect, it } from 'vitest';

import { products } from '../data';
import { selectCartItemsCount, selectTotalPrice, useCartStore } from './cartStore';

const [first, second] = products;

const getState = () => useCartStore.getState();

const restore = async (items: unknown, version = 1) => {
  localStorage.setItem('cart', JSON.stringify({ state: { items }, version }));
  await useCartStore.persist.rehydrate();
};

beforeEach(() => {
  useCartStore.setState({ items: {} });
  localStorage.clear();
});

describe('useCartStore: actions', () => {
  it('adds a product and increases its quantity', () => {
    getState().addItem(first.id);
    getState().addItem(first.id);

    expect(getState().items).toStrictEqual({ [first.id]: 2 });
  });

  it('decreases quantity', () => {
    getState().addItem(first.id);
    getState().addItem(first.id);
    getState().decreaseItem(first.id);

    expect(getState().items).toStrictEqual({ [first.id]: 1 });
  });

  it('deletes a product when quantity reaches zero', () => {
    getState().addItem(first.id);
    getState().decreaseItem(first.id);

    expect(getState().items).toStrictEqual({});
  });

  it('removes only the selected product', () => {
    getState().addItem(first.id);
    getState().addItem(second.id);
    getState().removeItem(first.id);

    expect(getState().items).toStrictEqual({ [second.id]: 1 });
  });
});

describe('useCartStore: selectors', () => {
  it('returns zeros for an empty cart', () => {
    expect(selectCartItemsCount(getState())).toBe(0);
    expect(selectTotalPrice(getState())).toBe(0);
  });

  it('calculates items count and total price', () => {
    getState().addItem(first.id);
    getState().addItem(first.id);
    getState().addItem(second.id);

    expect(selectCartItemsCount(getState())).toBe(3);
    expect(selectTotalPrice(getState())).toBe(first.price * 2 + second.price);
  });
});

describe('useCartStore: persistence', () => {
  it('saves only items to localStorage', () => {
    getState().addItem(first.id);

    expect(JSON.parse(localStorage.getItem('cart') ?? '')).toStrictEqual({
      state: { items: { [first.id]: 1 } },
      version: 1,
    });
  });

  it('skips unknown products', async () => {
    await restore({ unknown: 5, [first.id]: 1 });

    expect(getState().items).toStrictEqual({ [first.id]: 1 });
  });

  it.each([0, -1, 1.5, '2', null])('skips invalid quantity %j', async (quantity) => {
    await restore({ [first.id]: quantity });

    expect(getState().items).toStrictEqual({});
  });
});

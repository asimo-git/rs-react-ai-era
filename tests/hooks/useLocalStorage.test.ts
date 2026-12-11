import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from '../../src/hooks/useLocalStorage';

const KEY = 'test-key';

const options = {
  validate: (value: unknown): value is number[] =>
    Array.isArray(value) && value.every((item) => typeof item === 'number'),
  normalize: (value: number[]) => value.filter((item) => item > 0),
};

const renderUseLocalStorage = (initial: number[] = []) =>
  renderHook(() => useLocalStorage<number[]>(KEY, initial, options));

beforeEach(() => {
  localStorage.clear();
});

describe('useLocalStorage: reading', () => {
  it('returns the initial value when nothing is stored', () => {
    const { result } = renderUseLocalStorage([1, 2]);

    expect(result.current[0]).toEqual([1, 2]);
  });

  it('normalizes the stored value', () => {
    localStorage.setItem(KEY, JSON.stringify([-1, 5, 0, 7]));

    const { result } = renderUseLocalStorage();

    expect(result.current[0]).toEqual([5, 7]);
  });

  it('falls back to the initial value when the stored JSON is broken', () => {
    localStorage.setItem(KEY, '{broken');

    const { result } = renderUseLocalStorage([1]);

    expect(result.current[0]).toEqual([1]);
  });

  it('falls back to the initial value when the stored data fails validation', () => {
    localStorage.setItem(KEY, JSON.stringify(['a', 'b']));

    const { result } = renderUseLocalStorage([1]);

    expect(result.current[0]).toEqual([1]);
  });
});

describe('useLocalStorage: writing', () => {
  it('updates the value and saves it to localStorage', () => {
    const { result } = renderUseLocalStorage();

    act(() => result.current[1]([8, 9]));

    expect(result.current[0]).toEqual([8, 9]);
    expect(JSON.parse(localStorage.getItem(KEY) ?? 'null')).toEqual([8, 9]);
  });
});

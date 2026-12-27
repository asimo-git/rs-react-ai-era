import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeProvider } from './ThemeProvider';
import { ThemeSwitch } from './ThemeSwitch';

const setSystemDark = (matches: boolean) => vi.stubGlobal('matchMedia', () => ({ matches }));

const renderSwitch = () => {
  render(
    <ThemeProvider>
      <ThemeSwitch />
    </ThemeProvider>,
  );
  return screen.getByRole('switch', { name: 'Dark theme' });
};

beforeEach(() => {
  localStorage.clear();
  setSystemDark(false);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Theme: initial value', () => {
  it('uses the system dark theme', () => {
    setSystemDark(true);

    expect(renderSwitch()).toBeChecked();
  });

  it('uses the light theme by default', () => {
    expect(renderSwitch()).not.toBeChecked();
  });

  it('prefers the saved theme over the system one', () => {
    localStorage.setItem('theme', 'light');
    setSystemDark(true);

    expect(renderSwitch()).not.toBeChecked();
  });

  it('ignores an invalid saved theme', () => {
    localStorage.setItem('theme', 'blue');
    setSystemDark(true);

    expect(renderSwitch()).toBeChecked();
  });
});

describe('Theme: toggle', () => {
  it('switches to dark and back', async () => {
    const user = userEvent.setup();
    const button = renderSwitch();

    await user.click(button);

    expect(button).toBeChecked();
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');

    await user.click(button);

    expect(button).not.toBeChecked();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });
});

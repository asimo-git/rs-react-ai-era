import { useLayoutEffect, useState, type ReactNode } from 'react';
import { isTheme, THEME, ThemeContext, type Theme } from './theme-context';

const STORAGE_KEY = 'theme';

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isTheme(saved)) return saved;
  } catch {
    // Do nothing
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? THEME.dark : THEME.light;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Do nothing
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === THEME.light ? THEME.dark : THEME.light));

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

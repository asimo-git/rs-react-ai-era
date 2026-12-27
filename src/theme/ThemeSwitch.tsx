import { THEME, useTheme } from './theme-context';

export function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === THEME.dark;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      onClick={toggleTheme}
      className="relative h-8 w-16 cursor-pointer rounded-full bg-sky-200 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 dark:bg-indigo-900"
    >
      <span
        aria-hidden="true"
        className="absolute top-1 left-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm shadow-md transition-transform duration-300 dark:translate-x-8 dark:bg-slate-800"
      >
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}

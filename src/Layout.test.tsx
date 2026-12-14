import { render, screen } from '@testing-library/react';
import { Layout } from './Layout';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('Layout', () => {
  it('renders the starting heading', () => {
    render(<Layout />);
    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  });
});

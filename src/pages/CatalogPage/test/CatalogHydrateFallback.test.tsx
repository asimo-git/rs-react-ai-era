import { render, screen } from '@testing-library/react';
import { CatalogHydrateFallback } from '../CatalogHydrateFallback';

describe('CatalogHydrateFallback', () => {
  it('shows the loader', () => {
    render(<CatalogHydrateFallback />);
    expect(screen.getByLabelText('Loading characters')).toBeInTheDocument();
  });
});
